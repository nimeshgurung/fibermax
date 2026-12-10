import { ActionButton } from './ActionButton.component';
import type { ButtonProps } from './button.types';
import { InlineButton } from './InlineButton.component';

export function Button(props: ButtonProps) {
  if (props.size === 'action') return <ActionButton {...props} />;
  return <InlineButton {...props} />;
}
