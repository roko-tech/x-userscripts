// Checks that hold for every userscript in this repository: it parses, it has a metadata block,
// and for our own scripts the update links point at the file's own path on main.

import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const ROOT = new URL("../", import.meta.url);
const RAW = "https://raw.githubusercontent.com/roko-tech/x-userscripts/main";

const scripts = readdirSync(ROOT, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith(".") && entry.name !== "node_modules")
  .flatMap((dir) =>
    readdirSync(new URL(`${dir.name}/`, ROOT))
      .filter((name) => name.endsWith(".user.js"))
      .map((name) => `${dir.name}/${name}`),
  );

function metadata(source) {
  const block = source.match(/^\/\/ ==UserScript==\n([\s\S]*?)\n\/\/ ==\/UserScript==/m);
  assert.ok(block, "metadata block");
  const values = {};
  for (const line of block[1].split("\n")) {
    const match = line.match(/^\/\/ @(\S+)\s+(.*)$/);
    if (match) (values[match[1]] ??= []).push(match[2].trim());
  }
  return values;
}

test("finds every userscript", () => {
  assert.deepEqual(scripts.sort(), [
    "twitter-direct/twitter-direct.user.js",
    "twitter-media-downloader/twitter-media-downloader.user.js",
    "x-hide-quote-posts/x-hide-quote-posts.user.js",
    "x-photo-grid/x-photo-grid.user.js",
    "x-quran-font/x-quran-font.user.js",
    "x-rtl-posts/x-rtl-posts.user.js",
    "x-video-quality/x-video-quality.user.js",
  ]);
});

for (const path of scripts) {
  test(`${path} parses and has name, namespace and version`, () => {
    const source = readFileSync(new URL(path, ROOT), "utf8");
    assert.doesNotThrow(() => new vm.Script(source, { filename: path }));
    const meta = metadata(source);
    for (const key of ["name", "namespace", "version"]) assert.equal(meta[key]?.length, 1, `@${key}`);
  });
}

for (const path of scripts.filter((p) => metadata(readFileSync(new URL(p, ROOT), "utf8")).namespace[0].startsWith("https://github.com/roko-tech"))) {
  test(`${path} updates from its own path and has a changelog entry`, () => {
    const meta = metadata(readFileSync(new URL(path, ROOT), "utf8"));
    for (const key of ["updateURL", "downloadURL"]) {
      if (meta[key]) assert.deepEqual(meta[key], [`${RAW}/${path}`], `@${key}`);
    }
    const changelog = readFileSync(new URL(`${path.split("/")[0]}/CHANGELOG.md`, ROOT), "utf8");
    assert.ok(changelog.includes(meta.version[0]), `CHANGELOG.md mentions ${meta.version[0]}`);
  });
}
