import type { ReactNode } from 'react';
import { useReveal } from '../../shared/reveal';

type BeatProps = {
  step: number;
  title: string;
  line: string;
  children: ReactNode;
};

export function Beat({ step, title, line, children }: BeatProps) {
  const ref = useReveal<HTMLElement>();
  return (
    <article ref={ref} className="beat" data-reveal>
      <div className="beat__visual">{children}</div>
      <p className="beat__step" aria-hidden="true">
        {step}
      </p>
      <h3 className="beat__title">{title}</h3>
      <p className="beat__line">{line}</p>
    </article>
  );
}
