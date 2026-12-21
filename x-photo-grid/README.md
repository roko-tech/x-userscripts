# X Photo Grid

[![Install userscript](https://img.shields.io/badge/Install-userscript-2f81f7?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-photo-grid/x-photo-grid.user.js)

X Photo Grid shows X posts with two, three or four photos as the classic photo grid, instead of X's sideways carousel:

- 2 photos side by side;
- 3 photos as one tall photo on the left and two stacked on the right;
- 4 photos as a 2×2 grid.

The grid has the classic 16:9 shape, and each photo still opens in X's photo viewer. It works in the timeline, on a post's own page and in quoted posts.

The script adds one stylesheet to x.com and nothing else: no JavaScript runs on X's page after that, and it makes no requests and stores nothing.

## Install

1. Install [Violentmonkey](https://violentmonkey.github.io/) or [Tampermonkey](https://www.tampermonkey.net/).
2. Click the **Install** button above, approve, and reload x.com.

Updates come from this repository's `main` branch.

## Limits

- Posts with 5 or more photos keep X's carousel, since the classic grid had no layout for them.
- Posts that mix photos with a video or GIF keep the carousel too.
- Single photos are left as X shows them.
- The script relies on the shape of X's carousel markup (see [overview](docs/architecture/overview.md)). If X changes it, the grid stops applying and X's carousel comes back; nothing breaks.
- The X mobile apps can't run userscripts.

## Checks

[tests/userscript.test.mjs](tests/userscript.test.mjs) runs the script against markup shaped like X's carousel and checks which carousels become a grid and what each rule styles. The live checks, and what was only checked with test markup, are listed in [docs/testing.md](docs/testing.md).

## Development

No build step. From the repository root:

```powershell
npm ci
npm test
python scripts/verify.py
python -m unittest discover -s tests -v
git diff --check
```

`node --test x-photo-grid/tests/userscript.test.mjs` runs only this script's tests.

## License

No license has been selected, so normal copyright restrictions apply.
