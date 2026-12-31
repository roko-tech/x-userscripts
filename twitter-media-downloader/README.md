# Twitter Media Downloader (patched)

[![Install userscript](https://img.shields.io/badge/Install-userscript-2f81f7?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/twitter-media-downloader/twitter-media-downloader.user.js)

[Twitter Media Downloader](https://greasyfork.org/scripts/423001-twitter-media-downloader) by AMANE adds a download button to posts with photos or videos. This folder holds a patched copy, 1.27.1.1, that works on X's redesigned site.

## Why a patched copy

After X's redesign (December 2026), upstream 1.27 found only some media posts. On those it added a copy of X's whole Explain / Bookmark / Share group instead of one button. It missed video posts, and its per-photo code could throw. The patch, marked `Local patch` in [twitter-media-downloader.user.js](twitter-media-downloader.user.js), changes only how buttons are placed:

- finds every post in a batch of new timeline rows, including posts X adds inside list items;
- finds X's new action bar and places one clean download button after it, built from the Reply button without its count;
- counts X's new video player as media, and leaves media inside a quoted post's card to that post (both the earlier `embedded-tweet-frame` slot and the newest `role="link"` quote card holding the quoted author's avatar);
- on a post's own page, takes the post ID from the header time link, since the newest layout can list a quoted media link before it;
- adds the per-photo buttons only for the post's own photos;
- puts buttons on the profile Media grid's new tiles, and positions them inside each tile.

The copy also keeps two earlier local changes that were already in the installed 1.27, also marked: `@match https://x.com/*` (upstream 1.27 matches only `twitter.com`), and sturdier reading of X's TweetDetail response, which the download path uses. The rest of the download code is upstream's, and X's API still answers in the format it expects.

## Install and updates

1. Open the [raw script](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/twitter-media-downloader/twitter-media-downloader.user.js) and click **Install**. With upstream already installed, this replaces it; your settings stay.
2. Reload x.com.

`@updateURL` still points at Greasy Fork, so with auto-update on, upstream's next release replaces this copy.

## Checks

- [twitter-media-downloader.test.cjs](twitter-media-downloader.test.cjs) runs the script against markup trimmed from the redesigned site. It covers one clean button per media post and none on text posts, per-photo buttons, a quoted video, the post opened on its own page, and the profile Media grid. Upstream 1.27 fails 5 of these 5 tests.
- Checked by hand on the redesigned site (2026-12-21), with the patched button code injected into the page: Home feed, a post's own page, an 8-photo post and a profile's Media grid. Each showed one button per post with the right post ID, and clicking it did not open the post or the photo viewer. No file was downloaded, and the patched script has not yet run from a userscript manager.
- The newest quote-card exclusion and header-time status lookup were added on 2026-12-31 after a live text post quoting a photo received a download button. On that live post the updated ownership rule finds 0 own media and the header-time rule returns the quoting post's ID; both are covered by the automated tests above. This was not re-checked through a fresh Violentmonkey install.

## License

MIT, by AMANE. Upstream declares `@license MIT` without a copyright line; the MIT text is in [LICENSE](LICENSE).
