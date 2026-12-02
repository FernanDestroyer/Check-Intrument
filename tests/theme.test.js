import { equal } from "node:assert/strict";
import { test } from "node:test";
import { readTheme, saveTheme } from "../src/features/theme/theme.js";

test("the violet dark theme is the default and invalid values fall back", () => {
  equal(readTheme({ getItem: () => null }), "dark");
  equal(readTheme({ getItem: () => "invalid" }), "dark");
});

test("a chosen light theme is stored and restored", () => {
  const values = new Map();
  const storage = { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) };
  saveTheme("light", storage);
  equal(readTheme(storage), "light");
  saveTheme("dark", storage);
  equal(readTheme(storage), "dark");
});

test("the toggle remains usable when browser storage is blocked", () => {
  const blocked = () => { throw new Error("Storage blocked"); };
  const storage = { getItem: blocked, setItem: blocked };
  equal(readTheme(storage), "dark");
  saveTheme("light", storage);
});
