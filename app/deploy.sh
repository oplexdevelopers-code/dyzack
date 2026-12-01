#!/usr/bin/env bash
# Build locally and ship dist/ to the Lightsail box that nginx serves from
# /var/www/dyzack/dist (dyzack.com + dyzack.co.uk).
#
#   ./deploy.sh              build + deploy
#   ./deploy.sh rollback     swap back to the newest backup
set -euo pipefail
cd "$(dirname "$0")"

HOST=${DEPLOY_HOST:-ubuntu@13.207.133.154}
KEY=${DEPLOY_KEY:-$HOME/Downloads/LightsailDefaultKey-ap-south-1.pem}
DIR=/var/www/dyzack
KEEP=5
SSH=(ssh -i "$KEY" "$HOST")

if [[ ${1:-} == rollback ]]; then
  "${SSH[@]}" "set -e; cd $DIR; prev=\$(ls -dt dist.backup-* | head -1); \
    mv dist dist.failed-\$(date +%Y%m%d_%H%M%S); mv \"\$prev\" dist; echo \"rolled back to \$prev\""
  exit
fi

npm ci
npm run build

# Upload into a side directory first so the live site is never half-written.
rsync -az --delete -e "ssh -i $KEY" dist/ "$HOST:$DIR/dist.new/"

# Swap in (two renames, milliseconds) and prune old backups.
"${SSH[@]}" "set -e; cd $DIR; ts=\$(date +%Y%m%d_%H%M%S); \
  mv dist dist.backup-\$ts; mv dist.new dist; \
  ls -dt dist.backup-* | tail -n +$((KEEP + 1)) | xargs -r rm -rf; \
  echo deployed; ls -d dist*"

curl -fsS -o /dev/null -w "https://dyzack.com/ -> %{http_code}\n" https://dyzack.com/
curl -fsS -o /dev/null -w "https://dyzack.com/sitemap.xml -> %{http_code}\n" https://dyzack.com/sitemap.xml
