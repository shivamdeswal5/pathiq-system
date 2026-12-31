"""End-to-end check against the LOCAL stack only: owner signs up, creates a lab, invites a pathologist and a
technician, the pathologist accepts the invite link and sets a password, a report is created and filled in,
finalize is refused for the technician and the unregistered owner, and succeeds for the pathologist, who is then
recorded as signer and printed on the PDF. Never prints keys or tokens."""
import json, os, subprocess, sys, tempfile, time, urllib.error, urllib.parse, urllib.request

# Usage (from the repo root, with `npx supabase@2 start` running and the backend on :8080):
#   python3 -I scripts/smoke-local-staff-signing.py
# Creates throwaway users and a lab in the LOCAL database only. Exit code 0 = all checks passed.
REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

API = os.environ.get('SMOKE_API', 'http://localhost:8080/api/v1')
assert API.startswith('http://localhost:'), 'local only'
status = dict(
    line.split('=', 1) for line in subprocess.run(
        ['npx', '-y', 'supabase@2', 'status', '-o', 'env'], cwd=REPO_ROOT,
        capture_output=True, text=True, check=True).stdout.splitlines() if '=' in line)
status = {k: v.strip().strip('"') for k, v in status.items()}
AUTH = status['API_URL'] + '/auth/v1'
PUBLISHABLE = status['PUBLISHABLE_KEY']
assert status['API_URL'].startswith('http://127.0.0.1') or status['API_URL'].startswith('http://localhost'), 'local only'

RUN = str(int(time.time()))
results = []


def call(method, url, body=None, token=None, apikey=False, raw=False):
    req = urllib.request.Request(url, method=method)
    req.add_header('Content-Type', 'application/json')
    if apikey:
        req.add_header('apikey', PUBLISHABLE)
    if token:
        req.add_header('Authorization', f'Bearer {token}')
    data = json.dumps(body).encode() if body is not None else None
    try:
        with urllib.request.urlopen(req, data) as res:
            payload = res.read()
            return res.status, (payload if raw else (json.loads(payload) if payload else None)), res.headers
    except urllib.error.HTTPError as err:
        payload = err.read()
        try:
            return err.code, json.loads(payload), err.headers
        except ValueError:
            return err.code, payload.decode(errors='replace')[:200], err.headers


def check(name, ok, detail=''):
    ok = bool(ok)
    results.append(ok)
    print(('PASS ' if ok else 'FAIL ') + name + (f' ({detail})' if detail and not ok else ''))


def sign_up(email, password):
    code, body, _ = call('POST', AUTH + '/signup', {'email': email, 'password': password}, apikey=True)
    assert code == 200 and body.get('access_token'), f'signup {code} {body}'
    return body['access_token']


def sign_in(email, password):
    code, body, _ = call('POST', AUTH + '/token?grant_type=password', {'email': email, 'password': password}, apikey=True)
    return code, (body or {}).get('access_token')


# 1. Owner signs up and creates the lab (onboarding)
owner = sign_up(f'owner{RUN}@labos.test', 'owner-pass-123')
code, lab, _ = call('POST', API + '/labs', {'name': 'E2E Lab', 'address': 'Test Street', 'phoneNumbers': ['9999999999'],
                                           'ownerFullName': 'Owner Person'}, owner)
check('owner creates lab', code == 201, f'{code} {lab}')

# 2. Owner invites a pathologist and a technician
code, invited_path, _ = call('POST', API + '/labs/members', {
    'email': f'path{RUN}@labos.test', 'fullName': 'Dr. Path Signer', 'role': 'PATHOLOGIST',
    'qualification': 'MD (Pathology)', 'councilRegistrationNumber': 'TEST/R/1'}, owner)
check('owner invites pathologist, gets a link', code == 201 and 'inviteLink' in (invited_path or {}), f'{code} {invited_path}')
code, invited_tech, _ = call('POST', API + '/labs/members', {
    'email': f'tech{RUN}@labos.test', 'fullName': 'Tech Person', 'role': 'TECHNICIAN'}, owner)
check('owner invites technician', code == 201, f'{code} {invited_tech}')

