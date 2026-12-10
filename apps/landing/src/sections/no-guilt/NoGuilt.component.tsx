import { Mascot } from '../../shared/mascot';
import { useReveal } from '../../shared/reveal';
import './no-guilt.styles.css';

export function NoGuilt() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="no-guilt" aria-labelledby="no-guilt-title" data-reveal>
      <p className="no-guilt__busy">Some days get busy.</p>
      <div className="no-guilt__scene">
        <p className="no-guilt__bubble">A handful? A feast!</p>
        <Mascot
          pose="joy"
          className="no-guilt__max mascot--bob"
          label="Max, happy with a handful"
        />
      </div>
      <h2 id="no-guilt-title" className="section-title no-guilt__title">
        Any amount counts.
      </h2>
    </section>
  );
}
