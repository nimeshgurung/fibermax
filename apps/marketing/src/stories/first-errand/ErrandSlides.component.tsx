import type { ComponentType } from 'react';
import { useVideoConfig } from 'remotion';
import { Caption, Scene } from '../../shared/brand';
import { Bramble, berryHeight } from './Bramble.component';
import { Burst } from './Burst.component';
import type { ErrandLayout } from './errand.constants';
import { berryX, errandLayout, finds } from './errand.constants';
import type { StillScene } from './errand-slides.data';
import { stillScenes } from './errand-slides.data';
import { EndCard } from './EndCard.component';
import { Flowers } from './Flowers.component';
import { foodGlow } from './FoodArt.component';
import { restingFood } from './food-path.utils';
import { FoodSpot } from './FoodSpot.component';
import { Landscape } from './Landscape.component';
import type { FlowerSpot } from './landscape.utils';
import { MaxFigure } from './MaxFigure.component';
import { StickerTray } from './StickerTray.component';

function HeldFood({ scene, layout }: { scene: StillScene; layout: ErrandLayout }) {
  if (!scene.held) return null;
  const size = scene.held === 'berries' ? 200 : 230;
  const screenX = scene.maxX - scene.cam;
  const side = screenX > layout.width / 2 ? -1 : 1;
  const x = screenX + side * layout.maxSize * 0.3;
  const y = layout.groundY - scene.lift - layout.maxSize * 0.86 - size * 0.2;
  return (
    <>
      <Burst layout={layout} x={x} y={y} age={5} reach={0.55} color={foodGlow(scene.held)} />
      <FoodSpot kind={scene.held} x={x} y={y} size={size} rotate={-10} />
    </>
  );
}

function SpottedFood({ scene, layout }: { scene: StillScene; layout: ErrandLayout }) {
  const find = finds.find((item) => item.kind === scene.spotted);
  if (!find) return null;
  const food = restingFood(find, 0, layout);
  return <FoodSpot kind={find.kind} x={food.x - scene.cam} y={food.y} size={food.size} />;
}

function BerryBranch({ scene, layout }: { scene: StillScene; layout: ErrandLayout }) {
  if (berryX !== scene.maxX) return null;
  const x = berryX - scene.cam;
  return (
    <>
      <Bramble layout={layout} x={x} sway={0} progress={scene.progress} />
      {scene.berryHanging ? (
        <FoodSpot kind="berries" x={x} y={berryHeight(layout)} size={210} />
      ) : null}
    </>
  );
}

const upright = { scaleX: 1, scaleY: 1, rotate: 0 } as const;
const slumped = { scaleX: 1.04, scaleY: 0.95, rotate: -4 } as const;

function ErrandStill({ scene }: { scene: StillScene }) {
  const { width, height } = useVideoConfig();
  const layout = errandLayout(width, height);
  const bloom = (spot: FlowerSpot) => (spot.stage < scene.bloomed ? 1 : 0);
  const flowers = { layout, cam: scene.cam, progress: scene.progress, bloom };
  return (
    <Scene progress={scene.progress}>
      <Landscape
        layout={layout}
        cam={scene.cam}
        progress={scene.progress}
        homeLight={scene.homeLight}
      />
      <Flowers {...flowers} front={false} />
      <BerryBranch scene={scene} layout={layout} />
      <SpottedFood scene={scene} layout={layout} />
      <MaxFigure
        layout={layout}
        screenX={scene.maxX - scene.cam}
        lift={scene.lift}
        pose={scene.pose}
        {...(scene.pose === 'tired' ? slumped : upright)}
      />
      <Flowers {...flowers} front />
      <HeldFood scene={scene} layout={layout} />
      <StickerTray layout={layout} appear={1} filled={(index) => (index < scene.filled ? 1 : 0)} />
      <div style={{ position: 'absolute', top: layout.captionTop, left: 80, right: 80 }}>
        <Caption text={scene.caption} size="title" progress={scene.progress} />
      </div>
    </Scene>
  );
}

function makeSlide(scene: StillScene): ComponentType {
  return function ErrandSlide() {
    return <ErrandStill scene={scene} />;
  };
}

function FinalSlide() {
  const { width, height } = useVideoConfig();
  return <EndCard layout={errandLayout(width, height)} age={90} />;
}

export const errandSlides: readonly ComponentType[] = [...stillScenes.map(makeSlide), FinalSlide];
