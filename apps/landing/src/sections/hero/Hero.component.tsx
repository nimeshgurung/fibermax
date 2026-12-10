import { appUrl } from '../../shared/links';
import { Mascot } from '../../shared/mascot';
import { heroStages } from './hero.data';
import { HeroWorld } from './HeroWorld.component';
import { useHeroProgress } from './useHeroProgress.hook';
import './hero.styles.css';

export function Hero() {
  const { ref, stage } = useHeroProgress();
  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="hero__stage">
        <HeroWorld />
        <header className="hero__bar">
          <span className="hero__wordmark">FiberMax</span>
          <a className="hero__try" href={appUrl}>
            Try it
          </a>
        </header>
        <div className="hero__captions">
          {heroStages.map((item, index) => {
            const Tag = index === 0 ? 'h1' : 'p';
            return (
              <Tag
                key={item.caption}
                id={index === 0 ? 'hero-title' : undefined}
                className="hero__caption"
                data-active={index === stage}
                aria-hidden={index !== stage}
              >
                {item.caption}
              </Tag>
            );
          })}
        </div>
        <div className="hero__max">
          {heroStages.map((item, index) => (
            <Mascot
              key={item.pose}
              pose={item.pose}
              eager
              className={index === stage ? 'hero__pose hero__pose--active' : 'hero__pose'}
              label={index === stage ? item.label : undefined}
            />
          ))}
        </div>
        <p className="hero__cue" aria-hidden="true">
          Scroll to wake Max
        </p>
      </div>
    </section>
  );
}
