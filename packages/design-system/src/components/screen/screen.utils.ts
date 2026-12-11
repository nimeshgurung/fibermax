import { layout, space } from '../../tokens';
import type { SpaceToken } from '../../tokens';

type ScreenPaddingInput = {
  safeTop: number;
  safeBottom: number;
  gutter: boolean;
  gap: SpaceToken;
};

type ScreenPadding = {
  paddingTop: number;
  paddingBottom: number;
  paddingHorizontal: number;
  gap: number;
};

export function screenPadding(input: ScreenPaddingInput): ScreenPadding {
  return {
    paddingTop: input.safeTop + space.lg,
    paddingBottom: input.safeBottom + space.xxl,
    paddingHorizontal: input.gutter ? layout.screenGutter : 0,
    gap: space[input.gap],
  };
}
