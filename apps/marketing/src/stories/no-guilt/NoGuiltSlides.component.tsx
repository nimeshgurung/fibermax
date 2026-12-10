import { videoFormat } from '../../shared/format';
import { stateAt } from './story-timeline.utils';
import { Tableau } from './Tableau.component';
import { captions } from './timeline.constants';

type SlideProps = { frame: number; line: string; light?: boolean };

function StorySlide({ frame, line, light = false }: SlideProps) {
  const state = stateAt(frame, videoFormat.fps);
  return <Tableau state={{ ...state, captions: [{ text: line, appear: 1, light }] }} />;
}

function GreatDaySlide() {
  return <StorySlide frame={100} line="Monday was great." />;
}

function BusyDaySlide() {
  return <StorySlide frame={214} line="Tuesday got busy." />;
}

function NapSlide() {
  return <StorySlide frame={372} line={captions.noScore} light />;
}

function BerriesSlide() {
  return <StorySlide frame={486} line="Wednesday: berries." />;
}

function FeastSlide() {
  return <StorySlide frame={522} line={captions.feast} />;
}

function EndSlide() {
  return <StorySlide frame={660} line={captions.moral} />;
}

export const noGuiltSlides = [
  GreatDaySlide,
  BusyDaySlide,
  NapSlide,
  BerriesSlide,
  FeastSlide,
  EndSlide,
];
