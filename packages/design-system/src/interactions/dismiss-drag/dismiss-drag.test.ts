import { describe, expect, it } from 'vitest';
import {
  backdropVisibility,
  dismissDragPhysics,
  dismissReleaseVelocity,
  rubberBandDismiss,
  shouldDismiss,
} from '.';

const SHEET_HEIGHT = 800;

function drag(translation: number, velocity: number) {
  const offset = rubberBandDismiss(translation);
  const dismissing = shouldDismiss(offset, velocity);
  return {
    offset,
    dismissing,
    backdrop: backdropVisibility(offset, SHEET_HEIGHT),
    releaseVelocity: dismissReleaseVelocity(dismissing, velocity),
  };
}

describe('dismiss drag', () => {
  it('follows the finger down and fades the backdrop with it', () => {
    expect(drag(400, 0)).toMatchObject({ offset: 400, backdrop: 0.5 });
    expect(drag(900, 0).backdrop).toBe(0);
  });

  it('gives only a little when pulled up, keeping the backdrop fully on', () => {
    const pulledUp = drag(-5000, 0);
    expect(pulledUp.offset).toBeLessThan(0);
    expect(pulledUp.offset).toBeGreaterThanOrEqual(-dismissDragPhysics.upwardStretch);
    expect(pulledUp.backdrop).toBe(1);
    expect(pulledUp.dismissing).toBe(false);
  });

  it('closes on a fast flick down or a long drag, unless flicked back up', () => {
    expect(drag(20, 700).dismissing).toBe(true);
    expect(drag(200, 0).dismissing).toBe(true);
    expect(drag(200, -400).dismissing).toBe(false);
    expect(drag(120, 300).dismissing).toBe(false);
  });

  it('carries only capped downward speed into the close and caps the spring back', () => {
    expect(drag(20, 9000).releaseVelocity).toBe(dismissDragPhysics.maxCloseVelocity);
    expect(drag(120, -9000).releaseVelocity).toBe(-dismissDragPhysics.maxReturnVelocity);
    expect(drag(120, 200).releaseVelocity).toBe(200);
  });
});
