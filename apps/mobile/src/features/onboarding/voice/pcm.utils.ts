const INT16_NEGATIVE = 32768;
const LEVEL_GAIN = 6;

export function pcmLevel(buffer: ArrayBuffer): number {
  const samples = new Int16Array(buffer, 0, Math.floor(buffer.byteLength / 2));
  if (samples.length === 0) return 0;
  let sum = 0;
  for (const sample of samples) sum += (sample / INT16_NEGATIVE) ** 2;
  return Math.min(1, Math.sqrt(sum / samples.length) * LEVEL_GAIN);
}

export function joinTranscript(finalWords: string, interimWords: string): string {
  return [finalWords, interimWords]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(' ');
}
