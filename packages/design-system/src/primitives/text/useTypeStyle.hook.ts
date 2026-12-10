import { use } from 'react';
import type { TypeScaleToken } from '../../tokens';
import { TextScaleContext } from './text-scale.context';
import { resolveTypeStyle } from './type-style.utils';
import type { ResolvedTypeStyle, TypeStyleOptions } from './type-style.utils';

export function useTypeStyle(
  variant: TypeScaleToken,
  options: TypeStyleOptions,
): ResolvedTypeStyle {
  return resolveTypeStyle(variant, options, use(TextScaleContext));
}
