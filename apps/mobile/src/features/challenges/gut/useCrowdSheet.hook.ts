import { drawMicrobe, foodSwatch, microbePens, parseHex, useTheme } from '@fibermax/design-system';
import type { MicrobePens } from '@fibermax/design-system';
import { Skia } from '@shopify/react-native-skia';
import type { SkCanvas, SkImage, SkRect } from '@shopify/react-native-skia';
import { useMemo } from 'react';

type Colours = Parameters<typeof foodSwatch>[0];

const crowdCell = 64;
export const crowdDrawScale = 1.2;
const KINDS = 25;
const DENSITY = 3;

const rgb = (hex: string) => {
  const [r, g, b] = parseHex(hex);
  return [r, g, b] as const;
};

function drawCell(canvas: SkCanvas, pen: MicrobePens, family: Colours, cell: number) {
  const kind = cell - 1;
  const known = kind >= 0;
  const swatch = foodSwatch(family, known ? kind : null);
  drawMicrobe(
    canvas,
    pen,
    {
      shape: known ? kind % 10 : 0,
      x: (cell + 0.5) * crowdCell * DENSITY,
      y: (crowdCell * DENSITY) / 2,
      angle: 0,
      scale: crowdDrawScale * DENSITY,
      wiggle: 1,
      alpha: 1,
    },
    { fill: rgb(swatch.microbe), line: rgb(swatch.microbeOutline) },
  );
}

export type CrowdSheet = { image: SkImage | null; rects: SkRect[] };

export function useCrowdSheet(): CrowdSheet {
  const { family } = useTheme();
  return useMemo(() => {
    const cells = KINDS + 1;
    const rects = Array.from({ length: cells }, (_, index) =>
      Skia.XYWHRect(index * crowdCell * DENSITY, 0, crowdCell * DENSITY, crowdCell * DENSITY),
    );
    const surface = Skia.Surface.Make(cells * crowdCell * DENSITY, crowdCell * DENSITY);
    if (!surface) return { image: null, rects };
    const canvas = surface.getCanvas();
    const pen = microbePens();
    for (let cell = 0; cell < cells; cell += 1) drawCell(canvas, pen, family, cell);
    surface.flush();
    return { image: surface.makeImageSnapshot(), rects };
  }, [family]);
}

export const crowdSpriteSize = crowdCell * DENSITY;
