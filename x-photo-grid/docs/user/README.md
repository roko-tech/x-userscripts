# User guide

## Install

1. Install Violentmonkey or Tampermonkey in a desktop Chromium or Firefox
   browser.
2. Open the repository's `x-photo-grid.user.js` file in the manager and confirm
   installation.
3. Fully reload every open X tab.

On a post with two to four photos, all photos should be visible together in X's
classic native layout. Selecting a tile should still open X's photo viewer.

## Remove or temporarily disable

Use the userscript manager's toggle or delete action, then fully reload X. No
data cleanup is required because the script stores nothing.

## Troubleshooting

- If photos remain a carousel, verify the script is enabled on `x.com` and do a
  full reload rather than client-side navigation.
- If the problem started after an X update, disable the script. X may have
  removed the private legacy flag; report a public example URL and versions of
  the browser, userscript manager, and script.
- If a single-photo post or profile Media tab is unchanged, that is expected.
- The native X Android and iOS apps cannot run this userscript.

Do not share cookies, tokens, browser profiles, private posts, or screenshots
containing personal information in a bug report. Security issues belong in the
private reporting channel described in [SECURITY.md](../../SECURITY.md).

## Privacy and permissions

The script requests no privileged userscript APIs, sends no requests, keeps no
storage, and records no telemetry. It changes one in-memory X feature flag for
the lifetime of the loaded page.
