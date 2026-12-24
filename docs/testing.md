# Testing

- Owner: @rokogan
- Last reviewed: 2026-12-21

## Automated

```shell
npm ci
npm test
python scripts/verify.py
python -m unittest discover -s tests -v
git diff --check
```

CI runs all of them except `git diff --check` on Ubuntu and Windows. `npm test` runs:

| File | What it proves |
| --- | --- |
| [tests/userscripts.test.mjs](../tests/userscripts.test.mjs) | Every `.user.js` parses and has `@name`, `@namespace` and `@version`. For the owner's scripts, update links equal the file's raw path on `main`, and the folder's changelog mentions the current version |
| [x-hide-quote-posts/x-hide-quote-posts.test.cjs](../x-hide-quote-posts/x-hide-quote-posts.test.cjs) | Quote detection, seen posts and J/K handling against trimmed copies of X's markup in `fixtures/` |
| [x-quran-font/tests/x-quran-font.test.cjs](../x-quran-font/tests/x-quran-font.test.cjs) | Which posts are marked, font loading from bytes, one scan per frame ([details](../x-quran-font/docs/testing.md)) |
| [x-photo-grid/tests/userscript.test.mjs](../x-photo-grid/tests/userscript.test.mjs) | Which carousels become a grid and what each rule styles, on markup shaped like X's ([details](../x-photo-grid/docs/testing.md)) |
| [twitter-direct/twitter-direct.test.cjs](../twitter-direct/twitter-direct.test.cjs) | `t.co` replacement in `fetch` responses shaped like X's new API, and that other responses pass through |
| [twitter-media-downloader/twitter-media-downloader.test.cjs](../twitter-media-downloader/twitter-media-downloader.test.cjs) | Button placement on markup trimmed from X's redesigned site |
| [x-video-quality/x-video-quality.test.cjs](../x-video-quality/x-video-quality.test.cjs) | Which variant of an HLS master playlist each choice keeps, and the menu |
| [x-rtl-posts/x-rtl-posts.test.cjs](../x-rtl-posts/x-rtl-posts.test.cjs) | Which posts get a new direction, and that `dir` and X's own elements stay as they were |

The Python validator checks required files, links, text hygiene, action pins, ADR names and the ruleset.

## Live checks

The tests run scripts in a Node VM, so they cannot prove X's real markup, its CSP or the userscript manager. Before releasing a script, check it on x.com while logged in, as its folder describes, and record the result there:

- X Quran Font: [x-quran-font/docs/testing.md](../x-quran-font/docs/testing.md) keeps a results table.
- X Photo Grid: [x-photo-grid/docs/testing.md](../x-photo-grid/docs/testing.md).
- X: Hide Quote Posts, Twitter Direct, Twitter Media Downloader, X Video Quality and X RTL Posts: the folder's README and changelog note what was checked.

## Not yet checked

- The versions published by this repository running from a userscript manager after installing from it, and the update from each former repository to this one.
- Tampermonkey, and browsers other than Brave.
