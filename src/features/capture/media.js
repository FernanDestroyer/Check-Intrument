export const media = {
  image: {
    extensions: ["jpg", "jpeg", "png", "webp"],
    types: ["image/jpeg", "image/png", "image/webp"],
    label: "Choose a photo",
    hint: "Drop a photo here or choose a file.",
    formats: "JPG, PNG or WebP",
  },
  audio: {
    extensions: ["mp3", "wav", "ogg", "m4a"],
    types: ["audio/mpeg", "audio/mp3", "audio/wav", "audio/wave", "audio/x-wav", "audio/ogg", "application/ogg", "audio/mp4", "audio/x-m4a"],
    label: "Choose an audio clip",
    hint: "Drop an audio clip here or choose a file.",
    formats: "MP3, WAV, OGG or M4A",
  },
};

export function acceptsMedia(mode, file) {
  const { extensions, types } = media[mode];
  if (file.type && file.type !== "application/octet-stream") return types.includes(file.type.toLowerCase());
  return extensions.includes(file.name.split(".").pop().toLowerCase()) && file.name.includes(".");
}
