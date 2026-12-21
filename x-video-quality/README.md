# X Video Quality

[![Install userscript](https://img.shields.io/badge/Install-userscript-2f81f7?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-video-quality/x-video-quality.user.js)

X's video player starts most videos at a low quality and switches as it likes. X Video Quality makes every video play at one quality you choose:

| Choice | Plays |
| --- | --- |
| **Best available** (default) | The largest version X offers |
| **1080p or lower** | The largest version whose shorter side is at most 1080 pixels |
| **720p or lower** | The same, at most 720 |
| **Lowest** | The smallest version |
| **Auto** | Whatever X's player picks, as without the script |

The shorter side counts, so a portrait video is capped the same way as a landscape one. If no version fits the cap, the smallest one plays.

Pick the choice from the userscript manager's menu: click the Violentmonkey icon in the toolbar, and the choices are listed under X Video Quality, the current one ticked. The choice is kept in the manager and applies to the next video that loads.

## How it works

X streams video over HLS. For each video the player first downloads a master playlist that lists the same video at several sizes. The script reads that playlist as it arrives and removes every size but the chosen one, so the player has nothing to switch to. It changes nothing else: no requests, no changes to X's page, no data leaves the browser.

## Install

1. Install [Violentmonkey](https://violentmonkey.github.io/).
2. Click the **Install** button above, approve, and reload x.com.

If you have Video Quality Fixer for Twitter installed, remove it: both would rewrite the same playlist.

Updates come from this repository's `main` branch.

## Limits

- A video already playing keeps its quality when you change the choice; the next one, or a reload, uses the new choice.
- A higher choice needs a faster connection. With **Best available** the player can't drop to a smaller version when the connection slows, so a video may pause to buffer.
- Not yet checked as installed in a userscript manager. The live check below ran the code in an open page with the manager's functions stood in for, so the menu, the stored choice and Violentmonkey's page injection are untested there. Tampermonkey wasn't tried either.
- Relies on X loading the playlist with `XMLHttpRequest`, as it did on 2026-12-21. If X moves to `fetch`, videos play as X picks.

## Checks

- [x-video-quality.test.cjs](x-video-quality.test.cjs) runs the script against master playlists shaped like X's: each choice, landscape and portrait, the order X lists sizes in, and what is left alone.
- Checked live on 2026-12-21 in Brave on X's redesigned site, with the script's code run in an open x.com page rather than installed: with **Lowest** chosen, a video offered at up to 1920x1080 streamed at 480x270. That held even with Video Quality Fixer for Twitter installed and set to Best. With **720p or lower**, the playlist of a video offered at up to 1920x1080 was cut to its 1280x720 version.

## Development

No build step. From the repository root, `npm test` runs every script's tests, and `node --test x-video-quality/x-video-quality.test.cjs` runs only this one.

## License

No license has been selected, so normal copyright restrictions apply.
