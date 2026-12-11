import { describe, expect, it, vi } from 'vitest';
import type { SplashSteps } from './splash.utils';
import { moveTo, playSplash } from './splash.utils';

const landing = { x: 113, y: 559, width: 176, height: 176 };

function steps(change: Partial<SplashSteps> = {}): SplashSteps {
  return {
    hideNative: vi.fn(),
    wait: vi.fn(() => Promise.resolve(true)),
    hop: vi.fn(),
    measure: vi.fn(() => Promise.resolve(landing)),
    land: vi.fn(),
    fade: vi.fn(),
    alive: () => true,
    ...change,
  };
}

describe('splash', () => {
  it('moves Max from the centre of the screen onto his onboarding frame', () => {
    expect(moveTo(landing, { width: 402, height: 874 }, 232)).toEqual({
      dx: 0,
      dy: 647 - 437,
      scale: 176 / 232,
    });
  });

  it('hides the native splash, hops, then lands Max where onboarding stands him', async () => {
    const script = steps();
    await playSplash(script);
    expect(script.hideNative).toHaveBeenCalledOnce();
    expect(script.hop).toHaveBeenCalledOnce();
    expect(script.land).toHaveBeenCalledWith(landing);
    expect(script.fade).not.toHaveBeenCalled();
  });

  it('fades out when there is no onboarding Max to land on', async () => {
    const script = steps({ measure: () => Promise.resolve(null) });
    await playSplash(script);
    expect(script.fade).toHaveBeenCalledOnce();
    expect(script.land).not.toHaveBeenCalled();
  });

  it('stops when the splash goes away mid-beat', async () => {
    const script = steps({ wait: () => Promise.resolve(false) });
    await playSplash(script);
    expect(script.hop).not.toHaveBeenCalled();
    expect(script.land).not.toHaveBeenCalled();
    expect(script.fade).not.toHaveBeenCalled();
  });
});
