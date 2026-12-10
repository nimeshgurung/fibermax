import type { BoxShadowValue } from 'react-native';
import type { ColorRole, Theme } from '../../theme';
import { dayDiscColors, withAlpha } from '../../tokens';
import { goalRatio, readableTextRole, spokenAmount } from '../food-fibre';
import { dayLabel } from './calendar.utils';
import type { DayTense } from './calendar.utils';
import { weekStripMeasure, weekStripOpacity } from './week-strip.constants';

export type DayDiscState = {
  date: Date;
  tense: DayTense;
  grams: number | undefined;
  goal: number;
  selected: boolean;
  outsideMonth: boolean;
};

type DayDiscLook = {
  fill: string | undefined;
  numberRole: ColorRole;
  dashedBorder: number;
  dashColour: string;
  ring: BoxShadowValue[];
  opacity: number;
  todayDot: string;
  label: string;
};

const NO_FILL = 'transparent';

function selectionRing(theme: Theme): BoxShadowValue[] {
  const { ringGap, ring } = weekStripMeasure;
  return [
    { offsetX: 0, offsetY: 0, spreadDistance: ringGap, color: theme.color.surfaceRaised },
    { offsetX: 0, offsetY: 0, spreadDistance: ringGap + ring, color: theme.color.text },
  ];
}

function discFill(theme: Theme, state: DayDiscState) {
  if (state.tense === 'future') {
    return {
      fill: undefined,
      numberRole: 'textMuted' as const,
      dashedBorder: weekStripMeasure.stroke,
    };
  }
  const ratio = goalRatio(state.grams ?? 0, state.goal);
  const { fill } = dayDiscColors(theme.palette, ratio, theme.scheme);
  return { fill, numberRole: readableTextRole(fill, theme.color), dashedBorder: 0 };
}

export function dayDiscLook(theme: Theme, state: DayDiscState): DayDiscLook {
  const amount = state.grams === undefined ? undefined : spokenAmount(state.grams, 'g');
  return {
    ...discFill(theme, state),
    dashColour: withAlpha(theme.color.textMuted, weekStripOpacity.futureBorder),
    ring: state.selected ? selectionRing(theme) : [],
    opacity: state.outsideMonth ? weekStripOpacity.outsideMonth : 1,
    todayDot: state.tense === 'today' ? theme.color.primaryStrong : NO_FILL,
    label: dayLabel({ date: state.date, tense: state.tense, amount }),
  };
}
