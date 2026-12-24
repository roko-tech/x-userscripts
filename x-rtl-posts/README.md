# X RTL Posts

[![Install userscript](https://img.shields.io/badge/Install-userscript-2f81f7?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-rtl-posts/x-rtl-posts.user.js)

X sets a post's direction from its first letter, so an Arabic or Hebrew post that starts with an English word or a mention is shown left to right. X RTL Posts corrects those posts.

## What it does

- **Arabic or Hebrew post that starts in English:** shown right to left.
- **Post that starts with an English line and has Arabic or Hebrew lines below:** each line gets its own direction.
- **Everything else:** left as X shows it, including English posts with a few Arabic words.

It adds one stylesheet and marks the posts that need it. It doesn't change or move any text, makes no requests and stores nothing. It works alongside X Quran Font.

## Install

1. Install [Violentmonkey](https://violentmonkey.github.io/) or [Tampermonkey](https://www.tampermonkey.net/).
2. Click the **Install** button above, approve, and reload x.com.

Updates come from this repository's `main` branch.

## Limits

- A post that starts in Arabic or Hebrew stays fully right to left, including any English lines in it.
- A line counts as Arabic or Hebrew when at least half of its words are. Links, mentions and hashtags aren't counted.
- In a post that mixes English lines with Arabic lines that start in English, no setting suits every line. The script picks the one that gets more lines right.
- Only post text is corrected, not names, bios or messages.
- The script relies on X's post markup. If X changes it, posts go back to how X shows them.

## Checks

- [x-rtl-posts.test.cjs](x-rtl-posts.test.cjs) checks which posts are corrected, on markup shaped like X's.
- Checked live on 2026-12-24 in a Chromium browser, logged out, with the script's code run in an open x.com page and sample text put into real posts. Both corrections put Arabic text at the right edge with its full stop at the left end, and the page's own Arabic posts were left alone. X does show an Arabic post that starts with a mention left to right, as the script expects.
- Not yet checked: installed in a userscript manager, logged in, and a post that was mixed when published.

## Development

No build step. From the repository root, `npm test` runs every script's tests, and `node --test x-rtl-posts/x-rtl-posts.test.cjs` runs only this one.

## License

No license has been selected, so normal copyright restrictions apply.
