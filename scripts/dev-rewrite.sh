#!/usr/bin/env bash
set -euo pipefail

root_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if ! command -v bun >/dev/null 2>&1; then
  echo "bun is required. Install from https://bun.sh"
  exit 1
fi

export NODE_ENV="${NODE_ENV:-development}"
export APP_ORIGIN="${APP_ORIGIN:-http://localhost:3000}"
export API_ORIGIN="${API_ORIGIN:-http://localhost:3001}"
export SESSION_SECRET="${SESSION_SECRET:-dev-session-secret-change-me-32-chars}"
export DATABASE_URL="${DATABASE_URL:-postgres://postgres:postgres@localhost:5432/sndtrackr}"

cleanup() {
  if [[ -n "${api_pid:-}" ]]; then
    kill "${api_pid}" >/dev/null 2>&1 || true
  fi
  if [[ -n "${web_pid:-}" ]]; then
    kill "${web_pid}" >/dev/null 2>&1 || true
  fi
}

trap cleanup EXIT INT TERM

echo "[rewrite-dev] starting web on ${APP_ORIGIN}"
bun run --cwd "${root_dir}/apps/web" dev &
web_pid=$!

echo "[rewrite-dev] starting api on ${API_ORIGIN}"
bun run --cwd "${root_dir}/apps/api" dev &
api_pid=$!

wait "${web_pid}" "${api_pid}"
