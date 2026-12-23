#!/usr/bin/env bash
# Runs the built backend against the LOCAL Supabase stack, whatever labOS-service/.env points at.
# The local keys are read from the running stack and passed in memory; nothing is written or printed.
# Usage (from anywhere, after `npx supabase@2 start` and `npm run build` in labOS-service): scripts/run-backend-local.sh
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
local_stack="$(cd "$root" && npx -y supabase@2 status -o env 2>/dev/null)"
read_value() { sed -n "s/^$1=\"\{0,1\}\([^\"]*\)\"\{0,1\}$/\1/p" <<<"$local_stack"; }

export SUPABASE_URL="$(read_value API_URL)"
export SUPABASE_ANON_KEY="$(read_value PUBLISHABLE_KEY)"
export SUPABASE_SERVICE_ROLE_KEY="$(read_value SECRET_KEY)"
# Local payments are always simulated, never sent to Razorpay.
export NODE_ENV=development RAZORPAY_KEY_ID=rzp_test_placeholder RAZORPAY_KEY_SECRET=test_secret_placeholder
export DATABASE_HOST=127.0.0.1 DATABASE_PORT=54322
[[ "$SUPABASE_URL" == http://127.0.0.1:* && -n "$SUPABASE_SERVICE_ROLE_KEY" ]] || { echo "The local Supabase stack is not running."; exit 1; }

cd "$root/labOS-service"
exec node dist/main
