import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { brandColors, brandFont, Mascot, Scene } from '../brand';
import { slideFrameFor } from '../format';
import { Colony } from '../microbes';

type EndSlideProps = { palette: PaletteName; seed: string };

export function EndSlide({ palette, seed }: EndSlideProps) {
  const color = brandColors(1, palette);
  const frame = slideFrameFor(useVideoConfig().height);
  const { width, height } = frame;
  const logoTop = frame.top + 54;
  const maxTop = logoTop + 320;
  const maxSize = frame.heroSize - 60;
  return (
    <Scene progress={1} palette={palette}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <Colony
          count={30}
          mood={1}
          palette={palette}
          box={{ x: 60, y: maxTop, width: width - 120, height: height - maxTop - 40 }}
          keepClear={{
            x: (width - maxSize) / 2 + 40,
            y: maxTop,
            width: maxSize - 80,
            height: maxSize + 20,
          }}
          seed={seed}
        />
      </svg>
      <AbsoluteFill style={{ fontFamily: brandFont, alignItems: 'center', paddingTop: logoTop }}>
        <div style={{ fontSize: 150, fontWeight: 900, letterSpacing: -5, color: color.ink }}>
          Fiber<span style={{ color: color.deep }}>Max</span>
        </div>
        <div style={{ marginTop: 16, fontSize: 56, fontWeight: 800, color: color.ink }}>
          Feed your microbes.
        </div>
        <div style={{ marginTop: 40 }}>
          <Mascot pose="joy" size={maxSize} palette={palette} />
        </div>
      </AbsoluteFill>
    </Scene>
  );
}
