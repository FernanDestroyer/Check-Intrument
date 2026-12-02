import test from "node:test";
import assert from "node:assert/strict";
import { buildLandingHref, buildStudioHref, parseLocation } from "../src/features/navigation/router.js";
import { stepVinylIndex, vinylRecords } from "../src/features/vinyls/vinyls-data.js";

test("parseLocation separates landing and studio routes with mode normalization", () => {
  assert.deepEqual(parseLocation("/", "", ""), { page: "landing", mode: "camera", anchor: "" });
  assert.deepEqual(parseLocation("/", "", "#vinyls"), { page: "landing", mode: "camera", anchor: "vinyls" });
  assert.deepEqual(parseLocation("/studio", "", ""), { page: "studio", mode: "camera", anchor: "" });
  assert.deepEqual(parseLocation("/studio", "?mode=audio", ""), { page: "studio", mode: "audio", anchor: "" });
  assert.deepEqual(parseLocation("/studio", "?mode=invalid", ""), { page: "studio", mode: "camera", anchor: "" });
  assert.deepEqual(parseLocation("/index.html", "", "#/studio?mode=audio"), { page: "studio", mode: "audio", anchor: "" });
});

test("route href builders respect http and file protocols", () => {
  assert.equal(buildStudioHref("audio", "http:"), "/studio?mode=audio");
  assert.equal(buildStudioHref("camera", "file:"), "#/studio?mode=camera");
  assert.equal(buildLandingHref("how", "http:"), "/#how");
  assert.equal(buildLandingHref("how", "file:"), "#how");
});

test("vinyl catalog provides 6 iconic albums with glassmorphism tints and bilingual instrument metadata", () => {
  assert.equal(vinylRecords.length, 6);
  for (const record of vinylRecords) {
    assert.ok(record.id);
    assert.ok(record.album);
    assert.ok(record.artist);
    assert.ok(record.track);
    assert.ok(record.mode === "camera" || record.mode === "audio");
    assert.ok(record.glassTintPrimary && record.glassTintSecondary && record.glassBorder && record.glowColor);
    assert.ok(record.es.instrument);
    assert.ok(record.en.instrument);
  }
});

test("stepVinylIndex wraps circularly in both directions", () => {
  assert.equal(stepVinylIndex(0, -1, 6), 5);
  assert.equal(stepVinylIndex(5, 1, 6), 0);
  assert.equal(stepVinylIndex(2, 1, 6), 3);
  assert.equal(stepVinylIndex(2, -1, 6), 1);
});
