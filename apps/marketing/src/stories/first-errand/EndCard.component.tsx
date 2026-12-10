import { Img, interpolate, staticFile } from 'remotion';
import { Caption, Mascot, Scene } from '../../shared/brand';
import { pop } from './errand-camera.utils';
import type { ErrandLayout } from './errand.constants';
import { paper, shadowInk, veil, vivid } from './errand-tone.utils';
import { StickerTray } from './StickerTray.component';

const cardSizes = {
  tall: { maxSize: 740, maxTop: 400, plateSize: 300, plateInset: 230, lineGap: 150 },
  square: { maxSize: 560, maxTop: 150, plateSize: 230, plateInset: 190, lineGap: 130 },
} as const;

function endCardLayout(layout: ErrandLayout) {
  const size = layout.height > 1600 ? cardSizes.tall : cardSizes.square;
  const wordTop = size.maxTop + size.maxSize * 0.96;
  return {
    ...size,
    plateX: layout.width - size.plateInset,
    plateY: size.maxTop + size.maxSize * 0.74,
    wordTop,
    lineTop: wordTop + size.lineGap,
  };
}

export function EndCard({ layout, age }: { layout: ErrandLayout; age: number }) {
  const card = endCardLayout(layout);
  const maxIn = pop(age, 0, 11);
  const plateIn = pop(age, 12, 10);
  const wordIn = pop(age, 6, 16);
  const lineIn = pop(age, 16, 16);
  const bob = Math.sin(age * 0.12) * 8;
  return (
    <Scene progress={1}>
      <div
        style={{
          position: 'absolute',
          left: layout.width / 2 - card.maxSize * 0.8,
          top: card.maxTop - card.maxSize * 0.3,
          width: card.maxSize * 1.6,
          height: card.maxSize * 1.6,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${veil(vivid('gold', 80), 0.75)} 0%, ${veil(vivid('gold', 80), 0)} 62%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: layout.width / 2 - card.maxSize / 2,
          top: card.maxTop + bob,
          transform: `scale(${0.7 + 0.3 * maxIn})`,
          transformOrigin: '50% 90%',
        }}
      >
        <Mascot pose="joy" size={card.maxSize} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: card.plateX - card.plateSize / 2,
          top: card.plateY - card.plateSize / 2,
          width: card.plateSize,
          height: card.plateSize,
          borderRadius: '50%',
          overflow: 'hidden',
          border: `${card.plateSize * 0.05}px solid ${paper}`,
          boxShadow: `0 18px 40px ${veil(shadowInk, 0.22)}`,
          opacity: interpolate(plateIn, [0, 0.2], [0, 1], { extrapolateRight: 'clamp' }),
          transform: `rotate(${interpolate(plateIn, [0, 1], [-24, 9])}deg) scale(${interpolate(plateIn, [0, 1], [1.5, 1])})`,
        }}
      >
        <Img
          src={staticFile('meals/lentils-rice-spinach.png')}
          style={{ width: '124%', height: '124%', margin: '-12%', objectFit: 'cover' }}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          top: card.wordTop,
          left: 60,
          right: 60,
          opacity: wordIn,
          transform: `translateY(${(1 - wordIn) * 40}px)`,
        }}
      >
        <Caption text="FiberMax" size="hero" />
      </div>
      <div
        style={{
          position: 'absolute',
          top: card.lineTop,
          left: 110,
          right: 110,
          opacity: lineIn,
          transform: `translateY(${(1 - lineIn) * 30}px)`,
        }}
      >
        <Caption text="Every bite of fibre brightens his world." size="line" />
      </div>
      <StickerTray layout={layout} appear={1} filled={() => 1} />
    </Scene>
  );
}
