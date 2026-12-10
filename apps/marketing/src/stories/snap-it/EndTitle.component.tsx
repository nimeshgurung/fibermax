import { Caption } from '../../shared/brand';

type EndTitleProps = {
  reveal: number;
  lineReveal: number;
};

const endLine = 'Snap it. Feed Max.';

export function EndTitle({ reveal, lineReveal }: EndTitleProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
      <div style={{ opacity: reveal, transform: `translateY(${(1 - reveal) * 50}px)` }}>
        <Caption text="FiberMax" size="hero" />
      </div>
      <div style={{ opacity: lineReveal, transform: `translateY(${(1 - lineReveal) * 30}px)` }}>
        <Caption text={endLine} size="line" />
      </div>
    </div>
  );
}
