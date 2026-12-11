import { AbsoluteFill } from 'remotion';
import { brandFont } from '../brand';
import { span, StickerCaption, stickerPop } from '../film';
import { storybookColors } from '../storybook';
import { MaxMoves } from './MaxMoves.component';

type StickerEndProps = { frame: number; length: number; lines: readonly string[] };

const HOST = { x: 540, y: 1400, size: 540 };
const PAGE_IN = 6;
const NAME = { at: 24, top: 1456, size: 128 };

export function StickerEnd({ frame, length, lines }: StickerEndProps) {
  return (
    <AbsoluteFill style={{ background: storybookColors.page, opacity: span(frame, 0, PAGE_IN) }}>
      <StickerCaption
        lines={lines}
        frame={frame}
        window={[10, length + 20]}
        tones={['lilac', 'mint']}
        top={lines.length > 1 ? 340 : 400}
      />
      <div style={{ opacity: span(frame, PAGE_IN - 3, PAGE_IN + 1) }}>
        <MaxMoves
          cues={[
            [0, 'idle'],
            [14, 'cheer'],
          ]}
          frame={frame}
          at={HOST}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: NAME.top,
          textAlign: 'center',
          fontFamily: brandFont,
          fontWeight: 900,
          fontSize: NAME.size,
          letterSpacing: -NAME.size * 0.03,
          lineHeight: 1,
          color: storybookColors.cobalt,
          opacity: span(frame, NAME.at, NAME.at + 5),
          transform: `scale(${0.7 + 0.3 * stickerPop(frame, NAME.at)})`,
        }}
      >
        FiberMax
      </div>
    </AbsoluteFill>
  );
}
