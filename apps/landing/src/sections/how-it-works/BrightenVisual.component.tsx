import type { CSSProperties } from 'react';
import { Mascot } from '../../shared/mascot';
import { moodVars } from '../../shared/theme';

const moments = [
  { grams: 0, pose: 'tired' },
  { grams: 15, pose: 'idle' },
  { grams: 30, pose: 'joy' },
] as const;

const GOAL_GRAMS = 30;

export function BrightenVisual() {
  return (
    <div className="brighten">
      {moments.map(({ grams, pose }) => (
        <figure
          key={grams}
          className="brighten__day"
          style={moodVars(grams / GOAL_GRAMS) as CSSProperties}
        >
          <div className="brighten__hill" />
          <Mascot pose={pose} className="brighten__max" />
          <figcaption className="brighten__grams">{grams} g</figcaption>
        </figure>
      ))}
    </div>
  );
}
