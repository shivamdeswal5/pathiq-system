#!/usr/bin/env bash
# Starts LabOS with a demo lab full of made-up patients: the lab app on http://localhost:3001, its backend on :8090, and the
# admin panel on http://localhost:3002.
# Other ports than usual, so another project on 3000 and 8080 can keep running. Stop everything with Ctrl+C.
# Needs the local Supabase stack (`npx supabase@2 start`). The demo sign-ins are at the top of create-local-demo-login.py.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
export NEXT_PUBLIC_API_URL=http://localhost:8090/api/v1 NEXT_PUBLIC_WS_URL=http://localhost:8090
export SUPER_ADMIN_EMAILS=demo-admin@labos.test NEXT_PUBLIC_SUPER_ADMIN_EMAILS=demo-admin@labos.test
trap 'kill $(jobs -p) 2>/dev/null' EXIT

(cd "$root/labOS-service" && npm run build) & build_backend=$!
(cd "$root/labOS-app" && npm run build) & build_app=$!
(cd "$root/labOS-admin" && npm run build) & build_admin=$!
wait "$build_backend"; wait "$build_app"; wait "$build_admin"

# localhost:3012 is the website; www.pathiq.in is for take-website-pictures.mjs. The demo script makes many requests in a short time.
PORT=8090 APP_PUBLIC_URL=http://localhost:3001 CORS_ORIGIN=http://localhost:3001,http://localhost:3002,http://localhost:3012,http://www.pathiq.in THROTTLE_LIMIT=5000 "$root/scripts/run-backend-local.sh" &
until curl -sf http://localhost:8090/api/v1/health >/dev/null; do
  jobs -rp | grep -q . || { echo "The backend did not start."; exit 1; }
  sleep 1
done
python3 -I "$root/scripts/fill-local-demo.py"

(cd "$root/labOS-app" && npx next start -p 3001) &
(cd "$root/labOS-admin" && npx next start -p 3002) &
echo "Open http://localhost:3001 (lab app) or http://localhost:3002 (admin panel)"
wait
