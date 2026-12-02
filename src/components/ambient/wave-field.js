const palette = ["#ae8cf5", "#99a2f8", "#f1c793", "#d594d4"];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const noise = (seed) => {
  const value = Math.sin(seed * 127.1 + 19.9) * 43758.5453;
  return value - Math.floor(value);
};

export function makeWaveField(width, height) {
  const columns = clamp(Math.round(width / 37), 19, 44);
  const rows = clamp(Math.round(height / 36), 12, 25);
  const points = [];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const seed = row * columns + col;
      const u = 0.022 + (col + 0.2 + noise(seed + 1) * 0.65) / columns * 0.956;
      const phase = u * Math.PI * 3.3 + row * 0.34;
      const v = (row + 0.48 + noise(seed + 145) * 0.35) / rows;
      const envelope = Math.sin(Math.PI * v);
      const wave = Math.sin(phase) * 0.085 * envelope;
      const y = clamp(v + wave, 0.015, 0.985);
      const distance = Math.hypot((u - 0.5) / 0.42, (y - 0.48) / 0.34);
      const size = noise(seed + 287);
      points.push({
        x: u * width,
        y: y * height,
        radius: 0.85 + size * 1.15,
        length: size > 0.72 ? size * 4.2 : 0,
        sparkle: size > .946 && distance > .55,
        slope: Math.cos(phase) * 0.65,
        color: palette[Math.floor(noise(seed + 342) * palette.length)],
        opacity: (0.32 + size * 0.66) * clamp(distance * distance, 0.1, 1),
      });
    }
  }
  return points;
}

export function cursorOffset(point, cursor) {
  if (!cursor) return [0, 0];
  const dx = point.x - cursor.x;
  const dy = point.y - cursor.y;
  const radius = 250;
  const distanceSquared = dx * dx + dy * dy;
  if (distanceSquared === 0 || distanceSquared >= radius * radius) return [0, 0];

  const distance = Math.sqrt(distanceSquared);
  const strength = 112 * (1 - distance / radius) ** 2 / distance;
  return [dx * strength, dy * strength];
}

