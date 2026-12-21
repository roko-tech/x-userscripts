'use strict';

// Runs the patched Twitter Direct in a VM against fetch responses shaped like X's redesigned API (December 2026).

const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const SOURCE = readFileSync(path.join(__dirname, 'twitter-direct.user.js'), 'utf8');
const API = 'https://api.x.com/graphql/abc/SearchByRawQuery?variables=%7B%7D';
const TCO_TEXT = 'https://t.co/AAAAAAAAAA';
const TCO_CARD = 'https://t.co/BBBBBBBBBB';

function load(fetchImpl) {
    const win = { XMLHttpRequest: function () {}, fetch: fetchImpl, Response, Headers, Object, console: { debug() {}, log() {}, warn() {}, error() {} } };
    win.XMLHttpRequest.prototype.send = function () {};
    win.GMCompat = { unsafeWindow: win, export: (x) => x };
    vm.runInContext(SOURCE, vm.createContext({ ...win, GMCompat: win.GMCompat, URL, JSON, Map, Set, Array, String, Number }));
    return win;
}

const withUrl = (response, url) => {
    Object.defineProperty(response, 'url', { value: url });
    return response;
};
const json = (body, url, status = 200, type = 'application/json; charset=utf-8') =>
    withUrl(new Response(JSON.stringify(body), { status, headers: { 'Content-Type': type } }), url);

// A search result in the new format: links in url_entities, the card's link in binding_values.
const body = { data: { search: { timeline: { instructions: [{ entries: [{ content: { itemContent: { tweet_results: { result: {
    rest_id: '1',
    details: { full_text: `see ${TCO_TEXT} and ${TCO_CARD}` },
    url_entities: [
        { __typename: 'UrlEntity', display_url: 'example.com/a', expanded_url: 'https://example.com/a', indices: [4, 27], url: TCO_TEXT },
        { __typename: 'UrlEntity', display_url: 'example.org/b', expanded_url: 'https://example.org/b', indices: [32, 55], url: TCO_CARD },
    ],
    card: { legacy: { name: 'summary', url: TCO_CARD, binding_values: [
        { key: 'card_url', value: { string_value: TCO_CARD, type: 'STRING' } },
        { key: 'title', value: { string_value: 'x', type: 'STRING' } },
    ] } },
} } } } }] }] } } } };

test('replaces t.co links in url_entities and the card_url binding value', async () => {
    const win = load(async () => json(body, API));
    const response = await win.fetch(API);
    const result = (await response.json()).data.search.timeline.instructions[0].entries[0].content.itemContent.tweet_results.result;
    assert.equal(result.url_entities[0].url, 'https://example.com/a');
    assert.equal(result.url_entities[1].url, 'https://example.org/b');
    assert.equal(result.card.legacy.binding_values[0].value.string_value, 'https://example.org/b');
    assert.equal(response.status, 200);
    assert.equal(response.url, API);
    assert.equal(response.headers.get('Content-Type'), 'application/json; charset=utf-8');
});

test('passes other responses through unchanged and still readable', async () => {
    for (const [label, make] of [
        ['no t.co', () => json({ data: { a: 1 } }, API)],
        ['not JSON', () => withUrl(new Response('x', { headers: { 'Content-Type': 'text/plain' } }), API)],
        ['other host', () => json(body, 'https://example.com/api')],
        ['status 404', () => json(body, API, 404)],
        ['empty url', () => json(body, '')],
        ['invalid JSON', () => withUrl(new Response('{not json', { headers: { 'Content-Type': 'application/json' } }), API)],
    ]) {
        const original = make();
        const win = load(async () => original);
        const response = await win.fetch(API);
        assert.equal(response, original, label);
        await response.text();
    }
});

test('network errors reach the caller', async () => {
    const win = load(async () => { throw new TypeError('network'); });
    await assert.rejects(win.fetch(API), /network/);
});

test('forwards fetch arguments', async () => {
    let seen;
    const win = load(async (...args) => {
        seen = args;
        return json({ data: {} }, API);
    });
    await win.fetch(API, { method: 'POST' });
    assert.deepEqual(seen, [API, { method: 'POST' }]);
});
