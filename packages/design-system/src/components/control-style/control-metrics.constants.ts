import type { ControlHeightToken, IconSizeToken, SpaceToken, TypeScaleToken } from '../../tokens';

type ControlMetrics = {
  label: TypeScaleToken;
  icon: IconSizeToken;
  padding: SpaceToken;
  gap: SpaceToken;
};

export const controlMetrics: Readonly<Record<ControlHeightToken, ControlMetrics>> = {
  compact: { label: 'subheadline', icon: 'sm', padding: 'md', gap: 'xxs' },
  regular: { label: 'headline', icon: 'md', padding: 'xl', gap: 'xs' },
  large: { label: 'headline', icon: 'lg', padding: 'xxl', gap: 'sm' },
};
