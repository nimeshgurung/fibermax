export const crayon = 'url(#bedtime-crayon)';

export function CrayonFilters() {
  return (
    <svg width={0} height={0} style={{ position: 'absolute' }}>
      <defs>
        <filter id="bedtime-crayon" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves={2}
            seed={4}
            result="wobble"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="wobble"
            scale={9}
            xChannelSelector="R"
            yChannelSelector="G"
            result="moved"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves={1}
            seed={9}
            result="grain"
          />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.45"
            result="mask"
          />
          <feComposite in="moved" in2="mask" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}
