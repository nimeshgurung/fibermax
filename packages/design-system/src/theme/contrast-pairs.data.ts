import { contrastMinimum } from '../tokens';
import type { ColorRole } from './theme.types';

export type ContrastPair = {
  foreground: ColorRole;
  background: ColorRole;
  minimum: number;
};

const TEXT_SURFACES: readonly ColorRole[] = [
  'background',
  'surface',
  'surfaceRaised',
  'surfaceOverlay',
  'surfaceVariant',
];

const TEXT_ROLES: readonly ColorRole[] = [
  'text',
  'textMuted',
  'textAccent',
  'success',
  'warning',
  'danger',
];

const INTERFACE_ROLES: readonly ColorRole[] = ['outlineStrong', 'focus'];

const ON_ROLES: readonly (readonly [ColorRole, ColorRole])[] = [
  ['onPrimary', 'primary'],
  ['onPrimaryStrong', 'primaryStrong'],
  ['onPrimaryContainer', 'primaryContainer'],
  ['onSuccess', 'success'],
  ['onSuccessContainer', 'successContainer'],
  ['onWarning', 'warning'],
  ['onWarningContainer', 'warningContainer'],
  ['onDanger', 'danger'],
  ['onDangerContainer', 'dangerContainer'],
];

const onSurfaces = (roles: readonly ColorRole[], minimum: number): ContrastPair[] =>
  roles.flatMap((foreground) =>
    TEXT_SURFACES.map((background) => ({ foreground, background, minimum })),
  );

export const contrastPairs: readonly ContrastPair[] = [
  ...onSurfaces(TEXT_ROLES, contrastMinimum.bodyText),
  ...ON_ROLES.map(([foreground, background]) => ({
    foreground,
    background,
    minimum: contrastMinimum.bodyText,
  })),
  ...onSurfaces(INTERFACE_ROLES, contrastMinimum.interface),
];