link = urllib.parse.urlparse(invited_path['inviteLink'])
params = dict(urllib.parse.parse_qsl(link.query))
check('link goes to the app callback, then set-password',
      link.path == '/auth/callback' and params.get('type') == 'invite' and params.get('next') == '/auth/set-password',
      invited_path['inviteLink'].split('token_hash')[0])

# 3. Pathologist opens the link (what /auth/callback does: verifyOtp), then sets a password
code, verified, _ = call('POST', AUTH + '/verify', {'type': 'invite', 'token_hash': params['token_hash']}, apikey=True)
check('invite link signs the pathologist in', code == 200 and verified.get('access_token'), f'{code} {verified}')
path_token = verified['access_token']
code, _, _ = call('PUT', AUTH + '/user', {'password': 'path-pass-123'}, path_token, apikey=True)
check('pathologist sets a password', code == 200, str(code))
code, path_token = sign_in(f'path{RUN}@labos.test', 'path-pass-123')
check('pathologist signs in with the new password', code == 200 and path_token, str(code))
code, used_again, _ = call('POST', AUTH + '/verify', {'type': 'invite', 'token_hash': params['token_hash']}, apikey=True)
check('invite link works only once', code != 200, str(code))

code, dup, _ = call('POST', API + '/labs/members', {
    'email': f'path{RUN}@labos.test', 'fullName': 'Again', 'role': 'TECHNICIAN'}, owner)
check('inviting an accepted member again is a conflict (409)', code == 409, f'{code} {dup}')
code, me, _ = call('GET', API + '/labs/me', token=path_token)
check('GET /labs/me gives the pathologist role (app role source)', code == 200 and me.get('role') == 'PATHOLOGIST', f'{code} {me}')

# 4. Technician gets in through a fresh link created by the owner
code, dup, _ = call('POST', API + '/labs/members', {
    'email': f'tech{RUN}@labos.test', 'fullName': 'Overwrite Attempt', 'role': 'PATHOLOGIST',
    'qualification': 'MD', 'councilRegistrationNumber': 'X'}, owner)
check('inviting a pending member again is a conflict, profile untouched (409)',
      code == 409 and 'already in your team' in str(dup.get('message', '')), f'{code} {dup}')
code, members, _ = call('GET', API + '/labs/members', token=owner)
tech_row = next((m for m in members if m['id'] == invited_tech['member']['id']), {})
check('pending technician profile was not overwritten', tech_row.get('role') == 'TECHNICIAN' and tech_row.get('fullName') == 'Tech Person', str(tech_row))
code, regen, _ = call('POST', API + f"/labs/members/{invited_tech['member']['id']}/invite-link", {}, owner)
check('owner creates a new link for the technician', code == 201 and 'inviteLink' in regen, f'{code} {regen}')
tech_hash = dict(urllib.parse.parse_qsl(urllib.parse.urlparse(regen['inviteLink']).query))['token_hash']
code, tech_session, _ = call('POST', AUTH + '/verify', {'type': 'magiclink', 'token_hash': tech_hash}, apikey=True)
check('technician signs in with the new link', code == 200, f'{code} {tech_session}')
tech = tech_session['access_token']
code, _, _ = call('POST', API + f"/labs/members/{invited_tech['member']['id']}/invite-link", {}, tech)
check('technician cannot create invite links (403)', code == 403, str(code))
code, _, _ = call('GET', API + '/billing/day-summary', token=tech)
check('technician cannot see the day in numbers (403)', code == 403, str(code))
code, day, _ = call('GET', API + '/billing/day-summary', token=owner)
check('owner sees the day in numbers', code == 200 and {'receivedToday', 'toCollect', 'patientsToday', 'visitsLeft', 'sentOutWaiting'} == set(day), f'{code} {day}')

