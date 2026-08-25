# Changelog

All notable changes to X Photo Grid are documented here.

## [Unreleased]

### Fixed

- Force page-context injection in Violentmonkey so the script consistently
  intercepts X's inline bootstrap state instead of silently running against an
  isolated `window` in some browser configurations.

### Added

- Dependency-free userscript that disables X's multi-photo carousel feature
  flag at page bootstrap so X renders its native two-to-four-photo grids.
- Focused tests for metadata, flag handling, scope safety, and fail-closed
  behavior.
- Installation, troubleshooting, architecture, security, and release guidance.
