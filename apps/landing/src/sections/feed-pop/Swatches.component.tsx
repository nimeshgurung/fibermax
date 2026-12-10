import { palettes } from '@fibermax/design-system/tokens';
import { useState } from 'react';

const SWATCHES = Object.values(palettes);

export function Swatches({ onPaint }: { onPaint: (index: number) => void }) {
  const [chosen, setChosen] = useState(0);
  return (
    <div className="fp-swatches" role="group" aria-label="Colour theme">
      {SWATCHES.map((swatch, index) => (
        <button
          key={swatch.name}
          type="button"
          aria-label={swatch.label}
          title={swatch.label}
          aria-pressed={index === chosen}
          style={{ '--c': swatch.swatch } as React.CSSProperties}
          onClick={() => {
            setChosen(index);
            onPaint(index);
          }}
        />
      ))}
    </div>
  );
}
