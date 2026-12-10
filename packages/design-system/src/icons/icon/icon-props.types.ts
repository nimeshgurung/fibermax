import type { ColorRoles } from '../../theme';
import type { IconSizeToken } from '../../tokens';
import type { IconWeight } from './icon.constants';
import type { IconName } from './icon-registry.data';

export type IconProps = {
  name: IconName;
  size?: IconSizeToken;
  color?: keyof ColorRoles;
  weight?: IconWeight;
  selected?: boolean;
  date?: Date;
  accessibilityLabel?: string;
};
