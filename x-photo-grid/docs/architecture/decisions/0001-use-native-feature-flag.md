# ADR-0001: Use X's native photo-grid feature flag

- Date: 2026-08-25
- Status: Superseded by ADR-0002
- Owners: `@rokogan`
- Related: Initial implementation

## Context

X currently selects its multi-photo carousel with the private bootstrap flag
`rweb_media_carousel_enabled`. The requested outcome is the former grid, not a
new gallery implementation.

## Considered options

### Disable the native feature flag

Patch the value before X starts and let X render, route, and open photos. This
is very small and preserves native behavior, but depends on an undocumented
flag and legacy code remaining available.

### Rewrite the carousel with CSS

Reflow X's current `ScrollSnap` DOM into a grid. This can survive loss of the
legacy flag, but depends on volatile selectors and dimensions and can break
click targets or accessibility.

### Replace the gallery DOM with JavaScript

Observe tweets and construct a custom grid. This offers control but duplicates
X behavior, adds lifecycle complexity, and creates more compatibility and
security surface than the request needs.

## Decision

Disable only `rweb_media_carousel_enabled` in X's default and per-user bootstrap
configurations at `document-start`. Do not change the profile redesign flag or
add a DOM fallback.

## Consequences and validation

The script remains dependency-free and native links/viewers stay under X's
control. A future X change may make it a harmless no-op; that is preferable to
silently manipulating unknown DOM. Automated tests cover both configurations,
unrelated flags, missing state, existing state, and a locked property. A
supported-browser smoke test remains required because tests cannot prove X's
live implementation.
