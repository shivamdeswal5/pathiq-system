"""Creates the sign-ins for the demo lab and the admin panel in the LOCAL Supabase stack only. The passwords below protect made-up data.
Usage (repo root): npm --prefix labOS-service run seed:run:pilot-demo && python3 -I scripts/create-local-demo-login.py"""
import json, os, subprocess, urllib.error, urllib.request

OWNER = {'email': 'demo-owner@labos.test', 'password': 'local-demo-only-1',
         'id': '4aaabed8-3df0-4569-8b9f-6fcc85ecc780'}  # the owner in pilot-tenant.seed.ts
# Opens the admin panel only where the backend runs with this email in SUPER_ADMIN_EMAILS (start-local-demo.sh).
ADMIN = {'email': 'demo-admin@labos.test', 'password': ''}

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
output = subprocess.run(['npx', '-y', 'supabase@2', 'status', '-o', 'env'], cwd=root, capture_output=True, text=True, check=True).stdout
status = {k: v.strip().strip('"') for k, v in (line.split('=', 1) for line in output.splitlines() if '=' in line)}
assert status['API_URL'].startswith('http://127.0.0.1:'), 'local only'

for account in (OWNER, ADMIN):
    request = urllib.request.Request(
        status['API_URL'] + '/auth/v1/admin/users', method='POST',
        data=json.dumps({**account, 'email_confirm': True}).encode(),
        headers={'Content-Type': 'application/json', 'apikey': status['SECRET_KEY'], 'Authorization': 'Bearer ' + status['SECRET_KEY']})
    try:
        urllib.request.urlopen(request)
        print('Sign-in created for', account['email'])
    except urllib.error.HTTPError as error:
        # 422: it exists already.
        if error.code != 422:
            raise SystemExit(f'Not created: {error.code} {error.read().decode()[:200]}')
