import { Phone } from './Phone.component';
import { useScene } from './useScene.hook';
import './hero.styles.css';
import './phone.styles.css';
import './sheet.styles.css';

export function Hero() {
  const { bind, goal, feed, poke } = useScene();
  return (
    <section className="hero" ref={bind('hero')} aria-labelledby="hero-title">
      <div className="garden" aria-hidden="true">
        <i className="glow g1" />
        <i className="glow g2" />
        <i className="glow g3" />
        <canvas ref={bind('garden')} />
      </div>
      <div className="page">
        <aside className="brief" ref={bind('brief')}>
          <div className="mark">
            <img src="/mascot/idle.webp" alt="" />
            <h1 id="hero-title">
              Fiber<em>Max</em>
            </h1>
          </div>
          <p className="lead">
            Your gut is a crowd of microbes, and Max, your gut mascot, stands in the middle of it.
          </p>
          <p>
            Every plant you eat feeds them. Press Feed Max on the phone and watch new microbes move
            in.
          </p>
          <p className="note">Fibre figures are estimates. Not medical advice.</p>
        </aside>
        <p className="cap" ref={bind('cap')}>
          <b>This page is Max’s gut, zoomed out.</b>
          Feed Max on the phone and his microbes spill out here. The more fibre, the brighter it
          gets.
        </p>
        <Phone bind={bind} goal={goal} onFeed={feed} onPoke={poke} />
      </div>
    </section>
  );
}
