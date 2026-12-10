import { appUrl } from '../../shared/links';
import './call-to-action.styles.css';

export function CallToAction() {
  return (
    <section className="story cta" aria-labelledby="cta-title">
      <div className="mark">
        <img src="/mascot/idle.webp" alt="" />
        <p>
          Fiber<em>Max</em>
        </p>
      </div>
      <h2 id="cta-title" className="lead">
        Your microbes are hungry. Feed them at every meal.
      </h2>
      <a className="cta__button" href={appUrl}>
        Try FiberMax
      </a>
      <p className="note">Fibre figures are estimates. Not medical advice.</p>
    </section>
  );
}
