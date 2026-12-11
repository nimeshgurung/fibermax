import { headerCollapseWindows, headerMetrics } from './header.constants';

type HeaderShape = {
  top: number;
  back: boolean;
  subtitle: boolean;
  accessory: boolean;
};

export type HeaderLayout = {
  buttonTop: number;
  miniTop: number;
  clipTop: number;
  titleTop: number;
  accessoryTop: number;
  accessoryTravel: number;
  barHeight: number;
  contentTop: number;
};

type HeaderCollapse = {
  largeShift: number;
  largeScale: number;
  largeOpacity: number;
  barOpacity: number;
  miniOpacity: number;
  miniShift: number;
  accessoryShift: number;
};

function smoothstep(start: number, end: number, value: number): number {
  'worklet';
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

export function safeHeaderTop(insetTop: number): number {
  return Math.max(insetTop, headerMetrics.statusAllowance);
}

export function headerLayout({ top, back, subtitle, accessory }: HeaderShape): HeaderLayout {
  const m = headerMetrics;
  const clipTop = back ? top + m.rowHeight : top;
  const titleTop = clipTop + m.titleDrop;
  const blockBottom = titleTop + m.titleLine + (subtitle ? m.subtitleLine : 0);
  const accessoryTop = blockBottom + m.accessoryGap;
  const dockedTop = top + m.rowHeight + m.accessoryDock;
  const accessoryBottom = dockedTop + m.accessoryHeight + m.accessoryGap;
  return {
    buttonTop: top + (m.rowHeight - m.buttonSize) / 2,
    miniTop: top + (m.rowHeight - m.miniLine) / 2,
    clipTop,
    titleTop,
    accessoryTop,
    accessoryTravel: Math.max(0, accessoryTop - dockedTop),
    barHeight: accessory ? accessoryBottom : top + m.rowHeight,
    contentTop: (accessory ? accessoryTop + m.accessoryHeight : blockBottom) + m.contentGap,
  };
}

export function headerCollapse(offset: number, accessoryTravel: number): HeaderCollapse {
  'worklet';
  const w = headerCollapseWindows;
  const scrolled = Math.max(0, offset);
  const pull = Math.min(1, Math.max(0, -offset) / w.stretchDistance);
  const mini = smoothstep(w.miniFade[0], w.miniFade[1], scrolled);
  return {
    largeShift: -offset,
    largeScale: 1 + pull * w.maxStretch,
    largeOpacity: 1 - smoothstep(w.largeFade[0], w.largeFade[1], scrolled),
    barOpacity: smoothstep(w.barFade[0], w.barFade[1], scrolled),
    miniOpacity: mini,
    miniShift: (1 - mini) * w.miniRise,
    accessoryShift: offset < 0 ? -offset : -Math.min(offset, accessoryTravel),
  };
}
