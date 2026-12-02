// Class names come from the Teachable Machine metadata.json files in
// public/models/image/ and public/models/audio/. The audio model was trained with
// slightly different spellings ("Fluta", "Saxofon"), so both spellings are mapped.
// Unknown names are shown as-is.
const names = {
  Violin: { es: "Violín", en: "Violin" },
  Flauta: { es: "Flauta", en: "Flute" },
  Fluta: { es: "Flauta", en: "Flute" },
  Saxofón: { es: "Saxofón", en: "Saxophone" },
  Saxofon: { es: "Saxofón", en: "Saxophone" },
  Guitarra: { es: "Guitarra", en: "Guitar" },
  Tambor: { es: "Tambor", en: "Drum" },
  Bateria: { es: "Batería", en: "Drums" },
  Piano: { es: "Piano", en: "Piano" },
  "Ruido de fondo": { es: "Ruido de fondo", en: "Background noise" },
};

// Classes that mean "no instrument" (the audio model has one).
const backgroundLabels = new Set(["Ruido de fondo", "Background Noise", "_background_noise_"]);

export function displayLabel(label, locale = "es") {
  return names[label]?.[locale === "en" ? "en" : "es"] ?? label;
}

export function isKnownLabel(label) {
  return Object.hasOwn(names, label);
}

export function isBackgroundLabel(label) {
  return backgroundLabels.has(label);
}
