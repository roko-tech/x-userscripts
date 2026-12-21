# ADR-0002: Preserve the flag across X settings refreshes

- Date: 2026-08-30
- Status: Superseded by ADR-0003
- Owners: `@rokogan`
- Supersedes: ADR-0001
- Related: Long-running tab regression

## Context

The bootstrap-only implementation correctly disabled
`rweb_media_carousel_enabled` on a fresh page. X now refreshes feature switches
through its `help/settings` endpoint during a long-running single-page session.
That response restored the effective flag to `true`, so the carousel could
return even though the userscript marker remained present.

The requested outcome remains X's native two-to-four-photo grid. Rebuilding or
restyling tweet DOM would expand the compatibility and accessibility risk.

## Considered options

### Continue patching only bootstrap state

This retains the smallest integration surface but knowingly loses the grid
after X refreshes feature switches.

### Rebuild the carousel DOM

This avoids the feature-switch lifecycle but depends on volatile selectors and
can break X's links, viewer, keyboard behavior, or accessibility.

### Patch the refreshed settings response

X currently loads feature-switch updates through `XMLHttpRequest` from
`help/settings`. Intercepting reads of that one response can set the same named
flag to `false` before X stores it. Other endpoints, settings, and response
failures can remain untouched.

## Decision

Keep the bootstrap patch and also wrap the configurable
`XMLHttpRequest.prototype.responseText` getter. Rewrite a response only when its
path ends in `/1.1/help/settings` or `/1.1/help/settings.json` and its parsed
top-level `config` contains `rweb_media_carousel_enabled`. Change only that
flag's `value` to `false`.

Do not add a DOM fallback, userscript permission, network request, dependency,
storage, logging, or telemetry. Return unrelated endpoints, missing flags, and
malformed settings responses unchanged.

## Consequences and validation

Long-running tabs retain the native grid across X's current feature-switch
refresh. The script now depends on the settings endpoint and XHR response
contract in addition to bootstrap state and the legacy renderer. If the XHR
getter cannot be wrapped or the response shape changes, that refresh path fails
closed and X receives its original response.

Automated tests cover the refreshed flag, unrelated settings, unrelated
endpoints, malformed JSON, bootstrap behavior, and locked bootstrap state. A
supported-browser smoke test remains required for current X rendering,
userscript-manager injection, native links, and viewer behavior.
