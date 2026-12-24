# Changelog

Repository-level changes are documented here, following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Each script has its own changelog in its folder.

## [Unreleased]

### Added

- Public since 2026-12-21. The history was first rewritten without `video-quality-fixer/` and pushed to a new repository under the same name; the earlier one is kept private as `x-userscripts-old`.

- Repository created on 2026-12-21 from project-starter. It holds X: Hide Quote Posts, X Quran Font and X Photo Grid, each with its history from its former repository, plus patched copies of Twitter Direct and Twitter Media Downloader.
- `npm test` runs every script's tests; CI runs them, the repository validator and its tests on Ubuntu and Windows.
- `tests/userscripts.test.mjs` checks every userscript's metadata, and that update links match each file's path.
- An **Install** button for every script in the README and on each script's page.
- X Photo Grid 0.2.0, rebuilt for X's redesigned site: one stylesheet shows 2 to 4 photo carousels as the classic grid.
- X Video Quality 1.0.0, the owner's own script for playing X videos at a chosen quality. It replaces a patched copy of yuhaofe's Video Quality Fixer that was here briefly. That copy has no license, so the history was rewritten to drop it before the repository was made public.
- X RTL Posts 1.0.0, which shows Arabic and Hebrew posts right to left even when they start with an English word or a mention.
