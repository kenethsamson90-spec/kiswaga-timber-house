#!/usr/bin/env bash
set -euo pipefail

URL="${1:-http://localhost:5000}"
echo "Verifying security headers for: $URL"

headers=$(curl -sI "$URL" || true)
echo
echo "Response headers:\n$headers"

required=(
  "Strict-Transport-Security"
  "Content-Security-Policy"
  "X-Content-Type-Options"
  "Referrer-Policy"
  "Permissions-Policy"
)

missing=0
for h in "${required[@]}"; do
  if echo "$headers" | grep -i "^$h:" >/dev/null; then
    echo "FOUND: $h"
  else
    echo "MISSING: $h"
    missing=$((missing+1))
  fi
done

if [ $missing -ne 0 ]; then
  echo "ERROR: $missing required headers missing"
  exit 2
fi

echo "All required headers present."
