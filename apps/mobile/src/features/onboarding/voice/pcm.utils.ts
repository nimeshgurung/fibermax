const INT16_NEGATIVE = 32768;
const INT16_POSITIVE = 32767;
const LEVEL_GAIN = 6;

function base64ToBytes(base64: string): Uint8Array<ArrayBuffer> {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

function floatToInt16(samples: Float32Array): Int16Array<ArrayBuffer> {
  const pcm = new Int16Array(samples.length);
  for (let index = 0; index < samples.length; index += 1) {
    const sample = Math.max(-1, Math.min(1, samples[index] ?? 0));
    pcm[index] = sample < 0 ? sample * INT16_NEGATIVE : sample * INT16_POSITIVE;
  }
  return pcm;
}

export function toPcmBuffer(data: string | Float32Array | Int16Array): ArrayBuffer {
  if (typeof data === 'string') return base64ToBytes(data).buffer;
  if (data instanceof Int16Array) return Int16Array.from(data).buffer;
  return floatToInt16(data).buffer;
}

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
