import { familyColors, palettes, type PaletteName } from '@fibermax/design-system/tokens';
import type { CSSProperties, ReactNode } from 'react';
import { Mascot } from '../../shared/brand';
import { Microbe } from '../../shared/microbes';
import { room } from './bedtime-colors.utils';
import { crayon } from './CrayonFilters.component';

const PAGE_W = 330;
const PAGE_H = 270;

type PictureBookProps = { centre: { x: number; y: number }; open: number; palette: PaletteName };

const pageStyle: CSSProperties = {
  position: 'absolute',
  top: 0,
  width: PAGE_W,
  height: PAGE_H,
  borderRadius: 14,
  overflow: 'hidden',
  boxShadow: `0 10px 24px ${room.shadow}`,
};

function Scribbles({ rows }: { rows: number }) {
  return (
    <svg width={PAGE_W} height={PAGE_H} style={{ position: 'absolute', inset: 0, filter: crayon }}>
      {Array.from({ length: rows }, (_, i) => 40 + i * 36).map((y) => (
        <path
          key={y}
          d={`M36 ${y} q24 -10 48 0 t48 0 t48 0 t48 0 t48 0`}
          fill="none"
          stroke={room.crayon}
          strokeWidth={5}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

function RightPage({ palette }: { palette: PaletteName }) {
  const { families } = familyColors(palettes[palette], 1);
  return (
    <div style={{ ...pageStyle, left: PAGE_W, background: room.paper }}>
      <svg
        width={PAGE_W}
        height={PAGE_H}
        style={{ position: 'absolute', inset: 0, filter: crayon }}
      >
        {[50, 110, 220, 280].map((x, i) => (
          <Microbe
            key={x}
            shape={i * 3}
            x={x}
            y={60 + (i % 2) * 30}
            angle={i * 40}
            scale={2.6}
            fill={families[i]?.microbe ?? room.crayon}
            outline={families[i]?.microbeOutline ?? room.crayon}
          />
        ))}
      </svg>
      <div style={{ position: 'absolute', left: 85, top: 90, filter: crayon }}>
        <Mascot pose="joy" size={170} palette={palette} />
      </div>
    </div>
  );
}

function Flap({ turn, children }: { turn: number; children: ReactNode }) {
  return (
    <div
      style={{
        ...pageStyle,
        left: PAGE_W,
        transform: `perspective(1400px) rotateY(${-turn}deg)`,
        transformOrigin: 'left center',
      }}
    >
      <div
        style={{ position: 'absolute', inset: 0, transform: turn > 90 ? 'scaleX(-1)' : undefined }}
      >
        {children}
      </div>
    </div>
  );
}

export function PictureBook({ centre, open, palette }: PictureBookProps) {
  const turn = open * 180;
  return (
    <div
      style={{
        position: 'absolute',
        left: centre.x - PAGE_W,
        top: centre.y - PAGE_H / 2,
        width: PAGE_W * 2,
        height: PAGE_H,
      }}
    >
      <RightPage palette={palette} />
      <Flap turn={turn}>
        {turn <= 90 ? (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: room.curtain,
              border: `10px solid ${room.curtainDeep}`,
              borderRadius: 14,
            }}
          >
            <div style={{ position: 'absolute', left: 60, top: 40, filter: crayon }}>
              <Mascot pose="idle" size={190} palette={palette} />
            </div>
          </div>
        ) : (
          <div style={{ position: 'absolute', inset: 0, background: room.paper }}>
            <Scribbles rows={6} />
          </div>
        )}
      </Flap>
    </div>
  );
}
