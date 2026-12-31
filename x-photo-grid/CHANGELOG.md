# Changelog

All notable changes to X Photo Grid are documented here.

## 0.3.0 — 2026-12-31

### Fixed

- Works again after X moved media carousels to its ScrollSnap markup. The stylesheet now matches the new `ScrollSnap-List` scroller, hides the previous/next wrappers, resets the bleed margins, and sizes the new slide wrappers so 2 to 4 photos still render as the 16:9 grid. The earlier bleed-limit carousel layout remains supported.

## 0.2.0 — 2026-12-21

### Changed

- Rebuilt for X's redesigned site, which removed the feature flag 0.1.x turned off. The script now adds one stylesheet that shows X's carousel as the classic grid for posts with 2 to 4 photos: side by side, one tall photo and two stacked, or 2×2, at 16:9. Each photo still opens X's viewer. Works in the timeline, on a post's own page and in quoted posts.
- Posts with 5 or more photos, and posts that mix photos with a video or GIF, keep X's carousel.
- Installed copies now update from this repository (`@updateURL`).

### Removed

- The feature-flag, `__INITIAL_STATE__` and `help/settings` code, the page-context injection and the `window.__X_PHOTO_GRID__` marker.

## 0.1.3 and earlier

### Changed

- Moved to [roko-tech/x-userscripts](https://github.com/roko-tech/x-userscripts), with the other X scripts (0.1.3, links only).

### Known issues

- Does nothing on X's redesigned site (checked 2026-12-21). X no longer ships `rweb_media_carousel_enabled` or `__INITIAL_STATE__`, and shows multi-photo posts as a scrolling carousel. The script finds nothing to change and leaves X's layout as it is.

### Fixed

- Keep `rweb_media_carousel_enabled` disabled when a long-running X tab
  refreshes feature switches, instead of allowing the carousel to return until
  the next full reload.
- Force page-context injection in Violentmonkey so the script consistently
  intercepts X's inline bootstrap state instead of silently running against an
  isolated `window` in some browser configurations.

### Added

- Dependency-free userscript that disables X's multi-photo carousel feature
  flag at page bootstrap so X renders its native two-to-four-photo grids.
- Focused tests for metadata, flag handling, scope safety, and fail-closed
  behavior.
- Installation, troubleshooting, architecture, security, and release guidance.
