import type { FoodGlyph } from './food-glyphs.data';

type FoodGlyphArtProps = { glyph: FoodGlyph; ink: string; cut: string; scale: number };

export function FoodGlyphArt({ glyph, ink, cut, scale }: FoodGlyphArtProps) {
  return (
    <g
      transform={`scale(${scale}) translate(-50 -50)`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {glyph.ink.map((d) => (
        <path key={d} d={d} fill={ink} />
      ))}
      {glyph.inkLines?.map((d) => (
        <path key={d} d={d} fill="none" stroke={ink} strokeWidth={7} />
      ))}
      {glyph.cut?.map((d) => (
        <path key={d} d={d} fill={cut} />
      ))}
      {glyph.cutLines?.map((d) => (
        <path key={d} d={d} fill="none" stroke={cut} strokeWidth={5} />
      ))}
    </g>
  );
}
