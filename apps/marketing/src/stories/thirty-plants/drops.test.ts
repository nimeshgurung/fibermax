import { describe, expect, it } from 'vitest';
import {
  drops,
  jarTilt,
  landedCount,
  landingHop,
  lastLanding,
  stickerPose,
  worldProgress,
} from './drops.utils';
import { foods } from './foods.data';
import { beats, stage, totalPlants } from './stage.constants';

const lastDrop = drops[drops.length - 1];

describe('thirty plants week', () => {
  it('drops one sticker for every plant, each a different food', () => {
    expect(drops).toHaveLength(totalPlants);
    const kinds = new Set(foods.map(([glyph]) => glyph));
    expect(kinds.size).toBe(totalPlants);
  });

  it('rests every sticker inside the jar', () => {
    for (const drop of drops) {
      expect(Math.abs(drop.x - stage.jarX)).toBeLessThan(stage.jarHalfWidth - stage.stickerRadius);
      expect(drop.y + stage.stickerRadius).toBeLessThan(stage.ground);
      expect(drop.y - stage.stickerRadius).toBeGreaterThan(stage.bodyTop);
    }
  });

  it('lands the last sticker on the final beat', () => {
    expect(lastDrop?.land).toBe(beats.finalLand);
    expect(lastDrop?.style).toBe('final');
  });

  it('keeps stickers hidden until released, then settles them in their slot', () => {
    const first = drops[0];
    if (!first) throw new Error('no drops');
    expect(stickerPose(first, first.release - 1)).toBeUndefined();
    expect(stickerPose(first, first.release + 4)?.y).toBeLessThan(first.y);
    const settled = stickerPose(first, first.land + 90);
    expect(settled?.y).toBeCloseTo(first.y, 1);
    expect(settled?.scaleY).toBeCloseTo(1, 2);
  });

  it('shows the last sticker hovering before it drops', () => {
    if (!lastDrop) throw new Error('no drops');
    const hover = stickerPose(lastDrop, beats.finalHover + 20);
    expect(hover?.x).toBe(stage.jarX);
    expect(stickerPose(lastDrop, beats.finalHover - 1)).toBeUndefined();
  });

  it('counts plants and brightens the world as the jar fills', () => {
    expect(landedCount(0)).toBe(0);
    expect(landedCount(beats.end)).toBe(totalPlants);
    expect(lastLanding(0)).toBe(-1);
    expect(worldProgress(0)).toBeLessThan(0.1);
    expect(worldProgress(beats.end)).toBe(1);
  });

  it('wobbles the jar and hops Max right after a landing', () => {
    expect(jarTilt(0)).toBe(0);
    expect(Math.abs(jarTilt(beats.finalLand + 3))).toBeGreaterThan(0);
    expect(landingHop(beats.finalLand + 7)).toBeGreaterThan(50);
  });
});
