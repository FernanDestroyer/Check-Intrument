const themeKey = "check-instrument.theme";

export function readTheme(storage) {
  try {
    return (storage ?? globalThis.localStorage)?.getItem(themeKey) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function saveTheme(theme, storage) {
  try {
    (storage ?? globalThis.localStorage)?.setItem(themeKey, theme);
  } catch {
    // The current theme still works when storage is unavailable.
  }
}
