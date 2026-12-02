import { deepEqual, equal, ok } from "node:assert/strict";
import { test } from "node:test";
import { cursorOffset, makeWaveField } from "../src/components/ambient/wave-field.js";

test("the waves use a stable field sized for the hero", () => {
  const field = makeWaveField(390, 760);
  ok(field.length > 100);
  deepEqual(field, makeWaveField(390, 760));
  ok(field.every(({ x, y }) => x >= 0 && x <= 390 && y >= 0 && y <= 760));
});

test("nearby dots move away from the cursor and distant dots stay still", () => {
  const point = { x: 120, y: 100 };
  const [near, vertical] = cursorOffset(point, { x: 100, y: 100 });
  const [farther] = cursorOffset(point, { x: 30, y: 100 });
  ok(near > farther && farther > 0);
  equal(vertical, 0);
  deepEqual(cursorOffset(point, { x: 400, y: 100 }), [0, 0]);
  deepEqual(cursorOffset(point, point), [0, 0]);
  deepEqual(cursorOffset(point, null), [0, 0]);
});

test("the cursor pushes close stars strongly and still influences the outer ring", () => {
  const point = { x: 240, y: 100 };
  const [near] = cursorOffset(point, { x: 220, y: 100 });
  const [outer] = cursorOffset(point, { x: 30, y: 100 });
  ok(near > 80, "a nearby star should visibly move away");
  ok(outer > 0 && outer < near, "the outer ring should move less than nearby stars");
});

test("the idle field includes distinct sparkles and visible highlights", () => {
  const field = makeWaveField(1440, 900);
  ok(field.some(point => point.sparkle && point.opacity > .6));
  ok(field.some(point => point.radius >= 1.8));
});