# 5. Owner seeds a panel; technician registers a patient, creates a report, enters results
code, templates, _ = call('GET', API + '/panels/templates/all', token=owner)
check('templates listed', code == 200 and templates, f'{code}')
code, panels, _ = call('POST', API + '/panels/templates/seed', {'templateIds': [templates[0]['id']]}, owner)
check('owner seeds a panel', code == 201 and panels, f'{code} {panels if code != 201 else ""}')
panel = panels[0]
parameter_ids = [p['id'] for s in panel.get('sections', []) for p in s.get('parameters', [])]
code, patient, _ = call('POST', API + '/patients', {'name': 'Test Patient', 'age': '40 YRS', 'sex': 'MALE', 'phone': '9000000009', 'address': 'Private Lane'}, tech)
check('technician registers a patient', code == 201, f'{code} {patient}')
code, report, _ = call('POST', API + '/reports', {'patientId': patient['id'], 'panelIds': [panel['id']]}, tech)
check('technician creates a report', code == 201, f'{code} {report}')
code, _, _ = call('PUT', API + f"/reports/{report['id']}/results",
                  {'values': [{'parameterId': pid, 'value': '10'} for pid in parameter_ids]}, tech)
check('technician enters results', code in (200, 201) and parameter_ids, f'{code}, {len(parameter_ids)} parameters')

share_url = API + f"/reports/share/{report['shareToken']}"
code, _, _ = call('GET', share_url)
pdf_code, _, _ = call('GET', share_url + '/pdf')
check('patient link refuses an unsigned report, page and PDF (403)', code == 403 and pdf_code == 403, f'{code} {pdf_code}')

# 6. Who may sign
code, refused, _ = call('POST', API + f"/reports/{report['id']}/finalize", {}, tech)
check('technician cannot finalize (403)', code == 403, f'{code} {refused}')
code, refused, _ = call('POST', API + f"/reports/{report['id']}/finalize", {}, owner)
check('owner without a registration number cannot finalize (403, explains why)',
      code == 403 and 'registration number' in str(refused.get('message', '')), f'{code} {refused}')
code, finalized, _ = call('POST', API + f"/reports/{report['id']}/finalize", {}, path_token)
check('registered pathologist finalizes', code == 201, f'{code} {finalized}')
check('finalize response names the signer', (finalized.get('signer') or {}).get('fullName') == 'Dr. Path Signer',
      str(finalized.get('signer')))

code, fetched, _ = call('GET', API + f"/reports/{report['id']}", token=tech)
check('report records who signed (finalized_by)', code == 200 and fetched.get('finalizedBy') == me['id']
      and (fetched.get('signer') or {}).get('councilRegistrationNumber') == 'TEST/R/1', f"{code} {fetched.get('finalizedBy')}")

code, pdf, headers = call('GET', API + f"/reports/{report['id']}/pdf", token=path_token, raw=True)
check('PDF is generated', code == 200 and pdf[:4] == b'%PDF', f'{code}')
with tempfile.NamedTemporaryFile(suffix='.pdf') as pdf_file:
    pdf_file.write(pdf)
    pdf_file.flush()
    pdf_text = subprocess.run(['pdftotext', pdf_file.name, '-'], capture_output=True, text=True).stdout
check('PDF prints the signer name and registration number', 'Dr. Path Signer' in pdf_text and 'TEST/R/1' in pdf_text,
      pdf_text[-400:].replace('\n', ' | '))
check('PDF does not print the lab owner as signer', 'Owner Person' not in pdf_text)

code, shared, _ = call('GET', share_url)
own_lab = call('GET', API + '/labs/current', token=tech)[1]
check('patient link opens once signed, and names the lab and signer',
      code == 200 and shared['lab']['name'] == own_lab['name'] and shared['signer']['fullName'] == 'Dr. Path Signer', f'{code}')
check('patient link hides the phone, address and lab id',
      not any(private in json.dumps(shared) for private in ('9000000009', 'Private Lane', own_lab['id'])))
code, pdf, _ = call('GET', share_url + '/pdf', raw=True)
check('patient link downloads the signed PDF', code == 200 and pdf[:4] == b'%PDF', f'{code}')
with tempfile.NamedTemporaryFile(suffix='.pdf') as pdf_file:
    pdf_file.write(pdf)
    pdf_file.flush()
    shared_pdf_text = subprocess.run(['pdftotext', pdf_file.name, '-'], capture_output=True, text=True).stdout
