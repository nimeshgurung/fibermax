import { contrastMinimum, contrastPairs, contrastRatio, size } from '@fibermax/design-system';
import type { ColorRole, ColorRoles } from '@fibermax/design-system';

const RING_WIDTH = 4;

type SampleInput = {
  role: ColorRole;
  fill: ColorRole;
  ink: ColorRole;
  color: ColorRoles;
  minimum: number | null;
};

function contrastGrade(ratio: number): string {
  if (ratio >= 7) return 'AAA';
  if (ratio >= contrastMinimum.bodyText) return 'AA';
  if (ratio >= contrastMinimum.largeText) return 'AA large';
  return 'Below AA';
}

export const formatRatio = (ratio: number) => `${ratio.toFixed(2)}:1`;

const requirementText = (minimum: number | null) =>
  minimum === null ? 'no minimum' : `needs ${minimum}:1`;

const verdictTone = (ratio: number, minimum: number | null): ColorRole =>
  ratio >= (minimum ?? 0) ? 'success' : 'danger';

function frameFor(role: ColorRole, fill: ColorRole, ink: ColorRole) {
  return fill === role
    ? { ring: 'outline' as const, ringWidth: size.border, caption: `${ink} on it` }
    : { ring: role, ringWidth: RING_WIDTH, caption: `on ${fill}` };
}

function buildSample({ role, fill, ink, color, minimum }: SampleInput) {
  const ratio = contrastRatio(color[ink], color[fill]);
  const { ring, ringWidth, caption } = frameFor(role, fill, ink);
  return {
    fill,
    ink,
    ring,
    ringWidth,
    summary: `${color[role]} · ${formatRatio(ratio)} ${caption}`,
    verdict: `${contrastGrade(ratio)} · ${requirementText(minimum)}`,
    verdictTone: verdictTone(ratio, minimum),
  };
}

export function roleSample(role: ColorRole, color: ColorRoles) {
  const pair =
    contrastPairs.find((candidate) => candidate.foreground === role) ??
    contrastPairs.find((candidate) => candidate.background === role);
  if (pair) {
    const { foreground, background, minimum } = pair;
    return buildSample({ role, fill: background, ink: foreground, color, minimum });
  }
  const textOnRole = contrastRatio(color.text, color[role]);
  const roleOnBackground = contrastRatio(color[role], color.background);
  return textOnRole >= roleOnBackground
    ? buildSample({ role, fill: role, ink: 'text', color, minimum: null })
    : buildSample({ role, fill: 'background', ink: role, color, minimum: null });
}
