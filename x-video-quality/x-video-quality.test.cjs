const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const SOURCE = readFileSync(path.join(__dirname, "x-video-quality.user.js"), "utf8");
const MASTER_URL = "https://video.twimg.com/amplify_video/1/pl/abc.m3u8?v=1";

// A master playlist shaped like the ones X served on 2026-12-21: a header, audio
// tracks, then one #EXT-X-STREAM-INF line per variant followed by its URI.
function master(sizes) {
  return [
    "#EXTM3U",
    "#EXT-X-VERSION:6",
    "#EXT-X-INDEPENDENT-SEGMENTS",
    '#EXT-X-MEDIA:NAME="Audio",TYPE=AUDIO,GROUP-ID="audio-128000",AUTOSELECT=YES,URI="/amplify_video/1/pl/mp4a/128000/a.m3u8"',
    "",
    ...sizes.flatMap(([width, height]) => [
      `#EXT-X-STREAM-INF:AVERAGE-BANDWIDTH=${width * height * 0.9},BANDWIDTH=${width * height},RESOLUTION=${width}x${height},CODECS="mp4a.40.2,avc1.4d401e",AUDIO="audio-128000"`,
      `/amplify_video/1/pl/avc1/${width}x${height}/v.m3u8`,
    ]),
    "",
  ].join("\n");
}

const variantsOf = (playlist) => playlist.split("\n").filter((line) => line.startsWith("#EXT-X-STREAM-INF:"));
const keptSize = (playlist) => {
  const variants = variantsOf(playlist);
  assert.equal(variants.length, 1, playlist);
  return /RESOLUTION=(\d+x\d+)/.exec(variants[0])[1];
};

// Runs the script against a stand-in for the browser's XMLHttpRequest, whose
// prototype has the same kind of getters as the real one.
function load(quality) {
  class FakeXHR {
    constructor(url, body, responseType = "text") {
      Object.assign(this, { url, body, type: responseType });
    }
  }
  Object.defineProperties(FakeXHR.prototype, {
    responseURL: { configurable: true, enumerable: true, get() { return this.url; } },
    responseType: { configurable: true, enumerable: true, get() { return this.type; } },
    responseText: { configurable: true, enumerable: true, get() { return this.body; } },
    response: { configurable: true, enumerable: true, get() { return this.body; } },
  });
  const values = quality ? { quality } : {};
  const menu = new Map();
  let nextId = 0;
  const page = { XMLHttpRequest: FakeXHR };
  vm.runInNewContext(SOURCE, {
    window: page,
    unsafeWindow: page,
    GM_getValue: (key, fallback) => (key in values ? values[key] : fallback),
    GM_setValue: (key, value) => { values[key] = value; },
    GM_registerMenuCommand: (caption, onClick) => { nextId += 1; menu.set(nextId, { caption, onClick }); return nextId; },
    GM_unregisterMenuCommand: (id) => { menu.delete(id); },
  });
  const read = (url, body, responseType) => new FakeXHR(url, body, responseType).responseText;
  return { FakeXHR, values, menu: () => [...menu.values()], read };
}

const LANDSCAPE = [[480, 270], [640, 360], [1280, 720], [1920, 1080]];
const PORTRAIT = [[320, 568], [480, 852], [720, 1280], [1080, 1920]];

test("Best keeps only the largest variant, and every other line as it is", () => {
  const { read } = load();
  const result = read(MASTER_URL, master(LANDSCAPE));

  assert.equal(result, master([[1920, 1080]]));
});

test("the order X lists the variants in does not matter", () => {
  const { read } = load();
  assert.equal(keptSize(read(MASTER_URL, master([...LANDSCAPE].reverse()))), "1920x1080");
  assert.equal(keptSize(read(MASTER_URL, master([[1280, 720], [1920, 1080], [480, 270]]))), "1920x1080");
});

test("Best picks the largest even when it is small, such as 720p", () => {
  // A band-based pick (only above 1080p counts as best) would keep nothing here.
  const { read } = load("Best");
  assert.equal(keptSize(read(MASTER_URL, master([[464, 270], [720, 418], [1280, 720]]))), "1280x720");
});

test("a cap limits the shorter side, for landscape and portrait videos", () => {
  const p720 = load("720p");
  assert.equal(keptSize(p720.read(MASTER_URL, master(LANDSCAPE))), "1280x720");
  assert.equal(keptSize(p720.read(MASTER_URL, master(PORTRAIT))), "720x1280");

  const p1080 = load("1080p");
  assert.equal(keptSize(p1080.read(MASTER_URL, master(LANDSCAPE))), "1920x1080");
  assert.equal(keptSize(p1080.read(MASTER_URL, master([[1080, 1080], [2048, 1152]]))), "1080x1080");
});

test("Lowest keeps the smallest variant", () => {
  const { read } = load("Lowest");
  assert.equal(keptSize(read(MASTER_URL, master(LANDSCAPE))), "480x270");
});

test("a cap below every variant keeps the smallest one", () => {
  const { read } = load("720p");
  assert.equal(keptSize(read(MASTER_URL, master([[2560, 1440], [1920, 1080]]))), "1920x1080");
});

test("response and responseText return the same playlist", () => {
  const { FakeXHR } = load("720p");
  const request = new FakeXHR(MASTER_URL, master(LANDSCAPE));
  assert.equal(request.response, request.responseText);
  assert.equal(keptSize(request.response), "1280x720");
});

test("Auto, and anything that is not a master playlist, are left alone", () => {
  const playlist = master(LANDSCAPE);
  assert.equal(load("Auto").read(MASTER_URL, playlist), playlist);

  const { read } = load();
  const media = "#EXTM3U\n#EXT-X-TARGETDURATION:3\n#EXTINF:3.000,\n/segment0.m4s\n#EXT-X-ENDLIST\n";
  assert.equal(read("https://video.twimg.com/amplify_video/1/pl/avc1/1280x720/v.m3u8", media), media);
  assert.equal(read("https://x.com/i/api/graphql/abc/TweetDetail", playlist), playlist);
  const single = master([[1280, 720]]);
  assert.equal(read(MASTER_URL, single), single);
  const buffer = new ArrayBuffer(8);
  assert.equal(read(MASTER_URL, buffer, "arraybuffer"), buffer);
});

test("the menu marks the current choice, and a pick applies to the next video", () => {
  const { menu, values, read } = load();
  const captions = () => menu().map(({ caption }) => caption);

  assert.deepEqual(captions().map((caption) => caption.startsWith("\u2713")), [true, false, false, false, false]);
  assert.match(captions()[0], /Best/);

  menu().find(({ caption }) => caption.includes("720p")).onClick();
  assert.equal(values.quality, "720p");
  assert.equal(menu().length, 5);
  assert.match(captions().find((caption) => caption.startsWith("\u2713")), /720p/);
  assert.equal(keptSize(read(MASTER_URL, master(LANDSCAPE))), "1280x720");
});