check("patient link's PDF hides the phone number (the lab's own copy prints it)",
      'Test Patient' in shared_pdf_text and '9000000009' not in shared_pdf_text and '9000000009' in pdf_text)

code, renewed, _ = call('POST', API + f"/reports/{report['id']}/renew-share-link", {}, tech)
check('links expire, and staff can renew them',
      bool(finalized.get('shareExpiresAt')) and code == 201 and renewed['shareExpiresAt'] > finalized['shareExpiresAt'], f'{code} {renewed}')

code, _, _ = call('GET', API + '/billing/financial-summary', token=tech)
check('technician cannot see revenue (403)', code == 403, str(code))

code, work, _ = call('GET', API + '/reports', token=tech)
check('the work list counts the signed report',
      code == 200 and work['summary']['signedToday'] == 1 and work['total'] == 1, f'{code} {work}')

# 7. Signed reports stay as signed; panels can still be edited
def read_pdf(url, token=None):
    pdf_code, content, _ = call('GET', url, token=token, raw=True)
    with tempfile.NamedTemporaryFile(suffix='.pdf') as file:
        file.write(content if isinstance(content, bytes) else b'')
        file.flush()
        return pdf_code, subprocess.run(['pdftotext', file.name, '-'], capture_output=True, text=True).stdout


code, again, _ = call('POST', API + f"/reports/{report['id']}/finalize", {}, path_token)
check('signing twice is a conflict (409)', code == 409, f'{code} {again}')
check('seeded panels say what to collect', bool(panel.get('specimens')) and bool(panel.get('code')), str(panel.get('specimens')))

panel_body = {'price': 999, 'specimens': ['New tube'], 'sections': panel['sections']}
first = panel_body['sections'][0]['parameters'][0]
old_name, first_id = first['name'], first['id']
first['name'] = 'Renamed Parameter'
first['normalRange'] = {'type': 'numeric', 'min': 900, 'max': 901, 'panicLow': 1}
panel_body['sections'][0]['parameters'].append({'name': 'Added Later', 'inputType': 'TEXT', 'sortOrder': 99})
code, edited, _ = call('PUT', API + f"/panels/{panel['id']}", panel_body, owner)
rows = [p for s in edited.get('sections', []) for p in s['parameters']] if code == 200 else []
saved = next((p for p in rows if p['id'] == first_id), {})
check('a panel already used by a report can be edited, and keeps its ids',
      code == 200 and float(edited['price']) == 999 and saved.get('name') == 'Renamed Parameter'
      and saved['normalRange'].get('panicLow') == 1 and len(rows) == len(parameter_ids) + 1, f'{code} {edited if code != 200 else ""}')
_, page, _ = call('GET', share_url)
_, printed = read_pdf(API + f"/reports/{report['id']}/pdf", path_token)
check('the signed report still shows the old name and range, on the page and the PDF',
      old_name in json.dumps(page) and 'Renamed Parameter' not in json.dumps(page) and 'Renamed Parameter' not in printed)
code, blocked, _ = call('PUT', API + f"/panels/{panel['id']}", {'sections': []}, owner)
check('removing a parameter that has results is refused (409)', code == 409 and 'patient results' in str(blocked), f'{code} {blocked}')
added = next((p for p in rows if p['name'] == 'Added Later'), {})
code, trimmed, _ = call('PUT', API + f"/panels/{panel['id']}", {'sections': [
    {**s, 'parameters': [p for p in s['parameters'] if p['id'] != added.get('id')]} for s in edited['sections']]}, owner)
check('an unused parameter can be removed', code == 200 and 'Added Later' not in json.dumps(trimmed), f'{code}')
code, other_panels, _ = call('POST', API + '/panels/templates/seed', {'templateIds': [templates[1]['id']]}, owner)
code, second, _ = call('POST', API + '/reports', {'patientId': patient['id'], 'panelIds': [panel['id']]}, tech)
foreign = other_panels[0]['sections'][0]['parameters'][0]['id']
code, refused, _ = call('PUT', API + f"/reports/{second['id']}/results", {'values': [{'parameterId': foreign, 'value': '1'}]}, tech)
check('a result for a test that is not on the report is refused (400)', code == 400, f'{code} {refused}')

