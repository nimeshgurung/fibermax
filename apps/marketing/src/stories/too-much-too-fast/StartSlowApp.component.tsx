import { stickerColors, withAlpha } from '@fibermax/design-system/tokens';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { brandFont, mascotFilter } from '../../shared/brand';
import { span, Sticker, stickerPop, useMaxPalette } from '../../shared/film';
import { floorView, Room, settle, storybookColors } from '../../shared/storybook';
import { phone, phoneScreen, sets } from './art.data';
import { advice, beats } from './timeline.data';

const LENGTH = beats.bowls - beats.app;
const SHOWN = 0.9;
const HAND = { left: 62, top: 610, below: 560 };
const HEADLINE = 9;
const PACE = 17;
const weeks = [
  { id: 'first', tone: 'yellow', height: 60, at: 23 },
  { id: 'second', tone: 'pink', height: 100, at: 27 },
  { id: 'third', tone: 'mint', height: 140, at: 31 },
] as const;

function Screen({ frame }: { frame: number }) {
  const palette = useMaxPalette();
  return (
    <div
      style={{
        position: 'absolute',
        left: phoneScreen.left * SHOWN,
        top: phoneScreen.top * SHOWN,
        width: phoneScreen.width * SHOWN,
        height: phoneScreen.height * SHOWN,
        borderRadius: phoneScreen.corner * SHOWN,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 26,
        paddingTop: 104,
      }}
    >
      <div
        style={{
          fontFamily: brandFont,
          fontWeight: 900,
          fontSize: 44,
          color: storybookColors.cobalt,
        }}
      >
        FiberMax
      </div>
      <Img
        src={staticFile('films/narrator/idle.webp')}
        style={{ width: 270, height: 270, filter: mascotFilter(palette) }}
      />
      <Sticker tone="lilac" turn={-3} frame={frame} window={[HEADLINE, LENGTH + 20]}>
        {advice.headline}
      </Sticker>
      <Sticker tone="mint" look="pill" turn={2} frame={frame} window={[PACE, LENGTH + 20]}>
        {advice.pace}
      </Sticker>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 18, height: 150, marginTop: 34 }}>
        {weeks.map((week) => (
          <div
            key={week.id}
            style={{
              width: 74,
              height: week.height * stickerPop(frame, week.at),
              borderRadius: 16,
              background: stickerColors[week.tone],
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function StartSlowApp({ frame }: { frame: number }) {
  const up = span(frame, 0, 12, settle);
  return (
    <>
      <AbsoluteFill style={{ filter: 'blur(16px)', transform: 'scale(1.08)' }}>
        <Room view={floorView(1, 690)} {...sets.sofa}>
          {null}
        </Room>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: withAlpha(storybookColors.dusk, 0.22) }} />
      <div
        style={{
          position: 'absolute',
          left: HAND.left,
          top: HAND.top + HAND.below * (1 - up),
          width: phone.w * SHOWN,
          height: phone.h * SHOWN,
          transformOrigin: '50% 100%',
          transform: `rotate(${-5 * (1 - up)}deg)`,
        }}
      >
        <Img src={phone.src} style={{ width: phone.w * SHOWN, height: phone.h * SHOWN }} />
        <Screen frame={frame} />
      </div>
    </>
  );
}
