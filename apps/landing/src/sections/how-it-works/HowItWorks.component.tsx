import { useEffect, useRef } from 'react';
import { drawGlyph } from '../../shared/colony';

const steps = [
  { kind: 0, title: 'Tell Max what you ate.', line: 'Say it, or snap a photo of your plate.' },
  { kind: 7, title: 'He works out the fibre.', line: 'Every plant counts toward 30 g a day.' },
  { kind: 13, title: 'Your gut fills with life.', line: 'More fibre feeds more microbes.' },
] as const;

function Glyph({ kind }: { kind: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (canvasRef.current) drawGlyph(canvasRef.current, kind);
  }, [kind]);
  return <canvas ref={canvasRef} aria-hidden="true" />;
}

export function HowItWorks() {
  return (
    <section className="story" aria-labelledby="how-title">
      <h2 id="how-title">How it works</h2>
      <ul>
        {steps.map((step) => (
          <li key={step.kind}>
            <Glyph kind={step.kind} />
            <span>
              <b>{step.title}</b> {step.line}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
