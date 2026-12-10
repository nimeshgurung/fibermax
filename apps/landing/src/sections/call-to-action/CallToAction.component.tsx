import { appUrl } from '../../shared/links';
import { Mascot } from '../../shared/mascot';
import { useReveal } from '../../shared/reveal';
import './call-to-action.styles.css';

export function CallToAction() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="cta" aria-labelledby="cta-title" data-reveal>
      <div className="cta__card">
        <Mascot pose="idle" className="cta__max mascot--bob" label="Max, waiting for you" />
        <h2 id="cta-title" className="section-title">
          Snap it. Feed Max.
        </h2>
        <a className="cta__button" href={appUrl}>
          Try FiberMax
        </a>
      </div>
      <footer className="cta__footer">FiberMax</footer>
    </section>
  );
}
