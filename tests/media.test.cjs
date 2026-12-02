const { test } = require("node:test");
const { equal } = require("node:assert/strict");
const { acceptsMedia } = require("../src/features/capture/media.js");

test("image upload accepts photos and rejects audio", () => {
  equal(acceptsMedia("image", { type: "image/png", name: "violin.png" }), true);
  equal(acceptsMedia("image", { type: "audio/mpeg", name: "violin.mp3" }), false);
});

test("audio upload accepts clips, including files without a reported MIME type", () => {
  equal(acceptsMedia("audio", { type: "", name: "VIOLIN.WAV" }), true);
  equal(acceptsMedia("audio", { type: "image/png", name: "violin.png" }), false);
  equal(acceptsMedia("audio", { type: "text/plain", name: "violin.wav" }), false);
});
