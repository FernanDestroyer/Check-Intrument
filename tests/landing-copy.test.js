import test from "node:test";
import assert from "node:assert/strict";
import { getLandingCopy, normalizeLocale, normalizeMode } from "../src/content/landing-copy.js";

test("Spanish is the default locale and has the requested primary copy", () => {
  assert.equal(normalizeLocale(), "es");
  const copy = getLandingCopy("es");
  assert.equal(copy.modesTitle, "Dos formas de encontrar el instrumento");
  assert.equal(copy.guideCameraTitle, "Modo cámara");
  assert.equal(copy.guideAudioTitle, "Modo audio");
});

test("English copy and unsupported locale fallback are available", () => {
  assert.equal(normalizeLocale("en"), "en");
  assert.equal(normalizeLocale("fr"), "es");
  assert.equal(getLandingCopy("en").modesTitle, "Two ways to find the instrument");
});

test("mode actions accept only the two capture modes", () => {
  assert.equal(normalizeMode("camera"), "camera");
  assert.equal(normalizeMode("audio"), "audio");
  assert.equal(normalizeMode("image"), "camera");
  assert.equal(normalizeMode("unknown"), "camera");
});
