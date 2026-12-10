import { controlHeight, layout, space, typeScale } from '../../tokens';
import type { SpaceToken } from '../../tokens';

type ScreenPaddingInput = {
  safeTop: number;
  safeBottom: number;
  hasTitle: boolean;
  headerHeight: number | null;
  gutter: boolean;
  gap: SpaceToken;
};

type ScreenPadding = {
  paddingTop: number;
  paddingBottom: number;
  paddingHorizontal: number;
  gap: number;
};

export function estimatedHeaderHeight(safeTop: number): number {
  return safeTop + controlHeight.regular + typeScale.largeTitle.lineHeight + space.sm;
}

export function screenPadding(input: ScreenPaddingInput): ScreenPadding {
  const titled = input.headerHeight ?? estimatedHeaderHeight(input.safeTop);
  return {
    paddingTop: input.hasTitle ? titled : input.safeTop + space.lg,
    paddingBottom: input.safeBottom + space.xxl,
    paddingHorizontal: input.gutter ? layout.screenGutter : 0,
    gap: space[input.gap],
  };
}
