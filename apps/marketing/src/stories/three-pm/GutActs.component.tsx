import { span } from '../../shared/film';
import { NEVER, settle, Sprite, steady, viewBetween } from '../../shared/storybook';
import { props } from './art.data';
import { GutSet } from './GutSet.component';
import { Landing } from './Landing.component';
import { Snores } from './Snores.component';
import { Steam } from './Steam.component';
import { beats } from './timeline.data';

const HEAD = { x: 640, y: 1100, zoom: 1.15 };
const WIDE = { x: 640, y: 985, zoom: 1.03 };
const SPILL = { x: 590, y: 1090, zoom: 1.16 };
const FEAST = { x: 640, y: 1030, zoom: 1.12 };

const ASLEEP = { wake: NEVER, flinch: NEVER };
const DRIP = { wake: NEVER, flinch: 36 };
const WAKE = { wake: 10, flinch: NEVER };

const TOAST = { x: 640, y: 1446, scale: 0.86 };
const BOWL = { x: 640, y: 1462, scale: 0.98 };
const POT = { x: 640, y: 1226, scale: 0.64 };
const BEANS = { x: 556, y: 1096, scale: 0.37 };
const GREENS = { x: 726, y: 1096, scale: 0.37 };
const drops = [
  { id: 'first', x: 640, y: 1220, at: 14, size: 0.7 },
  { id: 'second', x: 552, y: 1040, at: 34, size: 0.5 },
] as const;

export function GutAsleep({ frame }: { frame: number }) {
  return (
    <GutSet
      frame={frame}
      view={viewBetween(HEAD, WIDE, span(frame, 0, 54, settle))}
      warm={0}
      cues={ASLEEP}
    >
      <Sprite art={props.toast} at={TOAST} />
      <Snores frame={frame} />
    </GutSet>
  );
}

export function GutDrip({ frame }: { frame: number }) {
  return (
    <GutSet
      frame={frame}
      view={viewBetween(WIDE, SPILL, span(frame, 0, beats.evening - beats.drip, steady))}
      warm={0}
      cues={DRIP}
    >
      <Sprite art={props.toast} at={TOAST} />
      {drops.map((drop) => (
        <div key={drop.id}>
          <Sprite
            art={props.puddle}
            at={{
              x: drop.x,
              y: drop.y,
              scale: drop.size * (0.5 + 0.5 * span(frame, drop.at, drop.at + 10, settle)),
              opacity: span(frame, drop.at, drop.at + 4),
            }}
          />
          <Sprite
            art={props.splash}
            at={{
              x: drop.x,
              y: drop.y + 6,
              scale: drop.size * (0.6 + 0.6 * span(frame, drop.at, drop.at + 8, settle)),
              opacity:
                span(frame, drop.at - 1, drop.at) * (1 - span(frame, drop.at + 7, drop.at + 15)),
            }}
          />
          {frame < drop.at ? (
            <Landing
              art={props.drop}
              frame={frame}
              at={drop.at}
              spot={{ x: drop.x, y: drop.y, scale: drop.size }}
            />
          ) : null}
        </div>
      ))}
      <Snores frame={frame} />
    </GutSet>
  );
}

export function GutFeast({ frame }: { frame: number }) {
  return (
    <GutSet
      frame={frame}
      view={viewBetween(FEAST, WIDE, span(frame, 0, beats.dayNine - beats.feast, steady))}
      warm={span(frame, WAKE.wake, WAKE.wake + 30)}
      cues={WAKE}
    >
      <Landing art={props.beans} frame={frame} at={34} spot={BEANS} />
      <Landing art={props.greens} frame={frame} at={40} spot={GREENS} />
      <Landing art={props.pot} frame={frame} at={24} spot={POT} />
      <Steam x={POT.x} y={POT.y - 150} frame={frame} strength={0.6 * span(frame, 28, 42)} />
      <Landing art={props.bowl} frame={frame} at={WAKE.wake} spot={BOWL} />
      <Steam x={BOWL.x} y={BOWL.y - 200} frame={frame} strength={span(frame, 14, 28)} />
    </GutSet>
  );
}
