import { crewIds } from './crew.data';

type Probe = (frame: number) => string;

const STEP = 3;

function sequence(markupAt: Probe, total: number, marks: ReadonlyMap<string, string>) {
  const seen: string[] = [];
  let together = 0;
  for (let frame = 0; frame < total; frame += STEP) {
    const markup = markupAt(frame);
    const showing = [...marks].filter(([, mark]) => markup.includes(mark)).map(([text]) => text);
    together = Math.max(together, showing.length);
    const [text] = showing;
    if (text && seen.at(-1) !== text) seen.push(text);
  }
  return { seen, together };
}

export function captionsTold(markupAt: Probe, total: number, lines: readonly string[]) {
  return sequence(markupAt, total, new Map(lines.map((line) => [line, `aria-label="${line}"`])));
}

export function chipsShown(markupAt: Probe, total: number, chips: readonly string[]) {
  return sequence(markupAt, total, new Map(chips.map((chip) => [chip, `>${chip}</div>`]))).seen;
}

export function crewColours(markup: string, film: string) {
  const drawn = (looks: readonly string[]) =>
    crewIds.filter((id) =>
      looks.some((look) => markup.includes(`films/${film}/${id}-${look}.webp`)),
    );
  return { dull: drawn(['grey', 'awake']), bright: drawn(['lit', 'cheer', 'queasy']) };
}

export const narrating = (markup: string) =>
  /films\/narrator\/(tired|open|idle|joy)\.webp/.test(markup);
