# Check Instrument

A React landing page and local capture interface for a musical-instrument recognition project. Spanish is the default language, with English available in the header.

The header also switches between the default violet dark theme and a light lavender theme. The browser remembers the selected theme when local storage is available.

Typography uses locally installed Perandory for headings and Belleza for body text. The site falls back to Georgia and device sans-serif fonts when those fonts are unavailable. No fonts are fetched from a third-party server.

## Run locally

Use Node.js 22.12 or newer on the 22.x line, or a newer Node.js LTS release supported by Vite.

```sh
npm install
npm run dev
```

Open the local address printed by Vite. Double-clicking the source `index.html` does not start the React development server.

- `npm test`: run all local unit tests in `tests/`.
- `npm run build`: create the production site in `dist/`.
- `npm run preview`: preview the production build locally.

## Project structure

- `src/main.jsx`: React entry point and landing composition.
- `src/features/`: capture controls, media validation, and theme preference.
- `src/components/ambient/`: interactive sound-wave background.
- `src/content/`, `src/hooks/`, `src/styles/`: translated copy, scroll behavior, and landing styles.
- `src/assets/`: logo and illustration used by the website.
- `tests/`: capture, media, motion, language, and theme unit tests.
- `docs/brand/`: supplied original logo, kept outside the runtime.

## Camera, microphone, and recognition

Choose a mode, then start the camera or microphone and grant the browser permission. You can also select a saved image or audio file instead. The capture controls need a secure context such as the local address printed by Vite or an HTTPS site.

Samples stay in the browser. No trained model or inference endpoint is configured, so captured and selected media can be previewed but do not produce an instrument label.
