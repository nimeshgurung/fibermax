import { describe, expect, it } from 'vitest';
import {
  drops,
  jarTilt,
  landedCount,
  landingHop,
  stage,
  stickerPose,
  thirtyPlants,
  worldProgress,
} from '.';

type Drop = (typeof drops)[number];

const end = thirtyPlants.durationInFrames;
const lastDrop = drops.at(-1);

const poseBeforeRelease = (drop: Drop) => stickerPose(drop, drop.release - 1);
const hiddenUntilReleased = (drop: Drop) =>
  drop === lastDrop || poseBeforeRelease(drop) === undefined;
const fallsFromAbove = (drop: Drop) =>
  (stickerPose(drop, drop.release + 4)?.y ?? Infinity) < drop.y;
const restsInSlot = (drop: Drop) => {
  const rest = stickerPose(drop, drop.land + 90) ?? { y: Infinity, scaleY: Infinity };
  return Math.abs(rest.y - drop.y) < 0.1 && Math.abs(rest.scaleY - 1) < 0.01;
};

describe('thirty plants story', () => {
  it('drops one sticker for every plant, each a different food resting inside the jar', () => {
    expect(new Set(drops.map(({ food: [glyph] }) => glyph)).size).toBe(drops.length);
    const outside = drops.filter(
      (drop) =>
        Math.abs(drop.x - stage.jarX) >= stage.jarHalfWidth - stage.stickerRadius ||
        drop.y + stage.stickerRadius >= stage.ground ||
        drop.y - stage.stickerRadius <= stage.bodyTop,
    );
    expect(outside).toEqual([]);
  });

  it('keeps each sticker hidden until released, the last hovering over the jar, then settles each into its slot', () => {
    expect(lastDrop && poseBeforeRelease(lastDrop)?.x).toBe(stage.jarX);
    const misplaced = drops.filter(
      (drop) => !(hiddenUntilReleased(drop) && fallsFromAbove(drop) && restsInSlot(drop)),
    );
    expect(misplaced).toEqual([]);
  });

  it('counts the plants, brightens the world and bounces jar and Max as the jar fills', () => {
    expect([landedCount(0), landedCount(end)]).toEqual([0, drops.length]);
    expect(worldProgress(0)).toBeLessThan(0.1);
    expect(worldProgress(end)).toBe(1);
    expect(lastDrop?.style).toBe('final');
    const lastLand = lastDrop?.land ?? 0;
    expect(jarTilt(0)).toBe(0);
    expect(Math.abs(jarTilt(lastLand + 3))).toBeGreaterThan(0);
    expect(landingHop(lastLand + 7)).toBeGreaterThan(landingHop(lastLand - 30));
  });
});
