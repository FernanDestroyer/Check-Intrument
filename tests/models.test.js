import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isKnownLabel } from "../src/features/recognition/labels.js";

const read = (path) => readFileSync(new URL(`../public/models/${path}`, import.meta.url));
const readJson = (path) => JSON.parse(read(path).toString("utf8"));

function expectedWeightBytes(model) {
  const sizes = { float32: 4, int32: 4, bool: 1 };
  let total = 0;
  for (const group of model.weightsManifest) {
    for (const weight of group.weights) {
      assert.ok(sizes[weight.dtype], `unexpected dtype ${weight.dtype}`);
      total += weight.shape.reduce((a, b) => a * b, 1) * sizes[weight.dtype];
    }
  }
  return total;
}

for (const kind of ["image", "audio"]) {
  test(`${kind} model: weights.bin matches the manifest`, () => {
    assert.equal(read(`${kind}/weights.bin`).length, expectedWeightBytes(readJson(`${kind}/model.json`)));
  });
}

test("image model labels are all known and match the output size", () => {
  const { labels } = readJson("image/metadata.json");
  assert.ok(labels.length >= 2);
  for (const label of labels) assert.ok(isKnownLabel(label), `unknown image label: ${label}`);
  const layers = readJson("image/model.json").modelTopology.config.layers;
  const head = layers.find((layer) => layer.class_name === "Sequential" && layer.config.layers.some((l) => l.config.activation === "softmax"));
  const out = head.config.layers.at(-1).config.units;
  assert.equal(out, labels.length);
});

test("audio model labels are all known and match the output size", () => {
  const { wordLabels } = readJson("audio/metadata.json");
  assert.ok(wordLabels.length >= 2);
  for (const label of wordLabels) assert.ok(isKnownLabel(label), `unknown audio label: ${label}`);
  const layers = readJson("audio/model.json").modelTopology.config.layers;
  const head = layers.find((layer) => layer.class_name === "Sequential");
  assert.equal(head.config.layers.at(-1).config.units, wordLabels.length);
});
