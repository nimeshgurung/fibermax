export function nextFrame(start: () => void): () => void {
  const frame = requestAnimationFrame(start);
  return () => {
    cancelAnimationFrame(frame);
  };
}
