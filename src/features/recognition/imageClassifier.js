import { rankPredictions } from "./ranking.js";

const INPUT_SIZE = 224;
let loading = null;

// TensorFlow.js is large, so it is only downloaded when the person first
// uses the camera or loads an image.
async function loadModel() {
  const tf = await import("@tensorflow/tfjs");
  await tf.ready();
  const base = `${import.meta.env.BASE_URL}models/image/`;
  const [model, metadata] = await Promise.all([
    tf.loadLayersModel(`${base}model.json`),
    fetch(`${base}metadata.json`).then((response) => {
      if (!response.ok) throw new Error("metadata.json not found");
      return response.json();
    }),
  ]);
  return { tf, model, labels: metadata.labels };
}

export function getImageClassifier() {
  if (!loading) {
    loading = loadModel().catch((error) => {
      loading = null; // allow a retry after a failure
      throw error;
    });
  }
  return loading;
}

/**
 * Classifies an <img>, <video> or <canvas>. Mirrors Teachable Machine's own
 * preprocessing: centered square crop, resize to 224x224, scale to [-1, 1].
 */
export async function classifyImage(source) {
  const { tf, model, labels } = await getImageClassifier();
  const output = tf.tidy(() => {
    const pixels = tf.browser.fromPixels(source);
    const [height, width] = pixels.shape;
    const size = Math.min(height, width);
    const top = Math.floor((height - size) / 2);
    const left = Math.floor((width - size) / 2);
    const square = pixels.slice([top, left, 0], [size, size, 3]);
    const resized = tf.image.resizeBilinear(square, [INPUT_SIZE, INPUT_SIZE]);
    const input = resized.div(127.5).sub(1).expandDims(0);
    return model.predict(input);
  });
  const scores = await output.data();
  output.dispose();
  return rankPredictions(labels, scores);
}
