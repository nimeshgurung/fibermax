import { loadFont as loadPen } from '@remotion/google-fonts/Caveat';
import { loadFont as loadMarker } from '@remotion/google-fonts/PermanentMarker';
import { span } from '../../shared/film';
import { Overlay } from '../../shared/storybook';

const hands = {
  marker: {
    font: loadMarker('normal', { weights: ['400'], subsets: ['latin'] }).fontFamily,
    weight: 400,
  },
  pen: {
    font: loadPen('normal', { weights: ['700'], subsets: ['latin'] }).fontFamily,
    weight: 700,
  },
};

export type NotePaper = {
  x: number;
  y: number;
  width: number;
  turn: number;
  size: number;
  hand: keyof typeof hands;
};

type FridgeNoteProps = {
  lines: readonly string[];
  paper: NotePaper;
  ink: string;
  writing: { frame: number; from: number };
};

const STROKE = 7;

export function FridgeNote({ lines, paper, ink, writing }: FridgeNoteProps) {
  return (
    <Overlay>
      <div
        aria-label={lines.join(' ')}
        style={{
          position: 'absolute',
          left: paper.x - paper.width / 2,
          top: paper.y,
          width: paper.width,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `translateY(-50%) rotate(${paper.turn}deg)`,
          fontFamily: hands[paper.hand].font,
          fontWeight: hands[paper.hand].weight,
          fontSize: paper.size,
          lineHeight: 0.9,
          color: ink,
        }}
      >
        {lines.map((line, order) => {
          const from = writing.from + order * STROKE;
          const shown = span(writing.frame, from, from + STROKE);
          return (
            <div key={line} style={{ clipPath: `inset(-20% ${(1 - shown) * 100}% -20% 0)` }}>
              {line}
            </div>
          );
        })}
      </div>
    </Overlay>
  );
}
