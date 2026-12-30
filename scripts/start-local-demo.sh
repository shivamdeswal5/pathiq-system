#!/usr/bin/env bash
# Starts LabOS with a demo lab full of made-up patients: the lab app on http://localhost:3001, its backend on :8090.
# Other ports than usual, so another project on 3000 and 8080 can keep running. Stop everything with Ctrl+C.
# Needs the local Supabase stack (`npx supabase@2 start`). The demo sign-in is at the top of create-local-demo-login.py.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
export NEXT_PUBLIC_API_URL=http://localhost:8090/api/v1 NEXT_PUBLIC_WS_URL=http://localhost:8090
trap 'kill $(jobs -p) 2>/dev/null' EXIT

(cd "$root/labOS-service" && npm run build) & build_backend=$!
(cd "$root/labOS-app" && npm run build) & build_app=$!
wait "$build_backend"; wait "$build_app"

# The demo script makes many requests in a short time.
PORT=8090 APP_PUBLIC_URL=http://localhost:3001 CORS_ORIGIN=http://localhost:3001 THROTTLE_LIMIT=5000 "$root/scripts/run-backend-local.sh" &
until curl -sf http://localhost:8090/api/v1/health >/dev/null; do
  jobs -rp | grep -q . || { echo "The backend did not start."; exit 1; }
  sleep 1
done
python3 -I "$root/scripts/fill-local-demo.py"

(cd "$root/labOS-app" && npx next start -p 3001) &
echo "Open http://localhost:3001"
wait
