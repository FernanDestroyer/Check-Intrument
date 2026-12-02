import { rankPredictions } from "./ranking.js";

let loading = null;

// TensorFlow.js and the speech-commands wrapper are large, so they are only
// downloaded when the person first records with the microphone.
async function loadRecognizer() {
  const [tf, speechCommands] = await Promise.all([
    import("@tensorflow/tfjs"),
    import("@tensorflow-models/speech-commands"),
  ]);
  await tf.ready();
  const base = new URL(`${import.meta.env.BASE_URL}models/audio/`, window.location.href).href;
  const recognizer = speechCommands.create("BROWSER_FFT", undefined, `${base}model.json`, `${base}metadata.json`);
  await recognizer.ensureModelLoaded();
  return { recognizer, labels: recognizer.wordLabels() };
}

export function getAudioRecognizer() {
  if (!loading) {
    loading = loadRecognizer().catch((error) => {
      loading = null; // allow a retry after a failure
      throw error;
    });
  }
  return loading;
}

/**
 * Listens to the microphone and calls onResult with the ranked predictions
 * (about twice per second, over one-second windows). Resolves with a function
 * that stops listening. `shouldAbort` lets the caller cancel while the model is
 * still loading, so a stale request never opens the microphone.
 */
export async function startListening(onResult, shouldAbort = () => false) {
  const { recognizer, labels } = await getAudioRecognizer();
  if (shouldAbort()) return () => {};
  await recognizer.listen(
    (result) => onResult(rankPredictions(labels, result.scores)),
    {
      includeSpectrogram: false,
      probabilityThreshold: 0,
      invokeCallbackOnNoiseAndUnknown: true,
      overlapFactor: 0.5,
    },
  );
  return () => {
    if (recognizer.isListening()) recognizer.stopListening().catch(() => {});
  };
}
