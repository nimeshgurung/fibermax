import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { brandColors, brandFont, Mascot, Scene } from '../brand';
import { slideFormat } from '../format';
import { Colony } from '../microbes';

type EndSlideProps = { palette: PaletteName; seed: string };

export function EndSlide({ palette, seed }: EndSlideProps) {
  const color = brandColors(1, palette);
  const { width, height } = slideFormat;
  return (
    <Scene progress={1} palette={palette}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <Colony
          count={30}
          mood={1}
          palette={palette}
          box={{ x: 60, y: 520, width: width - 120, height: height - 580 }}
          keepClear={{ x: 290, y: 600, width: 500, height: 520 }}
          seed={seed}
        />
      </svg>
      <AbsoluteFill style={{ fontFamily: brandFont, alignItems: 'center', paddingTop: 150 }}>
        <div style={{ fontSize: 150, fontWeight: 900, letterSpacing: -5, color: color.ink }}>
          Fiber<span style={{ color: color.deep }}>Max</span>
        </div>
        <div style={{ marginTop: 16, fontSize: 56, fontWeight: 800, color: color.ink }}>
          Feed your microbes.
        </div>
        <div style={{ marginTop: 40 }}>
          <Mascot pose="joy" size={540} palette={palette} />
        </div>
      </AbsoluteFill>
    </Scene>
  );
}
