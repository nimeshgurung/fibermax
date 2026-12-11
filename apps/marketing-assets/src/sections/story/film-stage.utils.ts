let current: HTMLVideoElement | null = null;

export function takeStage(video: HTMLVideoElement) {
  if (current && current !== video) current.pause();
  current = video;
}

export const isOnStage = (video: HTMLVideoElement) => current === null || current === video;
