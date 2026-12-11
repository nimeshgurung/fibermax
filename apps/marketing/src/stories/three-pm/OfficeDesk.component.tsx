import { span } from '../../shared/film';
import {
  floorView,
  Poses,
  Room,
  steady,
  storybookColors,
  sway,
  viewBetween,
} from '../../shared/storybook';
import { priya, priyaSpots, sets } from './art.data';
import { beats } from './timeline.data';
import { WorryChips } from './WorryChips.component';

const breathing = (frame: number) => 1 + 0.006 * sway(frame, 13);

const SLUMP_FROM = floorView(0.93);
const SLUMP_TO = floorView(0.985);
const COFFEE_FROM = floorView(0.9, 700);
const COFFEE_TO = floorView(0.94, 700);

export function OfficeSlump({ frame }: { frame: number }) {
  return (
    <Room
      view={viewBetween(SLUMP_FROM, SLUMP_TO, span(frame, 0, beats.asleep, steady))}
      back={sets.office}
      wall={storybookColors.lavender}
    >
      <Poses
        poses={[
          { art: priya.slump, from: 0 },
          { art: priya.nod, from: 42, fade: 12 },
        ]}
        frame={frame}
        at={{ ...priyaSpots.desk, sy: breathing(frame) }}
      />
    </Room>
  );
}

export function OfficeCoffee({ frame }: { frame: number }) {
  const length = beats.drip - beats.coffee;
  return (
    <>
      <Room
        view={viewBetween(COFFEE_FROM, COFFEE_TO, span(frame, 0, length, steady))}
        back={sets.office}
        wall={storybookColors.lavender}
      >
        <Poses
          poses={[
            { art: priya.coffee, from: 0 },
            { art: priya.sip, from: 26 },
            { art: priya.coffee, from: 58 },
          ]}
          frame={frame}
          at={{ ...priyaSpots.desk, sy: breathing(frame) }}
        />
      </Room>
      <WorryChips frame={frame} until={length - 2} />
    </>
  );
}
