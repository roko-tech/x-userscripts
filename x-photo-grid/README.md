# X Photo Grid

X Photo Grid is a minimal userscript that restores X/Twitter posts with two,
three, or four photos to the classic native grid instead of the horizontal
carousel.

It keeps one X feature flag disabled at bootstrap and when X refreshes its
settings. It does not rebuild tweets, make network requests, store data, or
request userscript permissions.

## Install

1. Install [Violentmonkey](https://violentmonkey.github.io/) or
   [Tampermonkey](https://www.tampermonkey.net/) in a desktop browser.
2. Open [x-photo-grid.user.js](x-photo-grid.user.js) in the userscript manager
   and confirm installation.
3. Fully reload X. The script must run before X initializes, so an already-open
   tab needs a reload.

Open a post containing two to four photos. The photos should use X's native
split/grid layout, and each photo should still open in X's viewer.

## Compatibility and limits

- Intended for desktop Chromium and Firefox userscript managers.
- Applies to `x.com` and `twitter.com` top-level pages.
- Leaves single-photo posts and the profile Media tab unchanged.
- Depends on X continuing to ship its legacy photo grid behind
  `rweb_media_carousel_enabled` and refresh feature switches through its current
  settings endpoint. If X removes those paths, the script fails harmlessly and
  X's current layout remains.
- Does not affect the native X mobile apps.

## Development

No package installation or build step is required. Node.js 22 or newer and
Python 3.12 or newer are used only for validation.

```powershell
node --check x-photo-grid.user.js
node --test tests/userscript.test.mjs
python scripts/verify.py
python -m unittest discover -s tests -v
git diff --check
```

The distributable artifact is the reviewed `x-photo-grid.user.js` file itself.

## Privacy

The script runs locally, stores nothing, and sends no requests. See the
[threat model](docs/security/threat-model.md) and [security policy](SECURITY.md)
for details.

## License

No license has been selected. The repository remains private and normal
copyright restrictions apply.
