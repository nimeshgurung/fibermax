import type { CSSProperties } from 'react';
import { plantColorCount } from '../../shared/theme';

const WEEKLY_PLANTS = 30;
const SAMPLE_PLANTS = 22;
const cells = Array.from({ length: WEEKLY_PLANTS }, (_, index) => index);

export function PlantsVisual() {
  return (
    <div className="plants">
      <div className="plants__grid" aria-hidden="true">
        {cells.map((index) => (
          <span
            key={index}
            className={index < SAMPLE_PLANTS ? 'plants__cell plants__cell--found' : 'plants__cell'}
            style={
              { '--i': index, '--cell': `var(--plant-${index % plantColorCount})` } as CSSProperties
            }
          />
        ))}
      </div>
      <p className="plants__count">
        <strong>{SAMPLE_PLANTS}</strong> of {WEEKLY_PLANTS} plants
      </p>
    </div>
  );
}
