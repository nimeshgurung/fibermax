import { AbsoluteFill } from 'remotion';
import { span, StickerCaption, stickerPop } from '../../shared/film';
import { storybookColors } from '../../shared/storybook';
import { MaxHost } from './MaxHost.component';
import { endLines } from './timeline.data';
import { Wordmark } from './Wordmark.component';

type EndSceneProps = { frame: number; length: number };

const HOST = { x: 540, y: 1400, size: 540 };
const NAME_AT = 24;

export function EndScene({ frame, length }: EndSceneProps) {
  const name = stickerPop(frame, NAME_AT);
  return (
    <AbsoluteFill style={{ background: storybookColors.page, opacity: span(frame, 0, 8) }}>
      <StickerCaption
        lines={endLines}
        frame={frame}
        window={[10, length + 20]}
        tones={['lilac', 'mint']}
        top={340}
      />
      <MaxHost
        steps={[
          [0, 'idle'],
          [14, 'cheer'],
        ]}
        frame={frame}
        at={HOST}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 1456,
          display: 'flex',
          justifyContent: 'center',
          opacity: span(frame, NAME_AT, NAME_AT + 5),
          transform: `scale(${0.7 + 0.3 * name})`,
        }}
      >
        <Wordmark size={128} />
      </div>
    </AbsoluteFill>
  );
}
