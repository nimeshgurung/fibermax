import { fixedColors } from '@fibermax/design-system/tokens';
import type { ReactNode } from 'react';
import { Caption, Scene } from '../../shared/brand';
import { EndTitle } from './EndTitle.component';
import { FoodConfetti } from './FoodConfetti.component';
import { GramCounter } from './GramCounter.component';
import { MaxActor } from './MaxActor.component';
import type { MaxPose } from './MaxActor.component';
import { MealPhoto } from './MealPhoto.component';
import { MealSticker, StickerSlot } from './MealSticker.component';
import { beanPlate, lentilPlate } from './meals.data';
import { placedAt } from './motion.utils';
import { Viewfinder } from './Viewfinder.component';

type SlideProps = {
  progress: number;
  caption?: { text: string; y: number; light?: boolean };
  children: ReactNode;
};

function Slide({ progress, caption, children }: SlideProps) {
  return (
    <Scene progress={progress}>
      {children}
      {caption ? (
        <div style={{ ...placedAt(540, caption.y), width: 960 }}>
          <Caption
            text={caption.text}
            size="title"
            progress={progress}
            style={caption.light ? { color: fixedColors.white } : undefined}
          />
        </div>
      ) : null}
    </Scene>
  );
}

const still = { squash: 0, rotate: 0, x: 540 } as const;

function Max({
  progress,
  ...pose
}: Omit<MaxPose, 'squash' | 'rotate' | 'x'> & { progress: number }) {
  return <MaxActor {...still} {...pose} progress={progress} />;
}

export function HungrySlide() {
  return (
    <Slide progress={0} caption={{ text: 'Max is hungry.', y: 690 }}>
      <Max pose="tired" y={340} size={540} progress={0} />
      <div style={placedAt(540, 1060)}>
        <MealPhoto meal={lentilPlate} size={560} shape="plate" />
      </div>
    </Slide>
  );
}

export function SnapSlide() {
  return (
    <Slide progress={0} caption={{ text: 'Snap your plate.', y: 190, light: true }}>
      <div style={placedAt(540, 740)}>
        <MealPhoto meal={lentilPlate} size={650} shape="plate" />
      </div>
      <div style={placedAt(540, 740)}>
        <Viewfinder size={710} reveal={1} dim={1} flash={0} press={0.7} />
      </div>
    </Slide>
  );
}

export function StickerSlide() {
  return (
    <Slide progress={0.05} caption={{ text: 'It becomes a sticker.', y: 170 }}>
      <div style={{ ...placedAt(500, 840, 'scale(0.9)'), opacity: 0.85 }}>
        <MealPhoto meal={lentilPlate} size={700} shape="photo" />
        <div style={{ position: 'absolute', inset: 0 }}>
          <StickerSlot meal={lentilPlate} size={700} />
        </div>
      </div>
      <div style={placedAt(600, 640, 'rotate(-9deg) scale(0.95)')}>
        <MealSticker meal={lentilPlate} size={700} lift={1} sheen={0.45} />
      </div>
    </Slide>
  );
}

const flightTrail = [
  { x: 860, y: 1000, scale: 0.5, opacity: 0.08, rotate: -6 },
  { x: 820, y: 860, scale: 0.44, opacity: 0.18, rotate: 2 },
  { x: 700, y: 700, scale: 0.36, opacity: 1, rotate: 16 },
];

export function FlightSlide() {
  return (
    <Slide progress={0.12} caption={{ text: 'Straight to Max.', y: 1250 }}>
      <Max pose="open" y={340} size={560} progress={0.12} />
      {flightTrail.map((ghost) => (
        <div
          key={ghost.y}
          style={{
            ...placedAt(ghost.x, ghost.y, `rotate(${ghost.rotate}deg) scale(${ghost.scale})`),
            opacity: ghost.opacity,
          }}
        >
          <MealSticker meal={beanPlate} size={700} lift={1} />
        </div>
      ))}
    </Slide>
  );
}

export function GlowSlide() {
  return (
    <Slide progress={1} caption={{ text: 'Max is glowing.', y: 1220 }}>
      <Max pose="joy" y={440} size={640} progress={1} />
      <FoodConfetti origin={{ x: 540, y: 460 }} elapsed={13} count={30} power={1.25} seed="slide" />
      <div style={placedAt(540, 990)}>
        <GramCounter grams={30} progress={1} />
      </div>
    </Slide>
  );
}

export function EndSlide() {
  return (
    <Slide progress={1}>
      <Max pose="joy" y={400} size={620} progress={1} />
      <div style={placedAt(540, 890)}>
        <EndTitle reveal={1} lineReveal={1} />
      </div>
      <div style={placedAt(230, 1170, 'rotate(-12deg)')}>
        <MealSticker meal={lentilPlate} size={330} lift={1} />
      </div>
      <div style={placedAt(860, 1160, 'rotate(10deg)')}>
        <MealSticker meal={beanPlate} size={330} lift={1} />
      </div>
    </Slide>
  );
}
