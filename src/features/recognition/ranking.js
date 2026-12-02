export const LOW_CONFIDENCE = 0.6;

/**
 * Pairs class labels with model scores and returns them sorted from the
 * most to the least likely. Pure function: no TensorFlow needed.
 */
export function rankPredictions(labels, scores) {
  if (!Array.isArray(labels) || !scores) return [];
  const count = Math.min(labels.length, scores.length);
  const ranked = [];
  for (let i = 0; i < count; i += 1) {
    const probability = Number(scores[i]);
    ranked.push({ label: labels[i], probability: Number.isFinite(probability) ? probability : 0 });
  }
  return ranked.sort((a, b) => b.probability - a.probability);
}

export function formatPercent(probability) {
  const value = Math.max(0, Math.min(1, Number(probability) || 0));
  return `${Math.round(value * 100)}%`;
}

export function isConfident(ranked, threshold = LOW_CONFIDENCE) {
  return Boolean(ranked?.length) && ranked[0].probability >= threshold;
}
