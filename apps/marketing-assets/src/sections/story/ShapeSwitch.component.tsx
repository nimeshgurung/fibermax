import type { SlideShape } from '../../shared/catalogue';

const options: readonly { shape: SlideShape; label: string }[] = [
  { shape: 'tall', label: '9:16' },
  { shape: 'slide', label: '4:5' },
];

type ShapeSwitchProps = { shape: SlideShape; onChange: (shape: SlideShape) => void };

export function ShapeSwitch({ shape, onChange }: ShapeSwitchProps) {
  return (
    <div className="shapes" role="group" aria-label="Carousel size">
      {options.map((option) => (
        <button
          key={option.shape}
          type="button"
          aria-pressed={option.shape === shape}
          onClick={() => {
            onChange(option.shape);
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
