import { fixedColors, withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { assertShortCopy, brandColors, brandFont, Scene } from '../brand';
import { slideFrameFor } from '../format';
import { colonyAt, moodAt, stepLabel, stepPose } from './carousel-look.utils';
import type { SlideSpec } from './carousel.types';
import { ColonyFooter } from './ColonyFooter.component';
import { SlideVisual } from './SlideVisual.component';

const keepGramsTogether = (text: string) => text.replace(/(\d) g\b/g, '$1\u00a0g');

type FactSlideProps = {
  spec: SlideSpec;
  index: number;
  total: number;
  palette: PaletteName;
  seed: string;
};

function StepLabel({ text, colour }: { text: string; colour: string }) {
  return (
    <span
      style={{
        padding: '12px 28px',
        borderRadius: 999,
        background: fixedColors.white,
        color: colour,
        fontSize: 30,
        fontWeight: 800,
        letterSpacing: 2,
        textTransform: 'uppercase',
      }}
    >
      {text}
    </span>
  );
}

export function FactSlide({ spec, index, total, palette, seed }: FactSlideProps) {
  const mood = moodAt(index, total, spec.step);
  const color = brandColors(mood, palette);
  const frame = slideFrameFor(useVideoConfig().height);
  return (
    <Scene progress={mood} palette={palette}>
      <ColonyFooter
        frame={frame}
        palette={palette}
        mood={mood}
        look={{
          count: colonyAt(mood),
          seed,
          pose: stepPose(spec.step),
          hero: spec.visual === undefined,
        }}
      />
      <AbsoluteFill
        style={{
          fontFamily: brandFont,
          alignItems: 'center',
          textAlign: 'center',
          padding: `${frame.top}px 80px ${frame.height - frame.contentBottom}px`,
          gap: 28,
        }}
      >
        <StepLabel text={stepLabel[spec.step]} colour={color.deep} />
        <h1
          style={{
            margin: 0,
            fontSize: frame.headline,
            fontWeight: 900,
            lineHeight: 1.02,
            letterSpacing: -2.5,
            color: color.ink,
            textWrap: 'balance',
          }}
        >
          {keepGramsTogether(assertShortCopy(spec.headline))}
        </h1>
        {spec.line ? (
          <p
            style={{
              margin: 0,
              fontSize: 46,
              fontWeight: 700,
              lineHeight: 1.2,
              color: withAlpha(color.ink, 0.68),
              textWrap: 'balance',
            }}
          >
            {keepGramsTogether(assertShortCopy(spec.line))}
          </p>
        ) : null}
        {spec.visual ? (
          <div
            style={{
              flex: 1,
              alignSelf: 'stretch',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'left',
            }}
          >
            <SlideVisual visual={spec.visual} palette={palette} mood={mood} />
          </div>
        ) : null}
      </AbsoluteFill>
    </Scene>
  );
}
