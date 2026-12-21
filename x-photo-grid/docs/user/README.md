# User guide

## Install

1. Install Violentmonkey or Tampermonkey in a desktop Chromium or Firefox
   browser.
2. Click the **Install** button in the [README](../../README.md) and approve.
3. Reload every open X tab.

On a post with two to four photos, the photos show together as the classic
grid. Clicking a photo opens X's photo viewer.

## Remove or temporarily disable

Use the userscript manager's toggle or delete action, then reload X. No data
cleanup is required because the script stores nothing.

## Troubleshooting

- If photos remain a carousel, check that the script is enabled on `x.com` and
  reload.
- Posts with 5 or more photos, or with a video or GIF among the photos, keep
  X's carousel. That is expected.
- If the grid stopped after an X update, X likely changed its carousel markup.
  Report a public example post and your browser, manager and script versions.
- The native X Android and iOS apps cannot run this userscript.

Do not share cookies, tokens, browser profiles, private posts, or screenshots
containing personal information in a bug report. Security issues belong in the
private reporting channel described in [SECURITY.md](../../../SECURITY.md).

## Privacy and permissions

The script requests no userscript APIs, sends no requests, keeps no storage and
records no telemetry. It adds one stylesheet to x.com.
