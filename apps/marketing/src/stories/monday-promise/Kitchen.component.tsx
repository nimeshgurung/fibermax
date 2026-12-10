import { brandColors } from '../../shared/brand';
import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { FoodChip } from '../../shared/food';
import {
  FoodRain,
  hairTones,
  Person,
  setColors,
  skinTones,
  span,
  type Drop,
} from '../../shared/film';
import { videoFormat } from '../../shared/format';
import { BeanTin, LeafBowl, TakeawayBag } from './Bags.component';
import { Calendar } from './Calendar.component';
import { Dish } from './Dish.component';
import { counterY, dishAt, handAbs, handOver, kitchenPose, person } from './kitchen-pose.utils';
import type { Add, OutShot } from './timeline.data';

type KitchenProps = { shot: OutShot; frame: number; palette: PaletteName };

function Held({ add, palette, size }: { add: Add; palette: PaletteName; size: number }) {
  return (
    <g transform={`translate(${-size / 2} ${-size / 2})`}>
      <FoodChip item={add} palette={palette} size={size} />
    </g>
  );
}

function pour(shot: OutShot): Drop[] {
  if (shot.add === undefined || shot.add.dish === 'hand') return [];
  const hand = handAbs(handOver);
  const start = shot.add.dish === 'pasta' ? shot.from + 24 : shot.from - 6;
  const count = shot.add.dish === 'pasta' ? 3 : 2;
  return Array.from({ length: count }, (_, i) => ({
    food: shot.add?.food ?? 'bean',
    family: shot.add?.family ?? 0,
    at: start + i * 7,
    x: dishAt.x - 40 + i * 40,
    from: hand.y + 40,
    land: dishAt.y - 30,
  }));
}

function holdR(shot: OutShot, c: ReturnType<typeof setColors>, palette: PaletteName) {
  if (shot.set === 'leaves') return <LeafBowl c={c} />;
  if (shot.set === 'takeaway')
    return (
      <g transform="translate(0 10)">
        <TakeawayBag scale={0.8} />
      </g>
    );
  if (shot.add?.dish === 'hand') return <Held add={shot.add} palette={palette} size={70} />;
  return undefined;
}

function holdL(shot: OutShot, palette: PaletteName) {
  if (shot.set === 'edamame')
    return <Held add={{ food: 'bean', family: 6, dish: 'bowl' }} palette={palette} size={64} />;
  if (shot.add === undefined || shot.add.dish === 'hand') return undefined;
  if (shot.add.dish === 'pasta') return <BeanTin />;
  return <Held add={shot.add} palette={palette} size={46} />;
}

export function Kitchen({ shot, frame, palette }: KitchenProps) {
  const c = setColors(palette);
  const accent = brandColors(1, palette).deep;
  const { width, height } = videoFormat;
  const look = {
    skin: skinTones[2] ?? c.soft,
    hair: hairTones[3] ?? c.ink,
    top: c.cloth(0),
    bottom: c.dark,
    hairStyle: 'long' as const,
  };
  const flip = span(frame, shot.from, shot.from + 14);
  const dish = shot.add?.dish;
  return (
    <AbsoluteFill style={{ background: c.wall }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <rect
          x={760}
          y={440}
          width={250}
          height={330}
          rx={24}
          fill={brandColors(0.7, palette).sky}
          stroke={c.wallDeep}
          strokeWidth={16}
        />
        <path d="M885 440 L885 770 M760 605 L1010 605" stroke={c.wallDeep} strokeWidth={14} />
        <rect x={0} y={960} width={width} height={10} fill={c.wallDeep} />
        <Calendar
          day={shot.day}
          prev={shot.prev}
          flip={flip}
          look={{ c, accent, x: 70, y: 440, scale: 1 }}
        />
        <Person
          x={person.x}
          y={person.y}
          scale={person.scale}
          look={look}
          pose={kitchenPose(shot.set, shot.add?.dish === 'hand')}
          holdL={holdL(shot, palette)}
          holdR={holdR(shot, c, palette)}
        />
        <rect
          x={-20}
          y={counterY}
          width={width + 40}
          height={height - counterY}
          fill={c.woodDeep}
        />
        <rect x={-20} y={counterY} width={width + 40} height={36} fill={c.wood} />
        {[60, 560].map((x) => (
          <rect
            key={x}
            x={x}
            y={counterY + 110}
            width={440}
            height={380}
            rx={20}
            fill="none"
            stroke={c.wood}
            strokeWidth={10}
          />
        ))}
        {dish === undefined || dish === 'hand' ? null : (
          <g transform={`translate(${dishAt.x} ${dishAt.y})`}>
            <Dish kind={dish} c={c} />
          </g>
        )}
        {shot.set === 'edamame' ? (
          <g transform={`translate(840 ${counterY - 190})`}>
            <TakeawayBag scale={0.9} />
          </g>
        ) : null}
      </svg>
      <FoodRain drops={pour(shot)} frame={frame} palette={palette} size={92} />
    </AbsoluteFill>
  );
}
