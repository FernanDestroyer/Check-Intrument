import React, { useEffect, useRef, useState } from "react";
import { acceptsMedia, media } from "./media.js";
import { createCaptureSession } from "./capture.js";
import { classifyImage } from "../recognition/imageClassifier.js";
import { startListening } from "../recognition/audioClassifier.js";
import { formatPercent, isConfident } from "../recognition/ranking.js";
import { displayLabel, isBackgroundLabel } from "../recognition/labels.js";
import "./capture.css";

const copy = {
  es: {
    eyebrow: "CAPTURA LOCAL",
    title: "Prueba con tu instrumento",
    intro: "Usa la cámara o graba un sonido. La captura y la vista previa quedan en este dispositivo.",
    camera: "01 · Cámara",
    audio: "02 · Audio",
    chooseMode: "Elige un modo de captura",
    cameraPrompt: "Activa la cámara para mostrar un instrumento en vivo.",
    audioPrompt: "Graba una nota o un fragmento con el micrófono.",
    startCamera: "Iniciar cámara",
    stopCamera: "Detener cámara",
    takeFrame: "Capturar imagen",
    startMic: "Iniciar micrófono",
    stopMic: "Detener y escuchar",
    loadImage: "Cargar imagen",
    loadAudio: "Cargar audio",
    clear: "Borrar vista previa",
    cameraHelp: "El navegador te pedirá permiso al iniciar.",
    audioHelp: "El navegador te pedirá permiso al iniciar la grabación.",
    unavailable: "Este navegador no permite acceder a la cámara o al micrófono.",
    denied: "No se pudo acceder al dispositivo. Revisa el permiso del navegador e inténtalo de nuevo.",
    noDevice: "No se encontró una cámara o un micrófono disponible.",
    recorderUnavailable: "Este navegador no permite grabar audio.",
    recorderFailed: "No se pudo iniciar la grabación. Intenta de nuevo o carga un audio.",
    previewUnavailable: "No se pudo crear una vista previa en este navegador.",
    previewFailed: "No se pudo crear la vista previa. Prueba con otro archivo.",
    invalidImage: "Elige una imagen JPG, PNG o WebP que no esté vacía.",
    invalidAudio: "Elige un audio MP3, WAV, OGG o M4A que no esté vacío.",
    imageAlt: "Vista previa local de la imagen",
    live: "Cámara en vivo",
    recording: "Grabando…",
    cameraTag: "OPTICAL FEED · STANDBY",
    audioTag: "ACOUSTIC INPUT · STANDBY",
    audioActiveTag: "ACOUSTIC INPUT · RECORDING",
    audioModel: "El reconocimiento de audio corre en tu navegador con tu modelo de Teachable Machine mientras grabas. Un archivo cargado solo se reproduce.",
    noInstrument: "No se detecta ningún instrumento: solo ruido de fondo.",
    imageModel: "El reconocimiento de imágenes corre en tu navegador con tu modelo de Teachable Machine.",
    resultTitle: "Resultado",
    loadingModel: "Cargando el modelo…",
    modelError: "No se pudo cargar el modelo de reconocimiento.",
    unsure: "No estoy seguro. Prueba con mejor luz o acerca el instrumento.",
    bestGuess: "Instrumento más probable",
    local: "Sin subidas: la captura y la vista previa se procesan en el navegador.",
  },
  en: {
    eyebrow: "LOCAL CAPTURE",
    title: "Try it with your instrument",
    intro: "Use your camera or record a sound. Capture and preview stay on this device.",
    camera: "01 · Camera",
    audio: "02 · Audio",
    chooseMode: "Choose a capture mode",
    cameraPrompt: "Turn on your camera to show an instrument live.",
    audioPrompt: "Record a note or a short clip with your microphone.",
    startCamera: "Start camera",
    stopCamera: "Stop camera",
    takeFrame: "Capture image",
    startMic: "Start microphone",
    stopMic: "Stop and listen",
    loadImage: "Load image",
    loadAudio: "Load audio",
    clear: "Clear preview",
    cameraHelp: "Your browser will ask for permission when you start.",
    audioHelp: "Your browser will ask for permission when you start recording.",
    unavailable: "This browser cannot access a camera or microphone.",
    denied: "The device could not be accessed. Check your browser permission and try again.",
    noDevice: "No available camera or microphone was found.",
    recorderUnavailable: "This browser cannot record audio.",
    recorderFailed: "Recording could not start. Try again or load an audio file.",
    previewUnavailable: "This browser cannot create a local preview.",
    previewFailed: "The preview could not be created. Try another file.",
    invalidImage: "Choose a non-empty JPG, PNG, or WebP image.",
    invalidAudio: "Choose a non-empty MP3, WAV, OGG, or M4A audio file.",
    imageAlt: "Local image preview",
    live: "Live camera",
    recording: "Recording…",
    cameraTag: "OPTICAL FEED · STANDBY",
    audioTag: "ACOUSTIC INPUT · STANDBY",
    audioActiveTag: "ACOUSTIC INPUT · RECORDING",
    audioModel: "Audio recognition runs in your browser with your Teachable Machine model while you record. A loaded file is only played back.",
    noInstrument: "No instrument detected: only background noise.",
    imageModel: "Image recognition runs in your browser with your Teachable Machine model.",
    resultTitle: "Result",
    loadingModel: "Loading the model…",
    modelError: "The recognition model could not be loaded.",
    unsure: "Not sure. Try better light or move the instrument closer.",
    bestGuess: "Most likely instrument",
    local: "No uploads: capture and preview happen in your browser.",
  },
};

