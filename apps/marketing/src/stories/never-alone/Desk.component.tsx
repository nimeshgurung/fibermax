import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import {
  Falling,
  FallingBlurs,
  pop,
  SetMax,
  shotBetween,
  span,
  Stage,
  type Shot,
} from '../../shared/film';
import { finaleMax } from './Finale.component';
import { tipped } from './food.data';
import { beats } from './timeline.data';

type Take = { plate: string; from: number; to: number; start: Shot; end: Shot };

const takes: readonly Take[] = [
  {
    plate: 'desk-whole',
    from: 0,
    to: beats.bite,
    start: { x: 520, y: 1080, zoom: 1.1 },
    end: { x: 470, y: 1110, zoom: 1.2 },
  },
  {
    plate: 'desk-bite',
    from: beats.bite,
    to: beats.tummy,
    start: { x: 470, y: 1150, zoom: 1.36 },
    end: { x: 450, y: 1160, zoom: 1.48 },
  },
  {
    plate: 'desk-tote',
    from: beats.tote,
    to: beats.tip,
    start: { x: 520, y: 1160, zoom: 1.22 },
    end: { x: 540, y: 1190, zoom: 1.38 },
  },
  {
    plate: 'desk-tip',
    from: beats.tip,
    to: beats.feast,
    start: { x: 500, y: 1240, zoom: 1.42 },
    end: { x: 490, y: 1300, zoom: 1.66 },
  },
  {
    plate: 'desk-after',
    from: beats.after,
    to: beats.end,
    start: { x: 540, y: 1240, zoom: 1.18 },
    end: { x: 505, y: 1190, zoom: 1.62 },
  },
];

const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%' } as const;
const friend = { x: 492, y: 1172, size: 200 };
const FRIEND_GRADE = 'brightness(0.95) saturate(0.82) contrast(0.96) blur(0.4px)';

function Friend({ frame, palette }: { frame: number; palette: PaletteName }) {
  const arrive = beats.after + 14;
  const grow = pop(frame, arrive, 14);
  if (grow <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transformOrigin: `${friend.x}px ${friend.y}px`,
        transform: `scale(${grow})`,
      }}
    >
      <SetMax
        move={frame < arrive + 16 ? 'idle' : 'wave'}
        frame={frame < arrive + 16 ? frame - arrive : frame - arrive - 16}
        at={friend}
        palette={palette}
        grade={FRIEND_GRADE}
      />
    </div>
  );
}

const OVERSCAN = 1.03;
const MATCH_ZOOM = finaleMax.size / (friend.size * OVERSCAN);
const MATCH: Shot = {
  x: friend.x,
  y: friend.y - (180 + (finaleMax.y - 960) / OVERSCAN) / MATCH_ZOOM,
  zoom: MATCH_ZOOM,
};

function takeShot(take: Take, frame: number): Shot {
  if (take.plate !== 'desk-after') {
    return shotBetween(
      take.start,
      take.end,
      span(frame, take.from, take.to, (t) => t),
    );
  }
  const drift = shotBetween(
    take.start,
    take.end,
    span(frame, take.from, take.to - 12, (t) => t),
  );
  return shotBetween(drift, MATCH, span(frame, take.to - 12, take.to));
}

export function Desk({ frame, palette }: { frame: number; palette: PaletteName }) {
  const take = takes.find((each) => frame >= each.from && frame < each.to) ?? takes[0];
  if (!take) return null;
  const settle = take.plate === 'desk-after' ? 1 - span(frame, take.to - 12, take.to) : 1;
  return (
    <AbsoluteFill>
      <FallingBlurs />
      <Stage shot={takeShot(take, frame)} frame={frame} shake={settle}>
        <Img src={staticFile(`films/never-alone/${take.plate}.jpg`)} style={fill} />
        {take.plate === 'desk-tip' ? <Falling items={tipped} frame={frame} /> : null}
        {take.plate === 'desk-after' ? <Friend frame={frame} palette={palette} /> : null}
      </Stage>
    </AbsoluteFill>
  );
}
