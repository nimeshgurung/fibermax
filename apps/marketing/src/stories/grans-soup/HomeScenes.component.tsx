import { span, Sticker } from '../../shared/film';
import { floorView, settle, steady, viewBetween } from '../../shared/storybook';
import { Tableau, TinyMax, Wisps } from '../../shared/two-tables';
import { ade, fronts, gran, sets } from './art.data';
import { beats, soupName, TABLE_PUSH } from './timeline.data';

const COOK_LENGTH = beats.pour - beats.cook;
const TABLE_LENGTH = beats.end - beats.table;
const TASTE = 64;
const STILL_FACE = 0.002;

const POT_STEAM = { x: 660, y: 1380 };
const BOWL_STEAM = { x: 606, y: 1352 };
const CLOSE_TO_THE_BOWL = { x: 760, y: 1116, zoom: 1.2 };
const BY_THE_BREAD = { x: 985, y: 1520, size: 150 };
const PILL = { left: 600, top: 1500 };

export function NoodlesAlone({ frame }: { frame: number }) {
  return (
    <Tableau
      view={viewBetween(floorView(0.92), floorView(0.97), span(frame, 0, beats.lonely, steady))}
      {...sets.flat}
      frame={frame}
      actors={[
        {
          id: 'ade',
          breath: 0.004,
          poses: [
            { art: ade.noodles, from: 0 },
            { art: ade.slurp, from: 34 },
          ],
        },
      ]}
    />
  );
}

export function Cooking({ frame }: { frame: number }) {
  return (
    <>
      <Tableau
        view={viewBetween(
          floorView(0.94, 700),
          floorView(0.99, 720),
          span(frame, 0, COOK_LENGTH, steady),
        )}
        {...sets.cook}
        frame={frame}
        actors={[
          {
            id: 'ade',
            breath: STILL_FACE,
            poses: [
              { art: ade.stir, from: 0 },
              { art: ade.taste, from: TASTE, fade: 4 },
            ],
          },
          {
            id: 'gran',
            breath: 0,
            poses: [
              { art: gran.lentils, from: 0 },
              { art: gran.laugh, from: 22 },
              { art: gran.lentils, from: 74 },
              { art: gran.laugh, from: 100 },
            ],
          },
        ]}
        front={[
          { art: fronts.cook, from: 0 },
          { art: fronts.cookTaste, from: TASTE, fade: 1 },
        ]}
      >
        <Wisps x={POT_STEAM.x} y={POT_STEAM.y} frame={frame} strength={0.7} reach={210} />
      </Tableau>
      <div style={{ position: 'absolute', ...PILL }}>
        <Sticker tone="mint" look="pill" turn={-3} frame={frame} window={[40, COOK_LENGTH - 2]}>
          {soupName}
        </Sticker>
      </div>
    </>
  );
}

export function SetTable({ frame }: { frame: number }) {
  return (
    <Tableau
      view={viewBetween(
        floorView(0.93, 640),
        CLOSE_TO_THE_BOWL,
        span(frame, TABLE_PUSH, TABLE_PUSH + 30, settle),
      )}
      {...sets.table}
      frame={frame}
      actors={[
        {
          id: 'ade',
          breath: STILL_FACE,
          poses: [
            { art: ade.smile, from: 0 },
            { art: ade.savour, from: 28 },
            { art: ade.smile, from: 84 },
            { art: ade.savour, from: 134 },
          ],
        },
        {
          id: 'gran',
          breath: 0,
          poses: [
            { art: gran.smile, from: 0 },
            { art: gran.wave, from: 44 },
            { art: gran.smile, from: 118 },
          ],
        },
      ]}
      front={[{ art: fronts.table, from: 0 }]}
    >
      <Wisps x={BOWL_STEAM.x} y={BOWL_STEAM.y} frame={frame} strength={0.6} reach={150} />
      {frame < TABLE_LENGTH ? (
        <TinyMax frame={frame} lands={TABLE_PUSH + 14} spot={BY_THE_BREAD} />
      ) : null}
    </Tableau>
  );
}
