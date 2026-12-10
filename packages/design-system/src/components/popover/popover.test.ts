import { describe, expect, it } from 'vitest';
import { popoverPlacement } from '.';

const PHONE = { width: 390, height: 844, safeTop: 54, safeBottom: 34 };
const TABLET = { width: 1024, height: 768, safeTop: 24, safeBottom: 20 };

describe('popover', () => {
  it('sits above the anchor inside the screen edges, its arrow pointing at the anchor centre', () => {
    const anchor = { x: 150, y: 500, width: 90, height: 90 };
    const placement = popoverPlacement(anchor, 120, PHONE);
    expect(placement.side).toBe('above');
    expect(placement.top + 120).toBeLessThan(anchor.y);
    expect(placement.left).toBeGreaterThan(0);
    expect(placement.left + placement.width).toBeLessThan(PHONE.width);
    expect(placement.left + placement.arrowX).toBe(anchor.x + anchor.width / 2);
  });

  it('keeps the arrow clear of the rounded corners for an anchor at the edge', () => {
    const nearEdge = popoverPlacement({ x: 0, y: 500, width: 20, height: 20 }, 120, PHONE);
    const farEdge = popoverPlacement({ x: 380, y: 500, width: 10, height: 20 }, 120, PHONE);
    expect(nearEdge.arrowX).toBeGreaterThan(10);
    expect(farEdge.arrowX).toBe(farEdge.width - nearEdge.arrowX);
  });

  it('flips to whichever side has room, honouring a preference when it fits', () => {
    const nearTop = { x: 150, y: 90, width: 90, height: 40 };
    const middle = { x: 150, y: 300, width: 90, height: 40 };
    const nearBottom = { x: 150, y: 760, width: 90, height: 40 };
    expect(popoverPlacement(nearTop, 160, PHONE).side).toBe('below');
    expect(popoverPlacement(nearTop, 160, PHONE).top).toBeGreaterThan(nearTop.y + nearTop.height);
    expect(popoverPlacement(middle, 120, PHONE, 'below').side).toBe('below');
    expect(popoverPlacement(nearBottom, 120, PHONE, 'below').side).toBe('above');
  });

  it('caps its width on a wide screen and centres on the anchor', () => {
    const placement = popoverPlacement({ x: 500, y: 400, width: 24, height: 24 }, 100, TABLET);
    expect(placement.width).toBeLessThan(TABLET.width / 2);
    expect(placement.left + placement.width / 2).toBe(512);
  });
});
