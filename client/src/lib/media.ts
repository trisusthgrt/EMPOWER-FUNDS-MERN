const VIDEO_PATTERN = /\.(mp4|webm|ogg|mov)(\?.*)?$/i;

export const isVideoUrl = (url?: string) => VIDEO_PATTERN.test(url || "");

export const isVideoFile = (file: File) => file.type.startsWith("video/");
