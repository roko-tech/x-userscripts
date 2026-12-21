# Twitter Direct (patched)

[![Install userscript](https://img.shields.io/badge/Install-userscript-2f81f7?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/twitter-direct/twitter-direct.user.js)

[Twitter Direct](https://greasyfork.org/scripts/404632-twitter-direct) by chocolateboy replaces X's `t.co` tracking links with the real URLs. This folder holds a patched copy, 3.2.1.1, that works on X's redesigned site.

## Why a patched copy

X's redesign (December 2026) loads its data with `fetch`. Upstream 3.2.1 only watches `XMLHttpRequest`, so every link stayed `t.co`. The patch adds a `fetch` hook that runs the same link replacement on X's JSON responses, then hands X a copy of the response with the links replaced. Everything else is upstream's code. The changes are marked `Local patch` in [twitter-direct.user.js](twitter-direct.user.js).

The replacement code already understands X's new data: links in `url_entities` and card links in the `card_url` binding value.

## Install and updates

1. Open the [raw script](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/twitter-direct/twitter-direct.user.js) and click **Install**. With upstream already installed, this replaces it.
2. Reload x.com.

`@updateURL` still points at Greasy Fork. When upstream releases 3.2.2 or later, the manager replaces this copy with it, so the upstream fix takes over without any action here.

## Checks

- [twitter-direct.test.cjs](twitter-direct.test.cjs) runs the script against `fetch` responses shaped like X's new API: links and card links are replaced. Other responses pass through untouched and still readable, errors reach the caller, and arguments are forwarded. Upstream 3.2.1 fails the first of these tests.
- Checked by hand on the redesigned site (2026-12-21): replacing `url_entities` URLs in X's responses made X render 10 of 11 text links direct, and X builds card links from `card_url`. The patched script has not yet run from a userscript manager there.

## License

GPL-3.0, copyright chocolateboy. Upstream declares `@license GPL` and ships the GPL version 3 text, copied in [LICENSE](LICENSE).
