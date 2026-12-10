import { interpolate } from 'remotion';
import { Bramble } from './Bramble.component';
import {
  bloomFrame,
  cameraBlur,
  cameraFocus,
  cameraX,
  cameraZoom,
  pop,
} from './errand-camera.utils';
import type { ErrandLayout } from './errand.constants';
import { beats, berryX, finds } from './errand.constants';
import { Flowers } from './Flowers.component';
import { berrySway, restingFood } from './food-path.utils';
import { FoodSpot } from './FoodSpot.component';
import { Landscape } from './Landscape.component';
import type { FlowerSpot } from './landscape.utils';
import { MaxFigure } from './MaxFigure.component';
import { clamp, maxState } from './max-motion.utils';

type JourneyWorldProps = {
  layout: ErrandLayout;
  frame: number;
  progress: number;
};

function WorldFoods({ layout, frame }: Omit<JourneyWorldProps, 'progress'>) {
  const cam = cameraX(frame);
  return (
    <>
      {finds
        .filter((find) => frame < find.at)
        .map((find) => {
          const food = restingFood(find, frame, layout);
          return (
            <FoodSpot
              key={find.kind}
              kind={find.kind}
              x={food.x - cam}
              y={food.y}
              size={food.size}
              rotate={food.rotate}
              glow={0.7 + 0.3 * Math.sin(frame * 0.2)}
            />
          );
        })}
    </>
  );
}

export function JourneyWorld({ layout, frame, progress }: JourneyWorldProps) {
  const cam = cameraX(frame);
  const zoom = cameraZoom(frame);
  const max = maxState(frame);
  const bloom = (spot: FlowerSpot) => pop(frame, bloomFrame(spot.x, spot.stage), 11);
  const homeLight = interpolate(frame, [beats.whipEnd, beats.proud], [0.25, 1], clamp);
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transformOrigin: `${cameraFocus(frame)}px ${layout.groundY - 260}px`,
        transform: `scale(${zoom})`,
        filter: `blur(${cameraBlur(frame)}px)`,
      }}
    >
      <Landscape layout={layout} cam={cam} progress={progress} homeLight={homeLight} />
      <Flowers layout={layout} cam={cam} front={false} progress={progress} bloom={bloom} />
      <Bramble layout={layout} x={berryX - cam} sway={berrySway(frame)} progress={progress} />
      <WorldFoods layout={layout} frame={frame} />
      <MaxFigure layout={layout} screenX={max.x - cam} {...max} />
      <Flowers layout={layout} cam={cam} front progress={progress} bloom={bloom} />
    </div>
  );
}