# 8. Tests sent to another laboratory
send_out = {'reportId': report['id'], 'testName': 'Vitamin D', 'referenceLabName': 'Big Lab', 'cost': 400,
            'notes': 'INTERNAL-NOTE', 'courierName': 'Fast Courier', 'courierTrackingNumber': 'TRACK-1'}
code, sent, _ = call('POST', API + '/referrals/outsourced', send_out, tech)
check('a send-out is recorded', code == 201, f'{code} {sent}')
code, listed, _ = call('GET', API + '/referrals/outsourced', token=tech)
check('send-outs show the real patient and report number', code == 200 and listed['data'][0]['patientName'] == 'Test Patient'
      and listed['data'][0]['reportNumber'] == report['reportNumber'] and listed['data'][0]['courierName'] == 'Fast Courier', f'{code} {listed}')
code, empty, _ = call('PATCH', API + f"/referrals/outsourced/{sent['id']}/status", {'status': 'RECEIVED'}, tech)
check('a send-out cannot be received without a result (400)', code == 400, f'{code} {empty}')
received = {'status': 'RECEIVED', 'resultSummary': 'Vitamin D 14.2 ng/mL low'}
code, _, _ = call('PATCH', API + f"/referrals/outsourced/{sent['id']}/status", received, tech)
check('a result from another lab needs the name check (400)', code == 400, str(code))
code, _, _ = call('PATCH', API + f"/referrals/outsourced/{sent['id']}/status", {**received, 'isNameChecked': True}, tech)
_, page, _ = call('GET', share_url)
_, printed = read_pdf(share_url + '/pdf')
check('the patient sees the referral lab result, on the page and the PDF',
      code == 200 and '14.2 ng/mL' in json.dumps(page) and '14.2 ng/mL' in printed and 'Big Lab' in printed, f'{code}')
check('the patient does not see its cost, courier or notes',
      not any(private in json.dumps(page) + printed for private in ('INTERNAL-NOTE', 'TRACK-1', 'Fast Courier')))

# 9. Messages: opening WhatsApp is recorded as that, and nothing claims to be sent without a provider
opened = {'reportId': report['id'], 'destination': '+919000000009', 'message': 'Your report is ready'}
code, log, _ = call('POST', API + '/notifications/whatsapp-opened', opened, tech)
check('opening WhatsApp is recorded as opened, not sent', code == 201 and log['status'] == 'OPENED_IN_WHATSAPP' and not log.get('sentAt'), f'{code} {log}')
code, refused, _ = call('POST', API + '/notifications/whatsapp-opened', {**opened, 'reportId': second['id']}, tech)
check('an unsigned report cannot be shared (403)', code == 403, f'{code} {refused}')
code, messages, _ = call('GET', API + '/notifications', token=tech)
check('signing did not log a message as sent', code == 200 and [m['status'] for m in messages['data']] == ['OPENED_IN_WHATSAPP'], f'{code} {messages}')

# 10. A second lab, and an invoice raised by hand
stranger = sign_up(f'stranger{RUN}@labos.test', 'stranger-pass-123')
call('POST', API + '/labs', {'name': 'E2E Other Lab', 'address': 'Elsewhere', 'phoneNumbers': ['9999999998'], 'ownerFullName': 'Other Owner'}, stranger)
code, _, _ = call('POST', API + '/referrals/outsourced', send_out, stranger)
other_code, _, _ = call('POST', API + '/notifications/whatsapp-opened', opened, stranger)
panel_code, _, _ = call('PUT', API + f"/panels/{panel['id']}", {'price': 1}, stranger)
item = {'description': 'CBC', 'unitPrice': 300}
invoice_code, _, _ = call('POST', API + '/invoices', {'patientId': patient['id'], 'items': [item]}, stranger)
check("another lab cannot touch this lab's report, panel or patient (404)",
      [code, other_code, panel_code, invoice_code] == [404] * 4, str([code, other_code, panel_code, invoice_code]))
