"""Fills the demo lab in the LOCAL stack with a working day of made-up patients, through the real API.
Run it again to move the due times to "now": it adds only what is missing and keeps results you typed yourself.
Usage: scripts/start-local-demo.sh runs it. Alone: python3 -I scripts/fill-local-demo.py (backend on :8090)."""
import datetime, importlib.util, json, os, subprocess, urllib.error, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
API = os.environ.get('DEMO_API', 'http://localhost:8090/api/v1')
assert API.startswith('http://localhost:'), 'local only'

spec = importlib.util.spec_from_file_location('demo_login', os.path.join(HERE, 'create-local-demo-login.py'))
login = importlib.util.module_from_spec(spec)
spec.loader.exec_module(login)  # creates the sign-in if it is missing

LAB = '6aaabed8-3df0-4569-8b9f-6fcc85ecc783'  # pilot-tenant.seed.ts
CBC, LFT, KFT = 'Complete Blood Count (CBC) with ESR', 'Liver Function Test (LFT)', 'Kidney Function Test (KFT / RFT with Electrolytes)'
LIPID, SUGAR, HBA1C = 'Comprehensive Lipid Profile', 'Blood Glucose (Fasting & Post-Prandial)', 'Glycated Hemoglobin (HbA1c)'
THYROID, URINE, VIT_D = 'Thyroid Profile Total (T3, T4, TSH)', 'Urine Routine & Microscopic Examination', '25-OH Vitamin D Total'
READY_AFTER = {CBC: 60, LFT: 120, KFT: 120, LIPID: 120, SUGAR: 45, HBA1C: 90, THYROID: 240, URINE: 45, VIT_D: 1440}
HOUR, DAY = 60, 1440
NEW, HALF, READY, SIGNED = 'nothing entered', 'half entered', 'all entered', 'signed'

# name, age, sex, tests, doctor (0-2 or None), minutes since the sample, state, share of the bill paid, results that are not normal
VISITS = [
    ('Kavita Sharma', '42 YRS', 'FEMALE', [CBC, SUGAR], 0, 85, HALF, 0, {}),
    ('Mohan Lal', '67 YRS', 'MALE', [KFT, CBC], 0, 140, READY, 0.5, {'Serum Creatinine': '2.4', 'Hemoglobin (Hb)': '9.1'}),
    ('Asha Devi', '31 YRS', 'FEMALE', [CBC], 1, 70, READY, 0, {'Hemoglobin (Hb)': '6.4', 'Packed Cell Volume (PCV)': '21'}),
    ('Imran Khan', '29 YRS', 'MALE', [SUGAR, URINE], None, 25, NEW, 0, {}),
    ('Pooja Rani', '26 YRS', 'FEMALE', [THYROID, CBC], 1, 40, NEW, 1, {}),
    ('Harpreet Singh', '54 YRS', 'MALE', [LIPID, SUGAR, HBA1C], 0, 75, HALF, 0, {'Total Cholesterol': '248'}),
    ('Sushila Kumari Chaudhary Srivastava', '71 YRS', 'FEMALE', [LFT, KFT, CBC, LIPID, THYROID], 2, 30, NEW, 0, {}),
    ('Rohit Verma', '35 YRS', 'MALE', [LFT], None, 15, NEW, 0, {}),
    ('Baby Anaya', '5 MOS', 'FEMALE', [CBC], 1, 20, NEW, 0, {}),
    ('Geeta Saini', '48 YRS', 'FEMALE', [VIT_D], 2, 200, NEW, 0, {}),
    ('Naresh Kumar', '59 YRS', 'MALE', [HBA1C, LIPID], 0, 230, SIGNED, 0, {'HbA1c (Glycated Hb)': '8.2', 'Serum Triglycerides': '212'}),
    ('Simran Kaur', '23 YRS', 'FEMALE', [CBC, URINE], 1, 300, SIGNED, 1, {}),
    ('Dinesh Gupta', '45 YRS', 'MALE', [LFT], None, 260, SIGNED, 0.4, {'SGPT / ALT (Alanine Aminotransferase)': '96'}),
    ('Meena Joshi', '38 YRS', 'FEMALE', [THYROID], 1, 1 * DAY + 5 * HOUR, SIGNED, 1, {'Thyroid Stimulating Hormone (TSH)': '8.9'}),
    ('Balwinder Singh', '62 YRS', 'MALE', [KFT, SUGAR], 0, 2 * DAY + 3 * HOUR, SIGNED, 0, {'Fasting Plasma Glucose (FBS)': '168'}),
    ('Farida Begum', '51 YRS', 'FEMALE', [LIPID], 2, 4 * DAY, SIGNED, 1, {}),
    ('Arjun Mehta', '33 YRS', 'MALE', [CBC, LFT, KFT], 2, 7 * DAY, SIGNED, 1, {}),
    ('Lakshmi Nair', '57 YRS', 'FEMALE', [HBA1C, SUGAR], 0, 12 * DAY, SIGNED, 1, {'HbA1c (Glycated Hb)': '7.1'}),
    # The report on the website: a mild anemia, with values that fit together as a doctor would expect
    ('Grace Okafor', '34 YRS', 'FEMALE', [CBC], 1, 170, SIGNED, 1,
     {'Hemoglobin (Hb)': '11.6', 'RBC Count': '4.05', 'Packed Cell Volume (PCV)': '36.1', 'Mean Corpuscular Volume (MCV)': '89.1',
      'Mean Corpuscular Hemoglobin (MCH)': '28.6', 'Mean Corpuscular Hb Conc (MCHC)': '32.1', 'Neutrophils': '58'}),
]
# Signed blood counts of one patient over the years, to show how results change: date, results that are not in the middle of normal
EARLIER_COUNTS = [
    ('2025-03-10', {'Hemoglobin (Hb)': '12.1', 'RBC Count': '4.10', 'Packed Cell Volume (PCV)': '37.0', 'Mean Corpuscular Volume (MCV)': '86.0'}),
    ('2025-09-14', {'Hemoglobin (Hb)': '10.6', 'RBC Count': '3.95', 'Packed Cell Volume (PCV)': '32.0', 'Mean Corpuscular Volume (MCV)': '81.0'}),
    ('2026-03-03', {'Hemoglobin (Hb)': '8.9', 'RBC Count': '3.62', 'Packed Cell Volume (PCV)': '27.4', 'Mean Corpuscular Volume (MCV)': '75.7',
                    'Red Cell Distribution Width (RDW-CV)': '17.1', 'ESR (Erythrocyte Sedimentation Rate)': '24'}),
]
HOME_VISITS = [('Shanti Devi', '78 YRS', 'FEMALE', '07:30-08:30', [CBC, KFT], True, 0), ('Ramesh Chand', '66 YRS', 'MALE', '09:00-10:00', [SUGAR], True, 0),
               ('Neelam Arora', '44 YRS', 'FEMALE', '17:00-18:00', [THYROID], False, 0), ('Suresh Pal', '70 YRS', 'MALE', '07:00-08:00', [LIPID, HBA1C], True, 1)]


