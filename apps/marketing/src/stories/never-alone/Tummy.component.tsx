import { AbsoluteFill, Img, staticFile } from 'remotion';
import { span, Stage } from '../../shared/film';
import { beats } from './timeline.data';

export const tummySpot = { x: 540, y: 790 };

export function Tummy({ frame }: { frame: number }) {
  const push = span(frame, beats.tummy, beats.dive[1], (t) => 0.35 * t + 0.65 * t * t);
  const blur = span(frame, beats.dive[0] - 6, beats.dive[1]) * 5;
  return (
    <AbsoluteFill style={{ filter: blur > 0.1 ? `blur(${blur}px)` : undefined }}>
      <Stage
        shot={{ x: 540, y: 1000 + push * 120, zoom: 1.04 + push * 1.3 }}
        frame={frame}
        shake={0.8}
      >
        <Img
          src={staticFile('films/never-alone/tummy.jpg')}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        />
      </Stage>
    </AbsoluteFill>
  );
}
