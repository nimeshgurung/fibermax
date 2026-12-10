import { palettes } from '@fibermax/design-system/tokens';
import './top-bar.styles.css';

const SWATCHES = Object.values(palettes);

type TopBarProps = { palette: number; onPalette: (index: number) => void };

export function TopBar({ palette, onPalette }: TopBarProps) {
  return (
    <header className="top">
      <p className="wordmark">
        <img src="/mascot/idle.webp" alt="" />
        <b>
          Fiber<em>Max</em>
        </b>
      </p>
      <div className="swatches" role="group" aria-label="Colour theme">
        {SWATCHES.map((swatch, index) => (
          <button
            key={swatch.name}
            type="button"
            aria-label={swatch.label}
            title={swatch.label}
            aria-pressed={index === palette}
            style={{ '--c': swatch.swatch } as React.CSSProperties}
            onClick={() => {
              onPalette(index);
            }}
          />
        ))}
      </div>
    </header>
  );
}
