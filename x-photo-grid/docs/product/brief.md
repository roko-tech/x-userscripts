# Product brief

- Status: Active
- Product owner: `roko-tech`
- Technical owner: `@rokogan`
- Last reviewed: 2026-08-30

## Problem

X replaced the native two-to-four-photo post grid with a horizontal carousel.
Desktop users can no longer scan all attached photos at once and must navigate
through them one at a time.

## Users and outcome

The primary user is a desktop X user with Violentmonkey or Tampermonkey. After
installing the script and reloading X, a post containing two to four photos
uses X's classic native grid while its links and photo viewer continue to work.

## Success measures

| Measure | Target | Evidence |
| --- | --- | --- |
| Grid restoration | X receives `rweb_media_carousel_enabled = false` at bootstrap and after settings refreshes | Automated userscript tests |
| Scope safety | Unrelated feature flags remain unchanged | Automated userscript test |
| Failure safety | Missing or locked bootstrap state does not break page startup | Automated userscript tests |
| Live behavior | A current X multi-photo post renders as a native grid after installation | Manual supported-browser smoke test |

## Scope

In scope is one dependency-free userscript for top-level `x.com` and
`twitter.com` desktop pages.

Non-goals are the profile Media-tab redesign, X mobile apps, media downloads,
custom grid styling, settings, telemetry, and a DOM-replacement fallback after
X removes the legacy implementation.

## Constraints and risks

- X's feature flag and settings-refresh response are private and may change
  without notice.
- The script must run in the page context at `document-start`; a full reload is
  required after installation.
- Hermetic tests prove flag handling, not current X rendering. A browser smoke
  test is required for release confidence.
- No user data, credentials, storage, external requests, or paid services are
  needed.

The first delivery slice is the installable script, deterministic bootstrap
tests, and a truthful installation/rollback guide.
