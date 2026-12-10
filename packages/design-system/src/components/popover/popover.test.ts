import { describe, expect, it } from 'vitest';
import { popoverGeometry, popoverPlacement } from './popover.utils';

const AREA = { width: 390, height: 844, safeTop: 54, safeBottom: 34 };
const { edgeInset, gap, arrowCornerInset } = popoverGeometry;

describe('popoverPlacement', () => {
  it('spans the screen between the edge insets and sits above the anchor', () => {
    const placement = popoverPlacement({ x: 150, y: 500, width: 90, height: 90 }, 120, AREA);
    expect(placement.width).toBe(AREA.width - edgeInset * 2);
    expect(placement.left).toBe(edgeInset);
    expect(placement.side).toBe('above');
    expect(placement.top).toBe(500 - gap - 120);
  });

  it('points the arrow at the anchor centre', () => {
    const placement = popoverPlacement({ x: 150, y: 500, width: 90, height: 90 }, 120, AREA);
    expect(placement.arrowX).toBe(195 - edgeInset);
  });

  it('keeps the arrow clear of the rounded corners', () => {
    const nearEdge = popoverPlacement({ x: 0, y: 500, width: 20, height: 20 }, 120, AREA);
    expect(nearEdge.arrowX).toBe(arrowCornerInset);
    const farEdge = popoverPlacement({ x: 380, y: 500, width: 10, height: 20 }, 120, AREA);
    expect(farEdge.arrowX).toBe(farEdge.width - arrowCornerInset);
  });

  it('flips below when there is no room above', () => {
    const placement = popoverPlacement({ x: 150, y: 90, width: 90, height: 40 }, 160, AREA);
    expect(placement.side).toBe('below');
    expect(placement.top).toBe(90 + 40 + gap);
  });

  it('honours a preference for below and flips above near the bottom', () => {
    const anchor = { x: 150, y: 300, width: 90, height: 40 };
    expect(popoverPlacement(anchor, 120, AREA, 'below').side).toBe('below');
    const low = { x: 150, y: 760, width: 90, height: 40 };
    expect(popoverPlacement(low, 120, AREA, 'below').side).toBe('above');
  });

  it('caps the width on wide screens and centres on the anchor', () => {
    const wide = { width: 1024, height: 768, safeTop: 24, safeBottom: 20 };
    const placement = popoverPlacement({ x: 500, y: 400, width: 24, height: 24 }, 100, wide);
    expect(placement.width).toBe(popoverGeometry.maxWidth);
    expect(placement.left).toBe(512 - popoverGeometry.maxWidth / 2);
  });
});
