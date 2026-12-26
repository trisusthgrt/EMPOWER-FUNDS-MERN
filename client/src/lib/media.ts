const VIDEO_PATTERN = /\.(mp4|webm|ogg|mov)(\?.*)?$/i;

export const isVideoUrl = (url?: string) => {
  const value = url || "";
  return VIDEO_PATTERN.test(value) || value.includes("/video/upload/");
};

export const isVideoFile = (file: File) => file.type.startsWith("video/");