def sql(text):
    return subprocess.run(['docker', 'exec', 'supabase_db_labos', 'psql', '-U', 'postgres', '-v', 'ON_ERROR_STOP=1', '-Atc', text],
                          capture_output=True, text=True, check=True).stdout.strip()


def call(method, url, body=None, headers=None):
    request = urllib.request.Request(url, method=method, data=None if body is None else json.dumps(body).encode(),
                                     headers={'Content-Type': 'application/json', **(headers or {})})
    try:
        with urllib.request.urlopen(request) as answer:
            text = answer.read()
            return json.loads(text) if text else None
    except urllib.error.HTTPError as error:
        raise SystemExit(f'{method} {url}: {error.code} {error.read().decode()[:300]}')


signed_in = call('POST', login.status['API_URL'] + '/auth/v1/token?grant_type=password', {'email': login.OWNER['email'], 'password': login.OWNER['password']},
                 {'apikey': login.status['PUBLISHABLE_KEY']})
api = lambda method, path, body=None: call(method, API + path, body, {'Authorization': 'Bearer ' + signed_in['access_token']})

# Signing needs a registered doctor; the number is made up and says so.
api('PATCH', f'/labs/members/{login.OWNER["id"]}', {'qualification': 'MD (Pathology)', 'councilRegistrationNumber': 'DEMO/0000'})
for test, minutes in READY_AFTER.items():
    sql(f"UPDATE test_panels SET tat_minutes = {minutes} WHERE lab_id = '{LAB}' AND name = '{test}' AND tat_minutes IS NULL")

sql(f"UPDATE test_panels t SET specimens = p.specimens FROM panel_templates p WHERE t.lab_id = '{LAB}' AND p.name = t.name AND t.specimens = '{{}}'")
# A signed report keeps its own copy of the tests, so the practice reports signed before the tests had a sample need it there too.
sql(f"""UPDATE reports r SET signed_panels = (
  SELECT jsonb_agg(CASE WHEN jsonb_array_length(e.panel->'specimens') = 0 AND t.id IS NOT NULL THEN jsonb_set(e.panel, '{{specimens}}', to_jsonb(t.specimens)) ELSE e.panel END ORDER BY e.n)
  FROM jsonb_array_elements(r.signed_panels) WITH ORDINALITY e(panel, n) LEFT JOIN test_panels t ON t.lab_id = r.lab_id AND t.name = e.panel->>'name')
  WHERE r.lab_id = '{LAB}' AND r.signed_panels IS NOT NULL""")

panels = {panel['name']: panel['id'] for panel in api('GET', '/panels')}
doctors = sorted(doctor['id'] for doctor in api('GET', '/referrals/doctors'))
patients = {patient['name']: patient for patient in api('GET', '/patients?limit=500')['data']}
# The latest of each patient: the list has the newest first.
reports = {report['patient']['name']: report for report in reversed(api('GET', '/reports?limit=500')['data'])}


