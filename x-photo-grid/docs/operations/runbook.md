# Operations runbook

- Owner: `@rokogan`
- Runtime: each user's desktop browser

There is no hosted service or production environment.

## Install or update

Install the reviewed `x-photo-grid.user.js` in Violentmonkey or Tampermonkey,
then fully reload X. For an update, replace the installed source with the exact
reviewed version and repeat the live smoke test in [testing](../testing.md).

## Health check

Open a current public post with two to four photos. Healthy behavior is X's
native grid with working photo links and viewer, including after a long-running
tab refreshes X's feature switches. The script exposes a read-only page marker
named `window.__X_PHOTO_GRID__` for developer diagnosis; it contains only the
script version.

## Rollback

Disable or remove X Photo Grid in the userscript manager and fully reload all X
tabs. X then controls its standard layout. There is no data migration or restore
step.

## Common failures

- **Carousel remains:** confirm the script is enabled for `x.com`, then fully
  reload. If the marker is absent, document-start/page-context injection failed.
- **Marker exists but carousel remains:** confirm version 0.1.2 or newer is
  installed. X may have changed the bootstrap flag, the `help/settings`
  response, or the legacy layout. Disable the script and open an issue with the
  browser, manager, script version, public example URL, and sanitized console
  evidence.
- **X page behaves unexpectedly:** disable the script, reload, and compare. If
  the behavior remains, it is not caused by the active script.

Never include cookies, tokens, private-post content, or account exports in an
issue.
