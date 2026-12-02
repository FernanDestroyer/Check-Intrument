/**
 * Curated vinyl catalog illustrating iconic albums and target instrument timbres.
 */
export const vinylRecords = [
  {
    id: "dark-side",
    album: "The Dark Side of the Moon",
    artist: "Pink Floyd",
    year: "1973",
    track: "Time",
    mode: "audio",
    theme: "prism",
    accent: "#7dd3fc",
    labelColor: "#141824",
    glassTintPrimary: "rgba(56, 189, 248, 0.22)",
    glassTintSecondary: "rgba(168, 85, 247, 0.20)",
    glassBorder: "rgba(125, 211, 252, 0.34)",
    glowColor: "rgba(56, 189, 248, 0.26)",
    es: {
      instrument: "Guitarra eléctrica y sintetizador",
    },
    en: {
      instrument: "Electric guitar & analog synth",
    },
  },
  {
    id: "kind-of-blue",
    album: "Kind of Blue",
    artist: "Miles Davis",
    year: "1959",
    track: "So What",
    mode: "audio",
    theme: "blue",
    accent: "#93c5fd",
    labelColor: "#111c33",
    glassTintPrimary: "rgba(37, 99, 235, 0.28)",
    glassTintSecondary: "rgba(14, 165, 233, 0.16)",
    glassBorder: "rgba(147, 197, 253, 0.36)",
    glowColor: "rgba(59, 130, 246, 0.28)",
    es: {
      instrument: "Trompeta acústica",
    },
    en: {
      instrument: "Acoustic trumpet",
    },
  },
  {
    id: "four-seasons",
    album: "Le Quattro Stagioni",
    artist: "Antonio Vivaldi",
    year: "1972",
    track: "L'Inverno — Allegro non molto",
    mode: "camera",
    theme: "baroque",
    accent: "#f3d59b",
    labelColor: "#241c11",
    glassTintPrimary: "rgba(217, 164, 65, 0.25)",
    glassTintSecondary: "rgba(146, 64, 14, 0.18)",
    glassBorder: "rgba(243, 213, 155, 0.36)",
    glowColor: "rgba(217, 164, 65, 0.24)",
    es: {
      instrument: "Violín solista",
    },
    en: {
      instrument: "Solo violin",
    },
  },
  {
    id: "mtv-unplugged",
    album: "MTV Unplugged in New York",
    artist: "Nirvana",
    year: "1994",
    track: "About a Girl",
    mode: "camera",
    theme: "amber",
    accent: "#fdba74",
    labelColor: "#261710",
    glassTintPrimary: "rgba(234, 88, 12, 0.26)",
    glassTintSecondary: "rgba(190, 24, 93, 0.16)",
    glassBorder: "rgba(253, 186, 116, 0.36)",
    glowColor: "rgba(234, 88, 12, 0.26)",
    es: {
      instrument: "Guitarra electroacústica",
    },
    en: {
      instrument: "Acoustic-electric guitar",
    },
  },
  {
    id: "night-at-opera",
    album: "A Night at the Opera",
    artist: "Queen",
    year: "1975",
    track: "Bohemian Rhapsody",
    mode: "audio",
    theme: "ivory",
    accent: "#e5e7eb",
    labelColor: "#1f1e26",
    glassTintPrimary: "rgba(226, 232, 240, 0.20)",
    glassTintSecondary: "rgba(99, 102, 241, 0.16)",
    glassBorder: "rgba(241, 245, 249, 0.34)",
    glowColor: "rgba(203, 213, 225, 0.22)",
    es: {
      instrument: "Piano acústico de cola",
    },
    en: {
      instrument: "Acoustic grand piano",
    },
  },
  {
    id: "random-access",
    album: "Random Access Memories",
    artist: "Daft Punk",
    year: "2013",
    track: "Giorgio by Moroder",
    mode: "audio",
    theme: "chrome",
    accent: "#fde68a",
    labelColor: "#18181b",
    glassTintPrimary: "rgba(250, 204, 21, 0.20)",
    glassTintSecondary: "rgba(148, 163, 184, 0.22)",
    glassBorder: "rgba(253, 230, 138, 0.32)",
    glowColor: "rgba(250, 204, 21, 0.22)",
    es: {
      instrument: "Batería acústica y bajo eléctrico",
    },
    en: {
      instrument: "Acoustic drums & electric bass",
    },
  },
];

/**
 * Step circularly through the vinyl catalog index.
 */
export function stepVinylIndex(currentIndex, delta, total = vinylRecords.length) {
  if (total <= 0) return 0;
  return ((currentIndex + delta) % total + total) % total;
}
