import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { brandColors } from '../../shared/brand';
import { stage, storyPalette } from './stage.constants';

const left = stage.jarX - stage.jarHalfWidth;
const right = stage.jarX + stage.jarHalfWidth;
const neckLeft = stage.jarX - stage.neckHalfWidth;
const neckRight = stage.jarX + stage.neckHalfWidth;
const shoulder = stage.bodyTop + 80;
const corner = stage.cornerRadius;
const bottom = stage.ground;

const jarOutline = [
  `M${neckLeft} ${stage.neckTop}`,
  `L${neckRight} ${stage.neckTop}`,
  `L${neckRight} ${stage.bodyTop - 14}`,
  `C${neckRight} ${stage.bodyTop + 10} ${right} ${stage.bodyTop + 14} ${right} ${shoulder}`,
  `L${right} ${bottom - corner}`,
  `Q${right} ${bottom} ${right - corner} ${bottom}`,
  `L${left + corner} ${bottom}`,
  `Q${left} ${bottom} ${left} ${bottom - corner}`,
  `L${left} ${shoulder}`,
  `C${left} ${stage.bodyTop + 14} ${neckLeft} ${stage.bodyTop + 10} ${neckLeft} ${stage.bodyTop - 14}`,
  'Z',
].join(' ');

const white = fixedColors.white;

type JarProps = { progress: number };

export function JarBack({ progress }: JarProps) {
  const color = brandColors(progress, storyPalette);
  return (
    <g>
      <path d={jarOutline} fill={withAlpha(white, 0.34)} />
      <path d={jarOutline} fill={withAlpha(color.soft, 0.4)} />
      <ellipse
        cx={stage.jarX}
        cy={stage.neckTop + 4}
        rx={stage.neckHalfWidth - 6}
        ry={18}
        fill={withAlpha(color.deep, 0.1)}
      />
    </g>
  );
}

export function JarFront({ progress }: JarProps) {
  const color = brandColors(progress, storyPalette);
  return (
    <g>
      <path d={jarOutline} fill={withAlpha(white, 0.1)} />
      <path d={jarOutline} fill="none" stroke={withAlpha(color.deep, 0.28)} strokeWidth={16} />
      <path d={jarOutline} fill="none" stroke={withAlpha(white, 0.92)} strokeWidth={8} />
      <rect
        x={left + 34}
        y={shoulder + 30}
        width={30}
        height={bottom - shoulder - 200}
        rx={15}
        fill={withAlpha(white, 0.6)}
      />
      <rect
        x={left + 80}
        y={shoulder + 40}
        width={12}
        height={180}
        rx={6}
        fill={withAlpha(white, 0.45)}
      />
      <rect
        x={right - 52}
        y={shoulder + 120}
        width={16}
        height={bottom - shoulder - 320}
        rx={8}
        fill={withAlpha(white, 0.32)}
      />
      <rect
        x={neckLeft - 22}
        y={stage.rimTop}
        width={(stage.neckHalfWidth + 22) * 2}
        height={stage.rimHeight}
        rx={stage.rimHeight / 2}
        fill={withAlpha(white, 0.55)}
        stroke={withAlpha(color.deep, 0.3)}
        strokeWidth={5}
      />
      <rect
        x={neckLeft}
        y={stage.rimTop + 10}
        width={160}
        height={10}
        rx={5}
        fill={withAlpha(white, 0.85)}
      />
    </g>
  );
}
