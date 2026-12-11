import type { PaletteName, StickerTone } from '@fibermax/design-system/tokens';
import type { ClockStep, MoodStep, NarratorSide } from '../film';

type Window = readonly [from: number, to: number];

type Tones = readonly [StickerTone, StickerTone];

export type CaptionCue = {
  lines: readonly string[];
  tones: Tones;
  window: Window;
  narrator: NarratorSide;
};

export type NarrationCue = {
  id: string;
  window: Window;
  side: NarratorSide;
  moods: readonly MoodStep[];
  arrives?: boolean;
  leaves?: boolean;
};

export type ClockCue = { id: string; window: Window; steps: readonly ClockStep[] };

export type FilmScript = {
  palette: PaletteName;
  end: number;
  total: number;
  captions: readonly CaptionCue[];
  narration: readonly NarrationCue[];
  clocks: readonly ClockCue[];
  flashes: readonly number[];
  endLines: readonly string[];
};

export const OUTSIDE: Tones = ['lilac', 'mint'];
export const INSIDE: Tones = ['pink', 'yellow'];
