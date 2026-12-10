import type { ComponentType } from 'react';
import { slideFormat } from '../../shared/format';
import { dayAt } from './day-state.utils';
import { DayFrame } from './DayFrame.component';
import { beats } from './timeline.constants';

const slideFrames = [
  40,
  beats.breakfast + 26,
  beats.lunch + 56,
  beats.dipStart + 50,
  beats.dinner + 50,
  beats.nightStart + 66,
  beats.total - 10,
];

function slideAt(frame: number): ComponentType {
  function GreyToColourSlide() {
    return <DayFrame day={dayAt(frame)} height={slideFormat.height} />;
  }
  return GreyToColourSlide;
}

export const greyToColourSlides: readonly ComponentType[] = slideFrames.map(slideAt);
