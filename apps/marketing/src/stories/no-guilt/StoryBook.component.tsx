import { interpolate } from 'remotion';
import { Food } from './Food.component';
import { bookPaint } from './story-colors.utils';

type StoryBookProps = { width: number; flip: number; progress: number };

export function StoryBook({ width, flip, progress }: StoryBookProps) {
  const paint = bookPaint(progress);
  const turning = flip > 0.02 && flip < 0.98;
  const pageScale = interpolate(flip, [0, 1], [1, -1]);
  const lift = Math.sin(flip * Math.PI) * 26;
  return (
    <svg width={width} height={width * 0.72} viewBox="0 0 200 144" style={{ overflow: 'visible' }}>
      <path d="M100 18 L14 8 L10 116 L100 132 Z" fill={paint.page} />
      <path d="M100 18 L186 8 L190 116 L100 132 Z" fill={paint.page} />
      {turning ? (
        <g transform={`translate(100 0) scale(${pageScale} 1)`}>
          <path
            d={`M0 18 C30 ${8 - lift} 60 ${4 - lift} 84 ${6 - lift} L88 112 L0 128 Z`}
            fill={paint.page}
          />
        </g>
      ) : null}
      <path d="M100 24 L8 16 Q2 70 8 124 L100 140 Z" fill={paint.cover} />
      <path d="M100 24 L192 16 Q198 70 192 124 L100 140 Z" fill={paint.cover} />
      <path d="M100 24 L100 140" stroke={paint.spine} strokeWidth="8" strokeLinecap="round" />
      <rect x="30" y="54" width="44" height="6" rx="3" fill={paint.page} opacity="0.7" />
      <rect x="30" y="68" width="30" height="6" rx="3" fill={paint.page} opacity="0.5" />
      <g transform="translate(124 46)">
        <Food kind="blueberry" size={46} />
      </g>
    </svg>
  );
}
