# X userscripts

Userscripts for X (Twitter), in one place. Each script lives in its own folder with its tests and docs. Installed copies of the scripts made here update themselves from this repository's `main` branch.

## Scripts

| Script | What it does | Version | Status |
| --- | --- | --- | --- |
| [X: Hide Quote Posts](x-hide-quote-posts/README.md) | Collapses posts in **For You** that quote someone else, and can hide posts you already scrolled past | 1.10.1 | Works on X's redesigned site. [Install](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-hide-quote-posts/x-hide-quote-posts.user.js) |
| [X Quran Font](x-quran-font/README.md) | Shows posts with Quran verses in a larger Naskh font, so the diacritics are readable | 1.0.4 | Works on X's redesigned site. [Install](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-quran-font/x-quran-font.user.js) |
| [X Photo Grid](x-photo-grid/README.md) | Restored the classic grid for posts with 2 to 4 photos | 0.1.3 | Does nothing since X's December 2026 redesign |
| [Twitter Direct](twitter-direct/README.md) (patched) | Replaces `t.co` links with the real URLs | 3.2.1.1 | Patched copy of chocolateboy's script. [Install](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/twitter-direct/twitter-direct.user.js) |
| [Twitter Media Downloader](twitter-media-downloader/README.md) (patched) | Adds download buttons to photo and video posts | 1.27.1 | Patched copy of AMANE's script. [Install](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/twitter-media-downloader/twitter-media-downloader.user.js) |
| [Video Quality Fixer for X](video-quality-fixer/README.md) (patched) | Plays videos at the highest quality, or a chosen cap | 0.3.2 | Patched copy of yuhaofe's script. No license: kept only while this repository is private |

To install one, add [Violentmonkey](https://violentmonkey.github.io/) or [Tampermonkey](https://www.tampermonkey.net/) to your browser, click its **Install** link, approve, and reload x.com. More in the [user guide](docs/user/README.md).

## How updates work

- The scripts made here point `@updateURL` at their own file on `main`, so every push to `main` reaches every installed copy at the manager's next update check.
- The patched copies keep their upstream Greasy Fork update links. When upstream releases a new version, the manager replaces the patched copy with it.

## Development

Requires Node.js 22 or later and Python 3.12 or later. Run from the repository root:

```shell
npm ci
npm test
python scripts/verify.py
python -m unittest discover -s tests -v
git diff --check
```

`npm test` runs every script's tests, plus [tests/userscripts.test.mjs](tests/userscripts.test.mjs), which checks that each script parses and that update links match the file's path. How to change and release a script: [runbook](docs/operations/runbook.md). Repository docs: [docs/README.md](docs/README.md).

## Licenses

Each folder carries its own license: MIT for X: Hide Quote Posts, X Quran Font and Twitter Media Downloader, and GPL-3.0 for Twitter Direct. X Photo Grid has no license selected, so normal copyright applies. So do files outside these folders.

Video Quality Fixer's author states no license. Unless the author grants one, its folder must be removed from the repository's history (deleting the folder in a new commit is not enough) before this repository is made public.
