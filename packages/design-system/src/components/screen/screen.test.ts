import { describe, expect, it } from 'vitest';
import { controlHeight, layout, space, typeScale } from '../../tokens';
import { estimatedHeaderHeight, screenPadding } from './screen.utils';

const base = {
  safeTop: 59,
  safeBottom: 34,
  hasTitle: false,
  headerHeight: null,
  gutter: true,
  gap: 'xl',
} as const;

describe('screenPadding', () => {
  it('clears the safe areas and keeps the screen gutter', () => {
    expect(screenPadding(base)).toEqual({
      paddingTop: 59 + space.lg,
      paddingBottom: 34 + space.xxl,
      paddingHorizontal: layout.screenGutter,
      gap: space.xl,
    });
  });

  it('starts content under the measured large title header', () => {
    expect(screenPadding({ ...base, hasTitle: true, headerHeight: 160 }).paddingTop).toBe(160);
  });

  it('estimates the header until it has been measured', () => {
    expect(screenPadding({ ...base, hasTitle: true }).paddingTop).toBe(estimatedHeaderHeight(59));
    expect(estimatedHeaderHeight(59)).toBe(
      59 + controlHeight.regular + typeScale.largeTitle.lineHeight + space.sm,
    );
  });

  it('runs edge to edge without the gutter', () => {
    expect(screenPadding({ ...base, gutter: false, gap: 'md' })).toMatchObject({
      paddingHorizontal: 0,
      gap: space.md,
    });
  });
});
