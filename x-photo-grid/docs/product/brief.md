# Product brief

- Status: Active
- Product owner: `roko-tech`
- Technical owner: `@rokogan`
- Last reviewed: 2026-12-21

## Problem

X replaced its two-to-four-photo post grid with a horizontal carousel.
Desktop users can no longer scan all attached photos at once and must navigate
through them one at a time.

## Users and outcome

The primary user is a desktop X user with Violentmonkey or Tampermonkey. After
installing the script and reloading X, a post containing two to four photos
shows them as the classic grid, while each photo still opens X's viewer.

## Success measures

| Measure | Target | Evidence |
| --- | --- | --- |
| Grid | 2, 3 and 4 photo carousels get the classic layouts at 16:9 | Automated tests; live check |
| Scope safety | Carousels with 5 or more items, video or GIF, and everything outside carousels are left alone | Automated tests; live check |
| Native viewer | Clicking any photo in the grid opens X's viewer on that photo | Live check |
| Failure safety | If X changes its markup, the stylesheet stops matching and X's carousel returns | By design: CSS only |

## Scope

In scope is one dependency-free userscript for top-level `x.com` and
`twitter.com` desktop pages, which adds one stylesheet.

Non-goals are a grid for 5 or more photos or for mixed media, the profile Media
tab, X mobile apps, media downloads, settings and telemetry.

## Constraints and risks

- X's carousel markup is private and may change without notice.
- Tests check selectors against markup shaped like X's, without layout. A
  browser check is required for release confidence.
- No user data, credentials, storage, external requests, or paid services are
  needed.
