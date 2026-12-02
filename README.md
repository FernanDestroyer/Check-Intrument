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
- `src/features/recognition/`: image and audio classifiers (TensorFlow.js), ranking helpers, and class names.
- `public/models/image/`: exported Teachable Machine image model.
- `public/models/audio/`: exported Teachable Machine audio model.
- `tests/`: capture, media, motion, language, theme, router, and recognition unit tests.
- `docs/brand/`: supplied original logo, kept outside the runtime.

## Camera, microphone, and recognition

Choose a mode, then start the camera or microphone and grant the browser permission. You can also select a saved image or audio file instead. The capture controls need a secure context such as the local address printed by Vite or an HTTPS site.

Samples stay in the browser. Camera mode and loaded images are classified with a Teachable Machine image model (TensorFlow.js) stored in `public/models/image/` (`model.json`, `metadata.json`, `weights.bin`). The live camera is classified about twice per second, and captured or loaded images are classified once. TensorFlow.js is downloaded only when the camera or an image is first used.

To use a retrained model, export it from Teachable Machine as TensorFlow.js, replace the three files in `public/models/image/`, and add any new class names to `src/features/recognition/labels.js`. The same applies to the audio model and its `metadata.json` (`wordLabels`).

Audio mode records with the microphone and classifies the sound live (about twice per second, over one-second windows) with a Teachable Machine audio model (`@tensorflow-models/speech-commands`) stored in `public/models/audio/`. The audio model has a "Ruido de fondo" class; when it wins, the page reports that no instrument was detected. A file loaded from disk is only played back, not classified.

After pulling these changes, run `npm install` once to fetch `@tensorflow-models/speech-commands`. The included `.npmrc` sets `legacy-peer-deps=true` because that package declares older TensorFlow.js peer ranges.