code, invoice, _ = call('POST', API + '/invoices', {'patientId': patient['id'], 'items': [item]}, tech)
payments_url = API + f"/invoices/{invoice.get('id')}/payments"
call('POST', payments_url, {'amount': 100, 'paymentMethod': 'CASH'}, tech)
paid_code, paid, _ = call('POST', payments_url, {'amount': 200, 'paymentMethod': 'UPI'}, tech)
check('an invoice is created and paid in two parts, and both payments stay on it',
      code == 201 and paid_code == 201 and paid['paymentStatus'] == 'PAID'
      and [(float(p['amount']), p['paymentMethod']) for p in paid['payments']] == [(100, 'CASH'), (200, 'UPI')], f'{code} {paid_code} {paid}')
code, refused, _ = call('POST', payments_url, {'amount': 1, 'paymentMethod': 'CASH'}, tech)
check('a paid bill takes no more money (409)', code == 409, f'{code} {refused}')

# 11. Signature and registration number
PIXEL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
code, _, _ = call('PUT', API + '/labs/me', {'signatureUrl': 'http://localhost:8080/internal'}, path_token)
check('a signature cannot be a link (400)', code == 400, str(code))
code, saved, _ = call('PUT', API + '/labs/me', {'signatureUrl': PIXEL}, path_token)
_, signed_pdf, _ = call('GET', API + f"/reports/{report['id']}/pdf", token=path_token, raw=True)
check('the signer saves a signature, and the PDF prints it', code == 200 and signed_pdf.count(b'/Subtype /Image') > pdf.count(b'/Subtype /Image'), f'{code}')
registration = API + f"/labs/members/{me['id']}"
code, _, _ = call('PATCH', registration, {'councilRegistrationNumber': 'X'}, tech)
other_code, _, _ = call('PATCH', registration, {'councilRegistrationNumber': 'X'}, stranger)
check('only the owner of the same lab can correct a registration number', (code, other_code) == (403, 404), f'{code} {other_code}')
code, corrected, _ = call('PATCH', registration, {'councilRegistrationNumber': 'TEST/R/2'}, owner)
check('the owner corrects a registration number, nothing else changes',
      code == 200 and corrected['councilRegistrationNumber'] == 'TEST/R/2' and corrected['signatureUrl'] == PIXEL, f'{code}')

# 12. Nothing is reachable around the backend: tables are closed, LabOS invoices are private
REST = status['API_URL'] + '/rest/v1'
seen = {(table, call('GET', f'{REST}/{table}?select=*', token=token, apikey=True)[0])
        for table in ('patients', 'reports', 'profiles', 'migrations') for token in (None, owner)}
check('the public key opens no table, signed in or not', all(code in (401, 403) for _, code in seen), str(seen))
code, order, _ = call('POST', API + '/billing/orders', {'planSlug': 'GROWTH'}, owner)
order_id = str(order.get('orderId') or order.get('providerOrderId') or '')
assert order_id.startswith('order_sim_'), f'expected a simulated order, got {code} {list(order)}'
code, captured, _ = call('POST', API + '/billing/payments/simulate-capture', {'orderId': order_id, 'action': 'SUCCESS'}, owner)
link = None
for _ in range(20):
    _, invoices, _ = call('GET', API + '/billing/invoices', token=owner)
    link = invoices[0]['pdfUrl'] if invoices else None
    if link:
        break
    time.sleep(1)
check('the LabOS invoice PDF is generated', bool(link), f'{code} {captured}')
if link:
    code, document, _ = call('GET', link, raw=True)
    check('the owner can open it', code == 200 and document.startswith(b'%PDF'), str(code))
    bare = link.split('?')[0]
    codes = [call('GET', url, raw=True)[0] for url in (bare, bare.replace('/sign/', '/public/'))]
    check('without the signed link it cannot be opened', all(code >= 400 for code in codes), str(codes))

print(f"\n{sum(results)}/{len(results)} checks passed")
sys.exit(0 if all(results) else 1)
