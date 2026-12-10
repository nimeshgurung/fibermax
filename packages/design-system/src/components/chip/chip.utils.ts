import type { IconName } from '../../icons';

export function chipColors(selected: boolean, disabled: boolean) {
  if (disabled) {
    return {
      container: 'surfaceVariant',
      border: 'surfaceVariant',
      content: 'textDisabled',
    } as const;
  }
  if (selected) {
    return {
      container: 'primaryContainer',
      border: 'primaryContainer',
      content: 'onPrimaryContainer',
    } as const;
  }
  return { container: 'surfaceRaised', border: 'outline', content: 'text' } as const;
}

export function chipLeadingIcon(
  selected: boolean,
  icon: IconName | undefined,
): IconName | undefined {
  return selected ? 'check' : icon;
}
