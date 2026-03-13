#!/usr/bin/env bash
set -euo pipefail

root_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
output_dir="${root_dir}/dist"

mkdir -p "${output_dir}"

bun build "${root_dir}/apps/api/src/index.ts" --compile --target=bun --outfile "${output_dir}/sndtrackr-api"

echo "Compiled binary: ${output_dir}/sndtrackr-api"
