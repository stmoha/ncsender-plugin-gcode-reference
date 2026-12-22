# Releasing G-code Explorer

Releases are nearly hands-off: Claude does the editing and testing and
hands you a test build; once you've tried it in ncSender and said it's good,
Claude merges it to `main`, and GitHub tests, builds and publishes the
release by itself. Nothing to click, copy or paste.

Repo: https://github.com/stmoha/ncsender-plugin-gcode-reference
Local clone (optional): C:\Users\stefa\Documents\GitHub\ncsender-plugin-gcode-reference

---

## 1. Ask for the change
In a Claude session with this repo attached (push access), describe the
bug or feature. Claude:
- works on a fresh clone of this repo — GitHub is always the source of truth
- checks ncSender's latest source, the plugins in the registry and grblHAL
  for `$` settings, `$` commands, markers and `#` parameters the database
  doesn't have yet, and offers to add them (last done for 2.2.0)
- edits the sources (`gcode-database.js`, `build/*`), runs
  `node build/build.mjs`, and tests the result in a headless browser,
  in landscape and on a portrait 1080×1920 screen (ncSender's kiosk)
- bumps `manifest.json`'s version and rewrites `latest_release.md`: the
  new changes first, then, if the previous release went out less than
  about a week earlier, an "Also new since vX.Y.Z" section rolling up the
  releases most people won't have installed yet (back to the last release
  that has been out a while), so anyone updating sees everything they get
- for changes you can see, takes screenshots of the plugin in a mock
  ncSender dialog on a portrait 1080×1920 screen and adds them to the
  notes; they live in `.github/release-images/`, which stays out of the
  plugin ZIP

## 2. You test the ZIP first
- Claude runs every test (`node test/run-all.mjs`) and packages the change
  with the script the release workflow uses
  (`.scripts/package.sh vX.Y.Z-test1` →
  `dist/com.cncdocs.gcode-reference_vX.Y.Z-test1.zip`) and sends it to you
- the quickest way onto the machine: ncSender → Settings → Plugin Manager →
  **Install from a ZIP file**, paste the link Claude gives you (it points at
  the pushed test commit on GitHub), then hard-refresh (Ctrl+F5). Uploading
  the ZIP there works too
- the work is on a branch, not on `main`; ask for fixes and you get a new
  link and ZIP

## 3. You say it's good; the rest runs by itself
- Claude merges the branch to `main` and pushes
- that push starts the **Build and Release Plugin** workflow. It sees that
  `manifest.json` names a version with no release yet, runs every test, and
  only then creates the tag `vX.Y.Z` and the release: the packaged
  `com.cncdocs.gcode-reference_vX.Y.Z.zip` with the notes from
  `latest_release.md`. A failed test stops it before anything is published
- the same workflow then posts the release to the plugin's Discord
  channel (see **Discord** below)
- Claude checks that the workflow went green, the ZIP is attached and the
  Discord post went out
- within about an hour the registry's bot reads the release and approves it
  (or holds it for a person, see **Registry** below)
- pushes to `main` that don't change the version (docs, tests, CI) start the
  workflow too, but it ends at its first check
- **Publish release** on the website still works as a fallback: it creates
  the tag, and the workflow attaches the ZIP and fills in empty notes

## 4. You
- once the registry has approved the release, ncSender → Settings → Plugin
  Manager shows an update for G-code Explorer. Update, hard-refresh
  (Ctrl+F5), check the version
- if you also edit locally: GitHub Desktop → **Fetch origin** → **Pull
  origin** to bring the clone up to date before changing anything

## Discord
Every published release is posted to the plugin's channel on the ncSender
Discord as a short announcement: one line per `###` heading above the "Also
new since" roll-up, the first screenshot, a link to the full notes on GitHub,
and how to update. So write headings that make sense on their own. It goes through a webhook
siganberg set up for the channel.
- **The webhook lives only in the repository secret `DISCORD_WEBHOOK_URL`**
  (Settings → Secrets and variables → Actions). It is a password for posting
  in the channel, so it never goes in the repo, which is public. If it ever
  leaks, siganberg can delete the webhook and make a new one (the channel's
  settings → Integrations → Webhooks); paste the new URL into the secret.
- **Post a release by hand** (a re-post, or one from before the webhook):
  Actions → **Announce on Discord** → Run workflow; leave the tag empty for
  the latest release.
- With no secret the post is skipped, and a failed post shows as a warning
  without failing the release.
- The script is `.github/scripts/announce-discord.sh`; run it with
  `DRY_RUN=1` to print the message instead of sending it.

## Registry
`siganberg/ncSender.plugins-registry` approves releases by itself: a bot
finds each new release within the hour, reads the code and adds the exact
ZIP (by its checksum) to `approved.json`, or holds it in `held.json` for
siganberg to look at. ncSender only offers the approved file, so until then
everyone keeps the version they have. Nothing has to be submitted, and the
listing's version follows. A published ZIP must never be replaced; if
something is wrong, release a new version.

---

## Doing it by hand (fallback)
1. Edit, then `node build/build.mjs`
2. Bump `manifest.json` version, update `latest_release.md`
3. Commit and push to `main` (GitHub Desktop is fine)
4. Push a tag `vX.Y.Z` — or on github.com: Releases → Draft a new release
   → new tag `vX.Y.Z` → paste `latest_release.md` → Publish. Either way
   the workflow attaches the ZIP.

## If something looks wrong
- **No ZIP on the release:** Actions tab → the red run → its log
- **Update installed but looks unchanged:** hard-refresh (Ctrl+F5), check
  the version in Settings → Plugins — usually a cached UI
- **GitHub Desktop acting weird:** keep the clone on a plain local path,
  never inside Google Drive / OneDrive
