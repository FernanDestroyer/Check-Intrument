import test from "node:test";
import assert from "node:assert/strict";
import { rankPredictions, formatPercent, isConfident } from "../src/features/recognition/ranking.js";
import { displayLabel, isBackgroundLabel } from "../src/features/recognition/labels.js";

test("rankPredictions sorts labels by probability", () => {
  const ranked = rankPredictions(["Violin", "Flauta", "Tambor"], [0.1, 0.7, 0.2]);
  assert.deepEqual(ranked.map((item) => item.label), ["Flauta", "Tambor", "Violin"]);
});

test("rankPredictions tolerates missing or invalid data", () => {
  assert.deepEqual(rankPredictions(null, [1]), []);
  assert.deepEqual(rankPredictions(["A", "B"], [0.5]).length, 1);
  assert.equal(rankPredictions(["A"], [Number.NaN])[0].probability, 0);
});

test("formatPercent clamps and rounds", () => {
  assert.equal(formatPercent(0.9749), "97%");
  assert.equal(formatPercent(2), "100%");
  assert.equal(formatPercent(undefined), "0%");
});

test("isConfident uses the threshold", () => {
  assert.equal(isConfident([{ label: "A", probability: 0.8 }]), true);
  assert.equal(isConfident([{ label: "A", probability: 0.4 }]), false);
  assert.equal(isConfident([]), false);
});

test("displayLabel translates known classes and keeps unknown ones", () => {
  assert.equal(displayLabel("Violin", "es"), "Violín");
  assert.equal(displayLabel("Guitarra", "en"), "Guitar");
  assert.equal(displayLabel("Arpa", "en"), "Arpa");
});

test("displayLabel covers the labels of the new image and audio models", () => {
  assert.equal(displayLabel("Bateria", "es"), "Batería");
  assert.equal(displayLabel("Bateria", "en"), "Drums");
  assert.equal(displayLabel("Fluta", "es"), "Flauta");
  assert.equal(displayLabel("Saxofon", "en"), "Saxophone");
  assert.equal(displayLabel("Ruido de fondo", "en"), "Background noise");
});

test("isBackgroundLabel only flags the background-noise class", () => {
  assert.equal(isBackgroundLabel("Ruido de fondo"), true);
  assert.equal(isBackgroundLabel("Piano"), false);
});
