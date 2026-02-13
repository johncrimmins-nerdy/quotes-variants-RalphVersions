#!/bin/bash -e

# Provide sourcemaps to a NewRelic app
export VTD_PROJECT_ROOT="$(pwd)"
export VTD_APP_NAME="nrdy-marketing-engine"

set -e

# install publish-sourcemap for simplicity
npm install -g @newrelic/publish-sourcemap

# set up correct asset host
if [[ $ENVIRONMENT == "pr" ]]; then
  export ASSET_HOST=assets2.varsitytutors.com
else
  export ASSET_HOST=assets2.vtstaging.com
fi

upload_source() {
  ASSET=$1
  TIMESTAMP=$(date +%s)
  RELEASENAME=$(git rev-parse --short HEAD)
  SOURCEMAP=`sed -n -E 's/.*sourceMappingURL=([^*.]+[^\n]*)/\1/p' < $ASSET`
  if [[ $SOURCEMAP ]]; then
    echo ''
    echo "Uploading source map to NR ${SOURCEMAP}"
    SOURCEMAP_PATH="$(echo $ASSET | sed -E 's/(.*)\/[^\/]+$/\1/')/$SOURCEMAP"
    ASSET_URL="https://$ASSET_HOST/nrdy-marketing-engine/_next/static$(echo $ASSET | sed -E 's/.*\/static//' | sed 's/\[/%5B/g' | sed 's/\]/%5D/g')"
    echo "SOURCEMAP PATH: $SOURCEMAP_PATH"
    echo "ASSET URL: $ASSET_URL"
    publish-sourcemap $SOURCEMAP_PATH $ASSET_URL --nrAdminKey=$NEW_RELIC_API_KEY --applicationId=$NEW_RELIC_APP_ID --apiKey=$NEW_RELIC_API_KEY --releaseId=$TIMESTAMP --releaseName=$RELEASENAME
  fi
}

export -f upload_source

# loop through and publish all script and style assets with sourcemaps
find $VTD_PROJECT_ROOT/static/chunks -type f -iname "*.js" -exec bash -c "upload_source \"{}\"" \;
