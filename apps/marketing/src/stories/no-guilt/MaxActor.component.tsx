import { interpolate } from 'remotion';
import { Mascot } from '../../shared/brand';
import type { StoryLayout } from './layout.utils';
import type { BookState, MaxState } from './no-guilt.types';
import { StoryBook } from './StoryBook.component';

type MaxActorProps = {
  max: MaxState;
  book: BookState;
  dusk: number;
  world: number;
  layout: StoryLayout;
};

function bookFrame(book: BookState, size: number) {
  const width = size * interpolate(book.tent, [0, 1], [0.46, 0.6]);
  const readingTop = interpolate(book.rise, [0, 1], [0.98, 0.615]);
  const top = size * interpolate(book.tent, [0, 1], [readingTop, 0.37]);
  const flyX = size * 0.95 * book.fly;
  const flyY = -size * Math.sin(book.fly * Math.PI * 0.7) * 0.45;
  return {
    width,
    left: size / 2 - width / 2 + flyX,
    top: top + flyY,
    rotate: interpolate(book.tent, [0, 1], [0, -4]) + book.fly * 220,
    opacity: book.show * (1 - book.fly ** 3),
  };
}

export function MaxActor({ max, book, dusk, world, layout }: MaxActorProps) {
  const size = layout.maxSize;
  const frame = bookFrame(book, size);
  const saturate = 1 - 0.62 * max.grey;
  const brightness = 1 - 0.06 * max.grey - 0.22 * dusk;
  return (
    <div
      style={{
        position: 'absolute',
        left: layout.centerX - size / 2,
        top: layout.groundY - size * 0.95 - max.lift,
        width: size,
        height: size,
        transformOrigin: '50% 95%',
        transform: `rotate(${max.tilt}deg) scale(${1 + max.squash * 0.7}, ${1 - max.squash})`,
      }}
    >
      <div style={{ filter: `saturate(${saturate}) brightness(${brightness})` }}>
        <Mascot pose={max.pose} size={size} />
      </div>
      {frame.opacity > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: frame.left,
            top: frame.top,
            opacity: frame.opacity,
            transform: `rotate(${frame.rotate}deg)`,
            filter: `brightness(${1 - 0.25 * dusk})`,
          }}
        >
          <StoryBook width={frame.width} flip={book.flip} progress={world} />
        </div>
      ) : null}
    </div>
  );
}
