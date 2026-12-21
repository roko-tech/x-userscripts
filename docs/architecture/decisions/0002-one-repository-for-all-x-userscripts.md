# ADR-0002: Keep all X userscripts in one repository

- Status: Accepted
- Date: 2026-12-21
- Owner: @rokogan

## Context

The owner's X userscripts lived in three repositories (`x-hide-quote-posts`, `x-quran-font`, `x-photo-grid`), each with its own copy of the project-starter files, CI and settings. Patched copies of two third-party scripts, made when X's December 2026 redesign broke them, existed only as loose local files. X changes its site often, and fixing several scripts at once meant working across all of them.

## Decision

One repository holds every X userscript, each in its own folder with its script, tests, README, changelog and license. The root provides the shared tooling: one `package.json`, one CI workflow, the validator and the docs. The three repositories' histories were replayed into their folders, so `git log -- <folder>` shows each script's past.

The scripts stay independent: no shared code, no build step. Each `.user.js` file is still the installable artifact.

## Alternatives considered

- **Keep separate repositories, add the patched scripts as more repositories.** No migration, but the starter files and settings are duplicated per script, and a cross-script fix needs several pull requests.
- **An index repository that only links to the others.** Cheap, but the patched scripts still need a home, and nothing is consolidated.

## Consequences

- Install and update links change to `raw.githubusercontent.com/roko-tech/x-userscripts/main/<folder>/<file>`. Installed copies only move when they install a version whose `@updateURL` points here, so each former repository needs one last release that points here, published after this repository serves that same version. `@name` and `@namespace` stay unchanged, so managers keep treating each script as the same one.
- Raw links only work for anonymous managers while the repository is public.
- Licenses differ per folder (MIT, GPL-3.0, none). Video Quality Fixer's author states no license. Its patched copy was kept here briefly while the repository was private, then replaced by the owner's own X Video Quality. It remains in the history, which must be rewritten to drop `video-quality-fixer/` before the repository is made public, unless that author grants a license.
- A push to `main` can ship several scripts at once; each still needs its own `@version` bump to reach installed copies.
