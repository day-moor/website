#!/usr/bin/env bash
# Build the sites and publish dist/ to S3, then invalidate CloudFront.
#
#   scripts/deploy.sh [production|preview]
#
# Bucket and distribution ids are not kept in the repo. They come from the environment, or
# from .env.production / .env.preview next to package.json (both gitignored):
#
#   SITE_BUCKET                  S3 bucket that backs the CloudFront origins
#   CLOUDFRONT_DISTRIBUTION_IDS  space-separated ids (www, careers, newsroom, trust; one id for preview)
#
# preview publishes to the bucket behind preview.daymoor.dev (VPN only).
set -euo pipefail

target="${1:-production}"
case "$target" in
  production | preview) ;;
  *)
    echo "usage: $0 [production|preview]" >&2
    exit 2
    ;;
esac

root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"

if [[ -f ".env.${target}" ]]; then
  set -a
  # shellcheck disable=SC1090
  source ".env.${target}"
  set +a
fi

: "${SITE_BUCKET:?SITE_BUCKET is not set (see scripts/deploy.sh)}"
: "${CLOUDFRONT_DISTRIBUTION_IDS:?CLOUDFRONT_DISTRIBUTION_IDS is not set (see scripts/deploy.sh)}"

npm run build

# Hashed assets never change once published; HTML, feeds and sitemaps revalidate every 5 minutes.
aws s3 sync dist/ "s3://${SITE_BUCKET}/" --delete \
  --exclude '*.html' --exclude '*.xml' --exclude '*.json' --exclude '*.txt' \
  --cache-control 'public, max-age=31536000, immutable'
aws s3 sync dist/ "s3://${SITE_BUCKET}/" --delete \
  --exclude '*' --include '*.html' --include '*.xml' --include '*.json' --include '*.txt' \
  --cache-control 'public, max-age=300, must-revalidate'

for distribution in ${CLOUDFRONT_DISTRIBUTION_IDS}; do
  aws cloudfront create-invalidation --distribution-id "$distribution" --paths '/*' >/dev/null
  echo "invalidated ${distribution}"
done

echo "deployed ${target} from $(git rev-parse --short HEAD)"
