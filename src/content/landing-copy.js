export const landingCopy = {
  es: {
    localeName: "Español",
    languageLabel: "Idioma",
    switchToLight: "Cambiar a modo claro",
    switchToDark: "Cambiar a modo oscuro",
    heroTitle: "Encuentra el instrumento",
    heroAccent: "que estás buscando.",
    heroDescription: "Explora dos formas de observar un instrumento: con su imagen o con su sonido.",
    heroPrimary: "Elegir un modo",
    heroSecondary: "Leer la guía",
    modesEyebrow: "DOS MODOS DE RECONOCIMIENTO",
    modesTitle: "Dos formas de encontrar el instrumento",
    captureEyebrow: "ESPACIO DE CAPTURA",
    captureTitle: "Prepara una imagen o un sonido",
    captureDescription: "Elige un modo para abrir la captura correspondiente. Puedes cambiarlo cuando quieras.",
    guideEyebrow: "GUÍA DE USO",
    guideTitle: "Qué ocurre en cada modo",
    guideIntro: "La página ofrece controles locales para obtener una imagen o una grabación. No envía el contenido a un servicio externo.",
    guideCameraTitle: "Modo cámara",
    guideCamera: "Al iniciar la cámara, el navegador solicita permiso para acceder al dispositivo. La vista previa en vivo permanece en esta página; si prefieres, puedes cargar una imagen desde tu equipo. Cierra la captura cuando termines para detener la cámara.",
    guideAudioTitle: "Modo audio",
    guideAudio: "Puedes permitir el uso del micrófono para grabar un fragmento breve, o cargar un archivo de audio como alternativa. La grabación queda disponible para escucharla antes de continuar; al cerrar el modo, se detiene el micrófono.",
    guideModelTitle: "Sobre el reconocimiento",
    guideModel: "La captura y la reproducción funcionan en esta página, pero todavía no hay un modelo de reconocimiento conectado. Por eso, no se genera una clasificación ni una predicción del instrumento.",
    documentTitle: "Check Instrument — Explora instrumentos musicales",
    metaDescription: "Explora instrumentos musicales mediante una captura con cámara o audio. La experiencia todavía no tiene un modelo de reconocimiento conectado."
  },
  en: {
    localeName: "English",
    languageLabel: "Language",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
    heroTitle: "Find the instrument",
    heroAccent: "you are looking for.",
    heroDescription: "Explore two ways to observe an instrument: through its image or its sound.",
    heroPrimary: "Choose a mode",
    heroSecondary: "Read the guide",
    modesEyebrow: "TWO RECOGNITION MODES",
    modesTitle: "Two ways to find the instrument",
    captureEyebrow: "CAPTURE AREA",
    captureTitle: "Prepare an image or sound",
    captureDescription: "Choose a mode to open its capture controls. You can switch modes at any time.",
    guideEyebrow: "USER GUIDE",
    guideTitle: "What happens in each mode",
    guideIntro: "The page provides local controls for getting an image or recording. It does not send your media to an external service.",
    guideCameraTitle: "Camera mode",
    guideCamera: "When you start the camera, your browser asks for permission to access the device. The live preview stays on this page; you can upload an image from your device instead. Close the capture when you are finished to stop the camera.",
    guideAudioTitle: "Audio mode",
    guideAudio: "You can allow microphone access to record a short clip, or upload an audio file instead. The recording is available for playback before you continue; closing the mode stops the microphone.",
    guideModelTitle: "About recognition",
    guideModel: "Capture and playback work on this page, but no recognition model is connected yet. As a result, the page does not classify or predict the instrument.",
    documentTitle: "Check Instrument — Explore musical instruments",
    metaDescription: "Explore musical instruments with a camera or audio capture. This experience does not yet have a connected recognition model."
  }
};

export function normalizeLocale(locale = "es") {
  return locale === "en" ? "en" : "es";
}

export function getLandingCopy(locale = "es") {
  return landingCopy[normalizeLocale(locale)];
}

export function normalizeMode(mode) {
  return mode === "audio" ? "audio" : "camera";
}
