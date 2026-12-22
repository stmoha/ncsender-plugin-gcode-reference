#!/usr/bin/env bash
# Posts a release announcement to the plugin's Discord channel.
#
#   announce-discord.sh <tag> <notes.md>
#
# Needs DISCORD_WEBHOOK_URL (the repository secret of that name); without it
# the announcement is skipped, so forks and test runs never fail on it.
# The post is short on purpose: what changed as one line each (the notes'
# "###" headings above the "Also new since" roll-up), the first screenshot,
# a link to the full notes on GitHub, and how to update.
set -euo pipefail

TAG="${1:?tag}"
SRC="${2:?notes file}"
# notes typed on the website come with Windows line endings
NOTES=$(mktemp)
tr -d '\r' < "$SRC" > "$NOTES"

if [ -z "${DISCORD_WEBHOOK_URL:-}" ]; then
  echo "::notice::DISCORD_WEBHOOK_URL is not set - skipping the Discord announcement"
  exit 0
fi

REPO="${GITHUB_REPOSITORY:-stmoha/ncsender-plugin-gcode-reference}"
NAME=$(jq -r '.name' manifest.json)
ID=$(jq -r '.id' manifest.json)
RELEASE_URL="https://github.com/${REPO}/releases/tag/${TAG}"
ZIP_URL="https://github.com/${REPO}/releases/download/${TAG}/${ID}_${TAG}.zip"

# This release's part of the notes.
OWN=$(awk '/^## Also new since/ { exit } { print }' "$NOTES")
IMAGE=$(grep -o '<img [^>]*src="[^"]*"' <<< "$OWN" | sed 's/.*src="\([^"]*\)".*/\1/' | sed -n 1p || true)
DESC=$(sed -n 's/^### */- /p' <<< "$OWN" | sed -n 1,8p)
DESC="${DESC:+${DESC}$'\n\n'}**[See the full release notes on GitHub](${RELEASE_URL})**"

PAYLOAD=$(jq -n \
  --arg title "${NAME} ${TAG} released" \
  --arg url "$RELEASE_URL" \
  --arg desc "$DESC" \
  --arg zip "$ZIP_URL" \
  --arg id "$ID" \
  --arg image "$IMAGE" \
  '{
    embeds: [{
      title: $title, url: $url, description: $desc, color: 1941124,
      fields: [{ name: "Update",
                 value: ("ncSender → Settings → Plugins → **Update**, or [download the ZIP](" + $zip + ")") }],
      footer: { text: $id }
    } + (if $image == "" then {} else { image: { url: $image } } end)]
  }')

if [ "${DRY_RUN:-}" = "1" ]; then
  echo "$PAYLOAD"
  exit 0
fi

if ! curl -sS --fail-with-body -H "Content-Type: application/json" -d "$PAYLOAD" "$DISCORD_WEBHOOK_URL"; then
  echo "::warning::The Discord announcement for ${TAG} failed - check the DISCORD_WEBHOOK_URL secret"
  exit 1
fi
echo "Announced ${TAG} on Discord"
