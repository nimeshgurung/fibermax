import type { ColorRole } from '@fibermax/design-system';

type RoleGroup = {
  title: string;
  roles: readonly ColorRole[];
};

export const roleGroups: readonly RoleGroup[] = [
  {
    title: 'Surfaces',
    roles: [
      'background',
      'backgroundDeep',
      'surface',
      'surfaceRaised',
      'surfaceOverlay',
      'surfaceVariant',
    ],
  },
  {
    title: 'Accent',
    roles: [
      'primary',
      'onPrimary',
      'primaryStrong',
      'onPrimaryStrong',
      'primaryContainer',
      'onPrimaryContainer',
    ],
  },
  {
    title: 'Text and lines',
    roles: [
      'text',
      'textMuted',
      'textAccent',
      'textDisabled',
      'outline',
      'outlineStrong',
      'focus',
      'scrim',
    ],
  },
  {
    title: 'Status',
    roles: [
      'success',
      'onSuccess',
      'successContainer',
      'onSuccessContainer',
      'warning',
      'onWarning',
      'warningContainer',
      'onWarningContainer',
      'danger',
      'onDanger',
      'dangerContainer',
      'onDangerContainer',
    ],
  },
  {
    title: 'Mood engine',
    roles: ['brand', 'deep', 'tint', 'soft', 'sky', 'page', 'pageDeep', 'ink', 'mute'],
  },
];

export const progressSteps = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] as const;

export const dayDiscSteps = [0, 0.25, 0.5, 0.75, 1] as const;