def usual_result(parameter):
    """A value in the middle of the normal range."""
    normal, options = parameter.get('normalRange') or {}, parameter.get('options')
    if normal.get('type') == 'text' or options:
        text = normal.get('text', '')
        return text if not options or text in options else options[0]
    if 'min' not in normal or 'max' not in normal:
        return '1'
    low, high = normal['min'], normal['max']
    middle = (low + high) / 2
    return f'{middle:.0f}' if high - low > 20 else f'{middle:.1f}' if high - low > 1 else f'{middle:.2f}'


def make_report(patient_id, tests, doctor, state, unusual):
    made = api('POST', '/reports', {'patientId': patient_id, 'refByDoctorId': None if doctor is None else doctors[doctor],
                                    'panelIds': [panels[test] for test in tests], 'billing': {}})
    report = api('GET', f"/reports/{made['id']}")
    tested = [parameter for ordered in report['reportPanels'] for section in ordered['panel']['sections'] for parameter in section['parameters']]
    entered = {NEW: 0, HALF: len(tested) // 2}.get(state, len(tested))
    if entered:
        api('PUT', f"/reports/{report['id']}/results", {'values': [
            {'parameterId': parameter['id'], 'value': unusual.get(parameter['name']) or usual_result(parameter)} for parameter in tested[:entered]]})
    if state == SIGNED:
        api('POST', f"/reports/{report['id']}/finalize")
    return report


def pay(report, share, method):
    bill = sql(f"SELECT id, total_amount FROM invoices WHERE report_id = '{report['id']}'")
    if bill and share:
        bill_id, total = bill.split('|')
        api('POST', f'/invoices/{bill_id}/payments', {'amount': round(float(total) * share), 'paymentMethod': method})


for number, (name, age, sex, tests, doctor, minutes_ago, state, paid_share, unusual) in enumerate(VISITS, 1):
    report = reports.get(name)
    if not report:
        patient = patients.get(name) or api('POST', '/patients', {'name': name, 'age': age, 'sex': sex, 'phone': f'+9199999000{number:02d}', 'address': 'Demo Street, Barara'})
        patients[name] = patient
        report = make_report(patient['id'], tests, doctor, state, unusual)
        pay(report, paid_share, ['CASH', 'UPI'][number % 2])
        print('added', name)
    if minutes_ago >= DAY:
        # An older report must not carry today's number.
        day = (datetime.datetime.now() - datetime.timedelta(minutes=minutes_ago)).strftime('%Y%m%d')
        sql(f"UPDATE reports SET report_number = 'R-{day}-01{number:02d}' WHERE id = '{report['id']}'")
    # Counted from now each time, so the demo always looks like a day at work.
    sample, signed = f"now() - interval '{minutes_ago} minutes'", f"now() - interval '{max(10, minutes_ago - 150)} minutes'"
    sql(f"""UPDATE reports SET created_at = {sample}, sample_collected_at = {sample},
              finalized_at = CASE WHEN finalized_at IS NULL OR '{state}' <> '{SIGNED}' THEN finalized_at ELSE {signed} END WHERE id = '{report['id']}';
            UPDATE invoices SET created_at = {sample} WHERE report_id = '{report['id']}';
            UPDATE invoice_payments SET paid_at = {signed} WHERE invoice_id IN (SELECT id FROM invoices WHERE report_id = '{report['id']}');""")

counted, _, _, _, doctor, *_ = VISITS[0]
for day, results in EARLIER_COUNTS:
    number = f"R-{day.replace('-', '')}-0901"
    if not sql(f"SELECT 1 FROM reports WHERE lab_id = '{LAB}' AND report_number = '{number}'"):
        report = make_report(patients[counted]['id'], [CBC], doctor, SIGNED, results)
        pay(report, 1, 'CASH')
        sql(f"""UPDATE reports SET report_number = '{number}', created_at = '{day} 10:00+05:30', sample_collected_at = '{day} 10:00+05:30', finalized_at = '{day} 11:30+05:30' WHERE id = '{report['id']}';
                UPDATE invoices SET created_at = '{day} 10:00+05:30' WHERE report_id = '{report['id']}';
                UPDATE invoice_payments SET paid_at = '{day} 10:05+05:30' WHERE invoice_id IN (SELECT id FROM invoices WHERE report_id = '{report['id']}');
                UPDATE patients SET created_at = LEAST(created_at, '{day} 10:00+05:30') WHERE id = '{patients[counted]['id']}';""")

booked = {visit['patientName'] for day in ('TODAY', 'TOMORROW', 'LATER') for visit in api('GET', f'/collections?limit=500&day={day}')['data']}
for number, (name, age, sex, slot, tests, fasting, days) in enumerate(HOME_VISITS, 1):
    if name not in booked:
        api('POST', '/collections', {'patientName': name, 'patientAge': age, 'patientSex': sex, 'patientPhone': f'+9199999001{number:02d}', 'timeSlot': slot,
                                     'address': f'House {number * 7}, Demo Street, Barara', 'testNames': tests, 'isFastingRequired': fasting,
                                     'preferredDate': (datetime.date.today() + datetime.timedelta(days=days)).isoformat()})
sql(f"UPDATE collection_requests SET preferred_date = current_date WHERE lab_id = '{LAB}' AND status = 0 AND preferred_date < current_date")
print('The demo lab is ready.')
