# Architecture overview

- Status: Current
- Owner: `@rokogan`
- Last reviewed: 2026-08-25

## System context

```mermaid
flowchart LR
    User[Desktop X user] --> Manager[Userscript manager]
    Manager -->|document-start, page context| Script[X Photo Grid]
    Script -->|sets one bootstrap flag false| X[X web application]
    X -->|renders its native legacy grid| User
```

The only runtime artifact is `x-photo-grid.user.js`. Violentmonkey or
Tampermonkey injects it into a top-level X page before X assigns
`window.__INITIAL_STATE__`.

## Runtime behavior

1. The script installs a getter/setter for `window.__INITIAL_STATE__`.
2. When X assigns its bootstrap state, the script finds the default and
   per-user feature configurations.
3. It changes only `rweb_media_carousel_enabled.value` to `false`.
4. X reads the state and renders the legacy multi-photo grid itself.
5. If the state or property contract is unavailable, the script catches the
   failure and leaves X unchanged.

There is no server, build output, background process, database, configuration,
secret, log, telemetry, or owned persistent state. X's DOM, links, viewer, and
media remain owned by X.

## Boundaries and dependencies

The browser page is an untrusted external boundary. The script neither parses
user content nor sends it elsewhere. Its sole compatibility dependency is X's
private bootstrap state shape and legacy flag behavior. The test suite uses
Node's built-in test and VM modules; repository validation uses the Python
standard library.

The accepted architecture choice is recorded in
[ADR-0001](decisions/0001-use-native-feature-flag.md).
