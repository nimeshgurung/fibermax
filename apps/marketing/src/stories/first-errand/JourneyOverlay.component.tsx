import { interpolate } from 'remotion';
import { Caption } from '../../shared/brand';
import { Burst } from './Burst.component';
import { cameraX, pop } from './errand-camera.utils';
import type { ErrandLayout } from './errand.constants';
import { beats, finds } from './errand.constants';
import { flyingFood, restingFood } from './food-path.utils';
import { foodGlow } from './FoodArt.component';
import { FoodSpot } from './FoodSpot.component';
import { clamp } from './max-motion.utils';
import { StickerTray } from './StickerTray.component';

type OverlayProps = {
  layout: ErrandLayout;
  frame: number;
  progress: number;
};

function Flights({ layout, frame }: Omit<OverlayProps, 'progress'>) {
  return (
    <>
      {finds.map((find, index) => {
        if (frame < find.at - 1 || frame > find.at + beats.flight + 2) return null;
        const rest = restingFood(find, find.at, layout);
        const start = { ...rest, x: rest.x - cameraX(find.at) };
        const food = flyingFood({ find, frame, layout, start, index });
        return (
          <div key={find.kind}>
            <Burst
              layout={layout}
              x={start.x}
              y={start.y}
              age={frame - find.at}
              color={foodGlow(find.kind)}
              reach={index === finds.length - 1 ? 1.8 : 1}
            />
            <FoodSpot
              kind={find.kind}
              x={food.x}
              y={food.y}
              size={food.size}
              rotate={food.rotate}
              glow={1 - (frame - find.at) / beats.flight}
            />
          </div>
        );
      })}
    </>
  );
}

function TimedCaption({
  layout,
  frame,
  progress,
  text,
  from,
  to,
}: OverlayProps & { text: string; from: number; to: number }) {
  const show = interpolate(frame, [from, from + 10, to - 8, to], [0, 1, 1, 0], clamp);
  if (show <= 0) return null;
  const rise = pop(frame, from, 16);
  return (
    <div
      style={{
        position: 'absolute',
        top: layout.captionTop,
        left: 80,
        right: 80,
        opacity: show,
        transform: `translateY(${(1 - rise) * 40}px)`,
      }}
    >
      <Caption text={text} size="title" progress={progress} />
    </div>
  );
}

export function JourneyOverlay({ layout, frame, progress }: OverlayProps) {
  const trayIn = pop(frame, 84, 14);
  return (
    <>
      <Flights layout={layout} frame={frame} />
      <StickerTray
        layout={layout}
        appear={trayIn}
        filled={(index) => {
          const find = finds[index];
          return find ? pop(frame, find.at + beats.flight - 2, 9) : 0;
        }}
      />
      <TimedCaption
        layout={layout}
        frame={frame}
        progress={progress}
        text="Max's first errand."
        from={14}
        to={80}
      />
      <TimedCaption
        layout={layout}
        frame={frame}
        progress={progress}
        text="Home, all by himself."
        from={beats.proud + 4}
        to={beats.endCard + 6}
      />
    </>
  );
}
