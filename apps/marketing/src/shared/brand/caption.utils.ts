import { maxWordsPerFrame } from '../format';

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function assertShortCopy(text: string): string {
  if (wordCount(text) > maxWordsPerFrame) {
    throw new Error(`Copy over ${maxWordsPerFrame} words: "${text}"`);
  }
  return text;
}
