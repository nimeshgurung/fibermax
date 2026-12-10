import type { ErrandLayout } from './errand.constants';
import { finds } from './errand.constants';
import { paper, veil } from './errand-tone.utils';
import { FoodSticker } from './FoodSpot.component';

export const slotSize = 140;
const tilts = [-8, 6, -5, 9] as const;

export function slotCenter(layout: ErrandLayout, index: number): [number, number] {
  return [layout.width / 2 + (index - 1.5) * 178, layout.trayY];
}

type StickerTrayProps = {
  layout: ErrandLayout;
  appear: number;
  filled: (index: number) => number;
};

export function StickerTray({ layout, appear, filled }: StickerTrayProps) {
  return (
    <>
      {finds.map((find, index) => {
        const [x, y] = slotCenter(layout, index);
        const fill = filled(index);
        return (
          <div
            key={find.kind}
            style={{
              position: 'absolute',
              left: x - slotSize / 2,
              top: y - slotSize / 2,
              width: slotSize,
              height: slotSize,
              transform: `scale(${appear})`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 6,
                borderRadius: '50%',
                border: `5px dashed ${veil(paper, 0.9)}`,
                background: veil(paper, 0.28),
                backdropFilter: 'blur(10px)',
              }}
            />
            {fill > 0.001 ? (
              <div style={{ position: 'absolute', inset: 0, transform: `scale(${fill})` }}>
                <FoodSticker kind={find.kind} size={slotSize} tilt={tilts[index] ?? 0} />
              </div>
            ) : null}
          </div>
        );
      })}
    </>
  );
}
