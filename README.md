# X userscripts

Userscripts for X (Twitter), in one place. Each script lives in its own folder with its tests and docs. Installed copies of the scripts made here update themselves from this repository's `main` branch.

## Scripts

| Script | What it does | Version | Install |
| --- | --- | --- | --- |
| [X: Hide Quote Posts](x-hide-quote-posts/README.md) | Collapses posts in **For You** that quote someone else, and can hide posts you already scrolled past | 1.10.1 | [![Install userscript](https://img.shields.io/badge/Install-userscript-2f81f7?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-hide-quote-posts/x-hide-quote-posts.user.js) |
| [X Quran Font](x-quran-font/README.md) | Shows posts with Quran verses in a larger Naskh font, so the diacritics are readable | 1.0.4 | [![Install userscript](https://img.shields.io/badge/Install-userscript-2f81f7?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-quran-font/x-quran-font.user.js) |
| [X Photo Grid](x-photo-grid/README.md) | Shows posts with 2 to 4 photos as the classic grid instead of a sideways carousel | 0.2.0 | [![Install userscript](https://img.shields.io/badge/Install-userscript-2f81f7?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-photo-grid/x-photo-grid.user.js) |
| [Twitter Direct](twitter-direct/README.md) (patched) | Replaces `t.co` links with the real URLs. Patched copy of chocolateboy's script | 3.2.1.1 | [![Install userscript](https://img.shields.io/badge/Install-userscript-2f81f7?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/twitter-direct/twitter-direct.user.js) |
| [Twitter Media Downloader](twitter-media-downloader/README.md) (patched) | Adds download buttons to photo and video posts. Patched copy of AMANE's script | 1.27.1 | [![Install userscript](https://img.shields.io/badge/Install-userscript-2f81f7?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/twitter-media-downloader/twitter-media-downloader.user.js) |
| [X Video Quality](x-video-quality/README.md) | Plays every video at the best quality, or up to 1080p or 720p, picked from the Violentmonkey menu | 1.0.0 | [![Install userscript](https://img.shields.io/badge/Install-userscript-2f81f7?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-video-quality/x-video-quality.user.js) |

To install one, add [Violentmonkey](https://violentmonkey.github.io/) or [Tampermonkey](https://www.tampermonkey.net/) to your browser, click the script's **Install** button, approve, and reload x.com. More in the [user guide](docs/user/README.md).

> The **Install** buttons work only once this repository is public. While it is private, GitHub answers raw file links with 404. Until then, install a script by hand: in Violentmonkey, click **+** then **New**, replace the template with the file's contents, and save.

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

Each folder carries its own license: MIT for X: Hide Quote Posts, X Quran Font and Twitter Media Downloader, and GPL-3.0 for Twitter Direct. X Photo Grid and X Video Quality have no license selected, so normal copyright applies. So do files outside these folders.

An earlier patched copy of yuhaofe's Video Quality Fixer, whose author states no license, was removed on 2026-12-21 but is still in this repository's history (`video-quality-fixer/`). Unless that author grants a license, the history must be rewritten to drop it before this repository is made public.
