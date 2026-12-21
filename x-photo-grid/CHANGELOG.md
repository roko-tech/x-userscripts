# Changelog

All notable changes to X Photo Grid are documented here.

## [Unreleased]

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
