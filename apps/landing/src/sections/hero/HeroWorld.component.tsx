import { flowerSpots } from './hero.data';
import { Flower } from './Flower.component';

export function HeroWorld() {
  return (
    <div className="hero-world" aria-hidden="true">
      <div className="hero-world__sun" />
      {['one', 'two'].map((name) => (
        <svg
          key={name}
          className={`hero-world__cloud hero-world__cloud--${name}`}
          viewBox="0 0 120 50"
        >
          <path d="M14 46 C 2 46 2 30 14 29 C 14 16 32 12 40 22 C 46 6 74 4 80 22 C 92 14 110 22 104 34 C 118 36 116 46 104 46 Z" />
        </svg>
      ))}
      <svg className="hero-world__hills" viewBox="0 0 1000 400" preserveAspectRatio="none">
        <path
          className="hero-world__hill-far"
          d="M0 120 C 150 40 320 30 470 90 C 610 150 760 30 1000 70 L1000 400 L0 400 Z"
        />
        <path
          className="hero-world__hill-mid"
          d="M0 210 C 200 140 400 170 540 205 C 700 245 850 150 1000 185 L1000 400 L0 400 Z"
        />
        <path
          className="hero-world__ground"
          d="M0 300 C 240 255 760 255 1000 300 L1000 400 L0 400 Z"
        />
      </svg>
      {flowerSpots.map((spot, index) => (
        <Flower key={`${spot.left}-${spot.bottom}`} index={index} {...spot} />
      ))}
    </div>
  );
}
