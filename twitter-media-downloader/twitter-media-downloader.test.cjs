'use strict';

// Runs the patched Twitter Media Downloader in a VM against markup trimmed from X's redesigned site
// (December 2026), with made-up handles and IDs.

const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { parseHTML } = require('linkedom');

const SOURCE = readFileSync(path.join(__dirname, 'twitter-media-downloader.user.js'), 'utf8');

const bar = `<div role="group" id="_r_9_-counts" aria-label="N replies">
  <div><button type="button" aria-label="3 Replies. Reply"><span><svg></svg><span><span>3</span></span></span></button></div>
  <div><button type="button" data-slot="xds-menu-trigger" aria-label="Repost"><span><svg></svg><span><span>1</span></span></span></button></div>
  <div><button type="button" aria-label="Like"><span><svg></svg><span><span>9</span></span></span></button></div>
  <div><button type="button" aria-label="Explain this post"><span><svg></svg></span></button><div><span><button type="button" aria-label="Bookmark"><span><svg></svg></span></button></span></div><button type="button" data-slot="xds-menu-trigger" aria-label="Share"><span><svg></svg></span></button></div>
</div>`;
const post = (id, attachments) => `<li data-index="0"><div role="article" tabindex="0" data-href="/alice/status/${id}"><a aria-hidden="true" href="/alice/status/${id}"></a>
  <article role="none"><div id="_r_1_-author"></div><a id="_r_1_-time" href="/alice/status/${id}"></a>
  <div dir="auto" lang="en"><span id="_r_1_-text">text</span></div>
  <div id="_r_1_-attachments">${attachments}</div>${bar.replace('_r_9_', `_r_${id}_`)}</article></div></li>`;
const photos = (id, count) => Array.from({ length: count }, (_, i) =>
    `<div><a href="/alice/status/${id}/photo/${i + 1}"><img src="https://pbs.twimg.com/media/x${i}.jpg"></a></div>`).join('');
const quoteWithVideo = `<div data-slot="embedded-tweet-frame" role="link" data-href="/bob/status/2000"><article><a href="/bob/status/2000"></a>
  <div role="group" aria-label="Video"><div><div><video></video></div></div></div></article></div>`;
// X's newest quote card has no embedded-tweet-frame slot: it is a role=link block with the quoted author's avatar.
const newQuoteCard = (inner) => `<div role="link" class="quote-card"><div data-testid="Tweet-User-Avatar"><div data-testid="UserAvatar-Container-bob"></div></div><div data-testid="testCondensedMedia">${inner}</div></div>`;
const quoteWithNewPhotos = newQuoteCard('<a href="/bob/status/2000/photo/1"><img src="https://pbs.twimg.com/media/q1.jpg"></a><a href="/bob/status/2000/photo/2"><img src="https://pbs.twimg.com/media/q2.jpg"></a>');
const quoteWithNewVideo = newQuoteCard('<video></video>');
// The post opened on its own page: a plain article, and an action bar without an id.
const focal = `<li data-index="0"><div tabindex="-1" data-navigation-stop><article><a href="/carol/status/3000"></a>
  <div dir="auto" lang="ar">text</div><div><a href="/carol/status/3000/photo/1"><img src="https://pbs.twimg.com/media/y.jpg"></a></div>
  ${bar.replace(' id="_r_9_-counts"', '')}</article></div></li>`;
// A post's own page in the newest layout can list a quoted photo link before the header time link.
const focalWithQuote = `<li data-index="0"><div tabindex="-1" data-navigation-stop><article>
  <div role="link" class="quote-card"><div data-testid="Tweet-User-Avatar"><div data-testid="UserAvatar-Container-bob"></div></div>
    <div data-testid="testCondensedMedia"><a href="/bob/status/2000/photo/1"><img src="https://pbs.twimg.com/media/q1.jpg"></a><a href="/bob/status/2000/photo/2"><img src="https://pbs.twimg.com/media/q2.jpg"></a></div></div>
  <a href="/carol/status/3000"><time></time></a>
  <div data-testid="tweetPhoto"><a href="/carol/status/3000/photo/1"><img src="https://pbs.twimg.com/media/y1.jpg"></a><a href="/carol/status/3000/photo/2"><img src="https://pbs.twimg.com/media/y2.jpg"></a></div>
  ${bar.replace(' id="_r_9_-counts"', '')}</article></div></li>`;
const grid = `<li data-index="0"><div role="list">
  <div role="listitem"><div role="link"><a href="/dave/status/4000"></a><a href="/dave/status/4000/photo/1"><img src="https://pbs.twimg.com/media/z.jpg"></a></div></div>
  <div role="listitem"><div role="link"><a href="/dave/status/4001/video/1"><img src="https://pbs.twimg.com/amplify_video_thumb/1/img/v.jpg"></a></div></div>
</div></li>`;
const sidebarList = '<div role="list"><div role="listitem"><a href="/eve">Eve</a></div></div>';