const initialState = { status: "idle", stream: null, preview: null, error: null };
const idleRecognition = { status: "idle", results: [] };

export function CaptureLab({ locale = "es", mode = "camera", onModeChange = () => {} }) {
  const language = locale === "en" ? "en" : "es";
  const text = copy[language];
  const activeMode = mode === "audio" ? "audio" : "camera";
  const mediaMode = activeMode === "camera" ? "image" : "audio";
  const mediaInfo = media[mediaMode];
  const sessionRef = useRef(null);
  const videoRef = useRef(null);
  const fileRef = useRef(null);
  const frameJobRef = useRef(0);
  const [capture, setCapture] = useState(initialState);
  const [recognition, setRecognition] = useState(idleRecognition);
  const [audioRecognition, setAudioRecognition] = useState(idleRecognition);

  useEffect(() => {
    const session = createCaptureSession({
      onChange: ({ type, value }) => {
        if (type === "requesting") setCapture({ ...initialState, status: "requesting" });
        else if (type === "stream") {
          setCapture({
            ...initialState,
            status: value.kind === "camera" ? "camera" : "starting-audio",
            stream: value.kind === "camera" ? value.stream : null,
          });
        } else if (type === "recording") setCapture({ ...initialState, status: "recording" });
        else if (type === "stopped") setCapture((current) => ({ ...current, status: "processing" }));
        else if (type === "preview") setCapture({ status: "preview", stream: null, preview: value, error: null });
        else if (type === "error") setCapture({ ...initialState, status: "error", error: value });
        else if (type === "cleared") setCapture(initialState);
      },
    });
    sessionRef.current = session;
    return () => {
      frameJobRef.current += 1;
      session.dispose();
      if (sessionRef.current === session) sessionRef.current = null;
    };
  }, []);

  useEffect(() => {
    frameJobRef.current += 1;
    sessionRef.current?.clear();
  }, [activeMode]);

  useEffect(() => {
    if (videoRef.current && capture.stream) {
      videoRef.current.srcObject = capture.stream;
      const play = videoRef.current.play();
      play?.catch?.(() => {});
    } else if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, [capture.stream]);

  useEffect(() => {
    const live = activeMode === "camera" && capture.status === "camera" ? videoRef.current : null;
    const previewUrl = activeMode === "camera" && capture.preview?.kind === "image" ? capture.preview.url : null;
    if (!live && !previewUrl) {
      setRecognition(idleRecognition);
      return undefined;
    }
    let cancelled = false;
    let busy = false;
    let timer = 0;
    setRecognition((current) => (current.results.length ? current : { status: "loading", results: [] }));

    async function run(source) {
      if (busy || cancelled) return;
      busy = true;
      try {
        const results = await classifyImage(source);
        if (!cancelled) setRecognition({ status: "ready", results });
      } catch {
        window.clearInterval(timer);
        if (!cancelled) setRecognition({ status: "error", results: [] });
      } finally {
        busy = false;
      }
    }

    if (live) {
      timer = window.setInterval(() => {
        if (live.readyState >= 2 && live.videoWidth) run(live);
      }, 500);
    } else {
      const image = new Image();
      image.onload = () => run(image);
      image.onerror = () => {
        if (!cancelled) setRecognition({ status: "error", results: [] });
      };
      image.src = previewUrl;
    }
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [activeMode, capture.status, capture.stream, capture.preview]);

  // Live audio recognition: listens while the microphone is recording and keeps
  // the last result on screen once the recording stops.
  useEffect(() => {
    if (activeMode !== "audio" || capture.status !== "recording") {
      if (activeMode !== "audio" || ["idle", "requesting", "error"].includes(capture.status)) {
        setAudioRecognition(idleRecognition);
      }
      return undefined;
    }
    let cancelled = false;
    let stop = null;
    setAudioRecognition({ status: "loading", results: [] });
    startListening(
      (results) => {
        if (!cancelled) setAudioRecognition({ status: "ready", results });
      },
      () => cancelled,
    )
      .then((stopListening) => {
        if (cancelled) stopListening();
        else stop = stopListening;
      })
      .catch(() => {
        if (!cancelled) setAudioRecognition({ status: "error", results: [] });
      });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [activeMode, capture.status]);

  function showError(message) {
    setCapture({ ...initialState, status: "error", error: message });
  }

  function clearCapture() {
    frameJobRef.current += 1;
    sessionRef.current?.clear();
  }

  function handleFile(file) {
    if (!file) return;
    frameJobRef.current += 1;
    setAudioRecognition(idleRecognition);
    if (!acceptsMedia(mediaMode, file) || file.size === 0) {
      sessionRef.current?.clear();
      showError(activeMode === "camera" ? "invalid-image" : "invalid-audio");
      return;
    }
    sessionRef.current?.showFile(file, activeMode === "camera" ? "image" : "audio");
  }

  function captureFrame() {
    const video = videoRef.current;
    if (!video?.videoWidth || !video?.videoHeight) return;
    const session = sessionRef.current;
    if (!session) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0, canvas.width, canvas.height);
    const job = ++frameJobRef.current;
    const captureGeneration = session.getGeneration();
    canvas.toBlob((blob) => {
      if (blob && job === frameJobRef.current && sessionRef.current === session) {
        session.showBlob(blob, "camera-frame.png", "image", captureGeneration);
      }
    }, "image/png");
  }

  const isCameraOn = capture.status === "camera";
  const isRecording = capture.status === "recording";
  const isBusy = capture.status === "requesting" || capture.status === "starting-audio" || capture.status === "processing";
  const errorMessages = {
    unavailable: text.unavailable,
    denied: text.denied,
    "no-device": text.noDevice,
    "recorder-unavailable": text.recorderUnavailable,
    "recorder-failed": text.recorderFailed,
    "preview-unavailable": text.previewUnavailable,
    "preview-failed": text.previewFailed,
    "invalid-image": text.invalidImage,
    "invalid-audio": text.invalidAudio,
  };
  const error = errorMessages[capture.error] || capture.error;
  const shown = activeMode === "camera" ? recognition : audioRecognition;
  const best = shown.results[0];
  const isBackground = Boolean(best) && isBackgroundLabel(best.label);
  const confident = isConfident(shown.results);

  return (
    <section className="capture-lab" id="capture" aria-labelledby="capture-title" lang={language}>
      <div className="capture-intro">
        <p className="capture-eyebrow">{text.eyebrow}</p>
        <h2 id="capture-title">{text.title}</h2>
        <p>{text.intro}</p>
      </div>

      <div className="capture-panel">
        <div className="capture-mode" role="group" aria-label={text.chooseMode}>
          <button
            type="button"
            className={activeMode === "camera" ? "is-active" : ""}
            aria-pressed={activeMode === "camera"}
            onClick={() => onModeChange("camera")}
          >
            <span className="capture-tab-dot" aria-hidden="true" />
            {text.camera}
          </button>
          <button
            type="button"
            className={activeMode === "audio" ? "is-active" : ""}
            aria-pressed={activeMode === "audio"}
            onClick={() => onModeChange("audio")}
          >
            <span className="capture-tab-dot" aria-hidden="true" />
            {text.audio}
          </button>
        </div>

        <div className="capture-workspace">
          <div className="capture-stage">
            {activeMode === "camera" ? (
              <>
                {isCameraOn ? (
                  <video ref={videoRef} muted autoPlay playsInline aria-label={text.live} />
                ) : capture.preview?.kind === "image" ? (
                  <img src={capture.preview.url} alt={text.imageAlt} />
                ) : (
                  <div className="capture-placeholder capture-placeholder-camera">
                    <span className="stage-hairlines" aria-hidden="true" />
                    <span className="stage-tag">{text.cameraTag}</span>
                    <p>{text.cameraPrompt}</p>
                  </div>
                )}
                {isCameraOn && (
                  <span className="capture-live-label">
                    <i />
                    {text.live}
                  </span>
                )}
              </>
            ) : capture.preview?.kind === "audio" ? (
              <div className="capture-audio-preview">
                <span className="stage-tag">{capture.preview.name}</span>
                <audio src={capture.preview.url} controls aria-label={capture.preview.name} />
              </div>
            ) : (
              <div className={`capture-placeholder capture-placeholder-audio ${isRecording ? "is-recording" : ""}`}>
                <span className="stage-signal-line" aria-hidden="true" />
                <span className="stage-tag">{isRecording ? text.audioActiveTag : text.audioTag}</span>
                <p>{isRecording ? text.recording : text.audioPrompt}</p>
              </div>
            )}
          </div>

          <div className="capture-sidebar">
            <div className="capture-actions">
              {activeMode === "camera" ? (
                <>
                  <button
                    className="capture-primary"
                    type="button"
                    disabled={isBusy}
                    onClick={() => (isCameraOn ? clearCapture() : sessionRef.current?.startCamera())}
                  >
                    {isCameraOn ? text.stopCamera : text.startCamera}
                  </button>
                  {isCameraOn && (
                    <button className="capture-secondary" type="button" onClick={captureFrame}>
                      {text.takeFrame}
                    </button>
                  )}
                </>
              ) : (
                <button
                  className="capture-primary"
                  type="button"
                  disabled={isBusy}
                  onClick={() => (isRecording ? sessionRef.current?.stopRecording() : sessionRef.current?.startRecording())}
                >
                  {isRecording ? text.stopMic : text.startMic}
                </button>
              )}
              <button className="capture-secondary" type="button" onClick={() => fileRef.current?.click()}>
                {activeMode === "camera" ? text.loadImage : text.loadAudio}
              </button>
              <input
                ref={fileRef}
                className="capture-file-input"
                type="file"
                accept={[...mediaInfo.extensions.map((extension) => `.${extension}`), ...mediaInfo.types].join(",")}
                onChange={(event) => {
                  handleFile(event.currentTarget.files[0]);
                  event.currentTarget.value = "";
                }}
              />
            </div>

            {capture.preview && (
              <div className="capture-preview-meta">
                <span>{capture.preview.name}</span>
                <button type="button" onClick={clearCapture}>
                  {text.clear}
                </button>
              </div>
            )}
            {shown.status !== "idle" && (
              <div className="capture-result" aria-live={isCameraOn || isRecording ? "off" : "polite"}>
                <h3>{text.resultTitle}</h3>
                {shown.status === "loading" && <p className="capture-result-note">{text.loadingModel}</p>}
                {shown.status === "error" && (
                  <p className="capture-error" role="alert">
                    {text.modelError}
                  </p>
                )}
                {shown.status === "ready" && best && (
                  <>
                    {isBackground ? (
                      <p className="capture-result-note">{text.noInstrument}</p>
                    ) : (
                      <p className="capture-result-best">
                        <span>{text.bestGuess}</span>
                        <strong>{displayLabel(best.label, language)}</strong>
                        <em>{formatPercent(best.probability)}</em>
                      </p>
                    )}
                    {!isBackground && !confident && <p className="capture-result-note">{text.unsure}</p>}
                    <ul className="capture-bars">
                      {shown.results.map((item) => (
                        <li key={item.label}>
                          <span>{displayLabel(item.label, language)}</span>
                          <div className="capture-bar">
                            <i style={{ width: formatPercent(item.probability) }} />
                          </div>
                          <b>{formatPercent(item.probability)}</b>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}
            {error && (
              <p className="capture-error" role="alert">
                {error}
              </p>
            )}
            <p className="capture-help" role="status">
              {activeMode === "camera" ? text.cameraHelp : text.audioHelp}
            </p>
            <div className="capture-notes">
              <p>{activeMode === "camera" ? text.imageModel : text.audioModel}</p>
              <p>{text.local}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
