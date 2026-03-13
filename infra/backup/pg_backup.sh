#!/usr/bin/env bash
set -euo pipefail

backup_dir="${1:-/var/backups/sndtrackr}"
timestamp="$(date +%Y%m%d_%H%M%S)"
filename="${backup_dir}/sndtrackr_${timestamp}.sql.gz"

mkdir -p "${backup_dir}"

pg_dump --dbname="${DATABASE_URL}" --format=plain --no-owner --no-privileges | gzip > "${filename}"

find "${backup_dir}" -type f -name "sndtrackr_*.sql.gz" -mtime +14 -delete

echo "Backup written to ${filename}"
