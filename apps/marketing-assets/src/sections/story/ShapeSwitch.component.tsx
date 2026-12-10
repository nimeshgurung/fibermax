import type { SlideShape } from '../../shared/catalogue';

const options: readonly { shape: SlideShape; label: string; detail: string }[] = [
  { shape: 'tall', label: '9:16', detail: 'TikTok, Reels, Stories' },
  { shape: 'slide', label: '4:5', detail: 'Instagram feed' },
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
          <strong>{option.label}</strong>
          <span>{option.detail}</span>
        </button>
      ))}
    </div>
  );
}