async function load() {
    const { window, document } = parseHTML('<!DOCTYPE html><html lang="en"><head></head><body><main><section><ul id="feed"></ul></section></main></body></html>');
    const values = {};
    const context = vm.createContext({
        window, document, navigator: { language: 'en' }, location: { hostname: 'x.com' },
        localStorage: { getItem: () => null, removeItem() {} },
        MutationObserver: class { observe() {} },
        GM_registerMenuCommand() {},
        GM_getValue: (key, fallback) => (key in values ? values[key] : fallback),
        GM_setValue: (key, value) => { values[key] = value; },
        GM_download() {},
        console, JSON, Array, Object, String, Promise, setTimeout,
    });
    vm.runInContext(SOURCE, context);
    await new Promise((resolve) => setTimeout(resolve, 10)); // init reads its storage asynchronously
    const TMD = vm.runInContext('TMD', context);
    // Adds rows to the feed the way X does, then reports each added node, as the script's observer would.
    const add = (html) => {
        const holder = document.createElement('ul');
        holder.innerHTML = html;
        const nodes = Array.from(holder.children);
        nodes.forEach((node) => document.getElementById('feed').appendChild(node));
        nodes.forEach((node) => TMD.detect(node));
    };
    return { document, TMD, add };
}

const statusId = (href) => href.split('/status/')[1].split('/')[0];
const postIds = (buttons) => Array.from(buttons, (button) =>
    statusId(button.closest('[data-href], article').querySelector('a[href*="/status/"]').getAttribute('href')));
const postButtons = (document) => document.querySelectorAll('.tmd-down:not(.tmd-img):not(.tmd-media)');

test('adds one clean button after Reply on each media post, none on text posts', async () => {
    const { document, add } = await load();
    add(post('1001', photos('1001', 1)) + post('1002', '') + post('1003', photos('1003', 3)));
    const buttons = postButtons(document);
    assert.deepEqual(postIds(buttons), ['1001', '1003']);
    for (const button of buttons) {
        assert.equal(button.querySelectorAll('button').length, 1);
        assert.equal(button.querySelector('button').getAttribute('aria-label'), 'Download');
        assert.equal(button.textContent.trim(), '');
        assert.equal(button.previousElementSibling.querySelector('button').getAttribute('aria-label'), '3 Replies. Reply');
    }
});

test('adds per-photo buttons only on posts with several photos', async () => {
    const { document, add } = await load();
    add(post('1001', photos('1001', 1)) + post('1003', photos('1003', 3)));
    assert.equal(document.querySelectorAll('.tmd-img').length, 3);
});

test('a quoted video gets no button and does not stop later posts in the same batch', async () => {
    const { document, add } = await load();
    add(post('1004', quoteWithVideo) + post('1005', photos('1005', 1)));
    assert.equal(document.querySelectorAll('[data-slot="embedded-tweet-frame"] .tmd-down').length, 0);
    assert.deepEqual(postIds(postButtons(document)), ['1005']);
});

test('photos and video inside a newest-layout quote card get no button and do not count as the post\'s media', async () => {
    const { document, add } = await load();
    add(
        post('1010', quoteWithNewPhotos)
        + post('1012', quoteWithNewVideo)
        + post('1011', photos('1011', 1))
        + post('1013', photos('1013', 1) + quoteWithNewPhotos)
        + post('1014', photos('1014', 3) + quoteWithNewPhotos),
    );

    assert.deepEqual(postIds(postButtons(document)), ['1011', '1013', '1014']);
    assert.equal(document.querySelectorAll('.tmd-down').length, 6);
    assert.equal(document.querySelectorAll('.tmd-img').length, 3);
    assert.equal(document.querySelectorAll('[role="link"] .tmd-down').length, 0);
});

test('the post opened on its own page gets one clean button', async () => {
    const { document, add } = await load();
    add(focal);
    const buttons = document.querySelectorAll('article:not([role]) .tmd-down');
    assert.equal(buttons.length, 1);
    assert.equal(buttons[0].querySelectorAll('button').length, 1);
});

test('on a post page, uses the header time link when a quoted photo link comes first', async () => {
    const { document, TMD, add } = await load();
    const captured = [];
    TMD.click = (button, statusId, isExist, index) => captured.push({ statusId, index });
    add(focalWithQuote);

    const action = document.querySelector('.tmd-down:not(.tmd-img)');
    const perPhoto = document.querySelectorAll('.tmd-img');
    assert.equal(action.querySelector('button').getAttribute('aria-label'), 'Download');
    assert.equal(perPhoto.length, 2);
    action.onclick();
    perPhoto[1].onclick({ preventDefault() {} });
    assert.deepEqual(captured, [
        { statusId: '3000', index: undefined },
        { statusId: '3000', index: '2' },
    ]);
});

test('profile media grid tiles get buttons; other lists are left alone', async () => {
    const { document, TMD, add } = await load();
    add(grid);
    document.body.insertAdjacentHTML('beforeend', sidebarList);
    TMD.detect(document.body.lastElementChild);
    const tiles = document.querySelectorAll('.tmd-media');
    assert.deepEqual(Array.from(tiles, (tile) =>
        statusId(tile.parentElement.querySelector('a[href*="/photo/"], a[href*="/video/"]').getAttribute('href'))), ['4000', '4001']);
});
