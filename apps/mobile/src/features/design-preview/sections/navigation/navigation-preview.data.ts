import type { ColorRoles } from '@fibermax/design-system';
import type { NavigationAction } from '@/shared/navigation';

type RouteGroup = {
  title: string;
  actions: readonly NavigationAction[];
};

export const routeGroups: readonly RouteGroup[] = [
  {
    title: 'Onboarding to tabs',
    actions: [
      { label: 'Onboarding: ask', href: '/onboarding' },
      { label: 'Onboarding: tally', href: '/onboarding/tally' },
      { label: 'Onboarding: tweaks', href: '/onboarding/tweaks' },
      { label: 'Onboarding: pace', href: '/onboarding/pace' },
    ],
  },
  {
    title: 'Tabs (crossfade)',
    actions: [
      { label: 'Today', href: '/today' },
      { label: 'Plan', href: '/plan' },
      { label: 'Collections', href: '/collections' },
    ],
  },
  {
    title: 'Presentation styles',
    actions: [
      { label: 'Push: onboarding step', href: '/onboarding/tweaks' },
      { label: 'Sheet: Settings', href: '/settings' },
      { label: 'Full-screen cover: Camera', href: '/camera' },
      { label: 'Overlay: Ask Max', href: '/ask-max' },
    ],
  },
];

export const deepLinkPaths = [
  '/onboarding',
  '/onboarding/tally',
  '/onboarding/tweaks',
  '/onboarding/pace',
  '/today',
  '/plan',
  '/collections',
  '/settings',
  '/camera',
  '/ask-max',
  '/design-system',
  '/design-system/navigation',
  '/design-system/navigation/oats',
] as const;

type Sticker = {
  id: string;
  name: string;
  fibre: string;
  tone: keyof ColorRoles;
  ink: keyof ColorRoles;
};

export const stickers: readonly Sticker[] = [
  { id: 'oats', name: 'Oats', fibre: '4 g', tone: 'primary', ink: 'onPrimary' },
  { id: 'lentils', name: 'Lentils', fibre: '8 g', tone: 'primaryStrong', ink: 'onPrimary' },
  { id: 'chia', name: 'Chia', fibre: '5 g', tone: 'surfaceVariant', ink: 'text' },
];

export function findSticker(id: string): Sticker | undefined {
  return stickers.find((sticker) => sticker.id === id);
}

export function stickerTag(id: string): string {
  return `sticker-${id}`;
}
