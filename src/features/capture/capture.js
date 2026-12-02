function stopStream(stream) {
  stream?.getTracks?.().forEach((track) => {
    try { track.stop(); } catch { /* A track may already be closed. */ }
  });
}

export function createCaptureSession({
  getUserMedia = globalThis.navigator?.mediaDevices?.getUserMedia?.bind(globalThis.navigator.mediaDevices),
  MediaRecorderCtor = globalThis.MediaRecorder,
  createObjectURL = globalThis.URL?.createObjectURL?.bind(globalThis.URL),
  revokeObjectURL = globalThis.URL?.revokeObjectURL?.bind(globalThis.URL),
  onChange = () => {},
} = {}) {
  let active = true;
  let generation = 0;
  let stream = null;
  let recorder = null;
  let previewUrl = null;

  function emit(type, value) {
    if (active) onChange({ type, value });
  }

  function releasePreview() {
    if (previewUrl) {
      revokeObjectURL?.(previewUrl);
      previewUrl = null;
    }
  }

  function releaseResources({ stopRecorder = true } = {}) {
    const oldRecorder = recorder;
    recorder = null;
    if (oldRecorder) {
      oldRecorder.ondataavailable = null;
      oldRecorder.onerror = null;
      oldRecorder.onstop = null;
      if (stopRecorder && oldRecorder.state !== "inactive") {
        try { oldRecorder.stop(); } catch { /* It may have stopped between the state check and call. */ }
      }
    }
    stopStream(stream);
    stream = null;
    releasePreview();
  }

  function clear() {
    generation += 1;
    releaseResources();
    emit("cleared");
  }

  async function requestStream(kind) {
    if (!active) return false;
    generation += 1;
    const requestId = generation;
    releaseResources();
    if (!getUserMedia) {
      emit("error", "unavailable");
      return false;
    }
    emit("requesting", kind);
    let acquired;
    try {
      acquired = await getUserMedia(kind === "camera" ? { video: true, audio: false } : { audio: true, video: false });
    } catch (error) {
      if (active && requestId === generation) emit("error", error?.name === "NotFoundError" || error?.name === "DevicesNotFoundError" ? "no-device" : "denied");
      return false;
    }
    if (!active || requestId !== generation) {
      stopStream(acquired);
      return false;
    }
    stream = acquired;
    emit("stream", { kind, stream: acquired });
    return true;
  }

  async function startCamera() {
    return requestStream("camera");
  }

  async function startRecording() {
    if (!await requestStream("audio")) return false;
    if (!MediaRecorderCtor) {
      releaseResources({ stopRecorder: false });
      emit("error", "recorder-unavailable");
      return false;
    }
    const requestId = generation;
    try {
      const chunks = [];
      const activeRecorder = new MediaRecorderCtor(stream);
      recorder = activeRecorder;
      activeRecorder.ondataavailable = (event) => {
        if (active && requestId === generation && event.data?.size) chunks.push(event.data);
      };
      activeRecorder.onerror = () => {
        if (active && requestId === generation) {
          generation += 1;
          releaseResources();
          emit("error", "recorder-failed");
        }
      };
      activeRecorder.onstop = () => {
        if (!active || requestId !== generation) return;
        stopStream(stream);
        stream = null;
        recorder = null;
        if (chunks.length && createObjectURL) {
          const blob = new Blob(chunks, { type: activeRecorder.mimeType || chunks[0].type || "audio/webm" });
          showPreview(blob, "recording.webm", "audio");
        } else {
          emit("cleared");
        }
      };
      activeRecorder.start();
      emit("recording", activeRecorder);
      return true;
    } catch {
      generation += 1;
      releaseResources();
      emit("error", "recorder-failed");
      return false;
    }
  }

  function stopRecording() {
    if (!recorder) return false;
    if (recorder.state !== "inactive") {
      try { recorder.stop(); }
      catch {
        generation += 1;
        releaseResources();
        emit("error", "recorder-failed");
        return false;
      }
    }
    stopStream(stream);
    stream = null;
    emit("stopped");
    return true;
  }

  function showPreview(blob, name, kind) {
    releasePreview();
    if (!createObjectURL) {
      emit("error", "preview-unavailable");
      return false;
    }
    try {
      previewUrl = createObjectURL(blob);
      emit("preview", { url: previewUrl, name, kind });
      return true;
    } catch {
      emit("error", "preview-failed");
      return false;
    }
  }

  function showFile(file, kind = file?.type?.startsWith("audio/") ? "audio" : "image") {
    if (!active || !file) return false;
    generation += 1;
    releaseResources();
    return showPreview(file, file.name, kind);
  }

  function showBlob(blob, name, kind, expectedGeneration) {
    if (!active || !blob) return false;
    if (expectedGeneration !== undefined && expectedGeneration !== generation) return false;
    generation += 1;
    releaseResources();
    return showPreview(blob, name, kind);
  }

  function dispose() {
    if (!active) return;
    generation += 1;
    releaseResources();
    active = false;
  }

  return { startCamera, startRecording, stopRecording, showFile, showBlob, getGeneration: () => generation, clear, dispose };
}
