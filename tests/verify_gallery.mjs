import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { PIECES } from "../lib/pieces.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("catalog has 4 unique pieces and every referenced file exists", () => {
  assert.equal(PIECES.length, 4);
  const ids = new Set(PIECES.map((p) => p.id));
  assert.equal(ids.size, 4);

  for (const piece of PIECES) {
    const full = path.join(ROOT, piece.file);
    assert.ok(fs.existsSync(full), `Missing piece file: ${piece.file}`);
    const html = fs.readFileSync(full, "utf8");
    assert.match(html, /<!DOCTYPE html>/i);
    assert.match(html, /<canvas\b/i);
    assert.match(html, /\.\.\/index\.html|createHud/);
  }
});

test("gallery and pieces have zero external CDN script or stylesheet dependencies", () => {
  const files = ["index.html", ...PIECES.map((p) => p.file)];
  for (const rel of files) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
    assert.doesNotMatch(
      html,
      /<(script|link)[^>]+(src|href)=["']https?:\/\//i,
      `${rel} should not load external CDN scripts or stylesheets`
    );
  }
});

test("shared HUD module and index.html exist with required controls", () => {
  const hudSrc = fs.readFileSync(path.join(ROOT, "lib/hud.js"), "utf8");
  assert.match(hudSrc, /Export PNG/);
  assert.match(hudSrc, /Record WebM/);
  assert.match(hudSrc, /tickFps/);

  const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.match(indexHtml, /shader-garden/);
  assert.match(indexHtml, /lib\/pieces\.js/);
});
