import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { AbsoluteFill, interpolate, useVideoConfig } from 'remotion';
import { brandColors, Caption } from '../../shared/brand';
import { BerryHandful } from './BerryHandful.component';
import { Burst } from './Burst.component';
import { FeastRing } from './FeastRing.component';
import { storyLayout } from './layout.utils';
import type { StoryLayout } from './layout.utils';
import { LittleWorld, Night } from './LittleWorld.component';
import { MaxActor } from './MaxActor.component';
import type { TableauState } from './no-guilt.types';
import { Snooze } from './Snooze.component';
import { lightInk } from './story-colors.utils';
import { WeekStrip } from './WeekStrip.component';

type TableauProps = { state: TableauState };

function Bloom({ state, layout }: { state: TableauState; layout: StoryLayout }) {
  if (state.bloom <= 0) return null;
  const radius = state.bloom * Math.hypot(layout.width, layout.height);
  return (
    <AbsoluteFill
      style={{ clipPath: `circle(${radius}px at ${layout.centerX}px ${layout.bodyY}px)` }}
    >
      <LittleWorld progress={state.bloomWorld} layout={layout} />
    </AbsoluteFill>
  );
}

function Shadow({ lift, layout }: { lift: number; layout: StoryLayout }) {
  const spread = interpolate(lift, [0, layout.maxSize * 0.4], [1, 0.55], {
    extrapolateRight: 'clamp',
  });
  const width = layout.maxSize * 0.5 * spread;
  return (
    <div
      style={{
        position: 'absolute',
        left: layout.centerX - width / 2,
        top: layout.groundY - layout.unit * 16,
        width,
        height: layout.unit * 34,
        borderRadius: 999,
        background: withAlpha(fixedColors.black, 0.16 * spread),
        filter: `blur(${layout.unit * 8}px)`,
      }}
    />
  );
}

function Captions({ state, layout }: { state: TableauState; layout: StoryLayout }) {
  const hasBrand = state.brand > 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: 80,
        right: 80,
        top: layout.captionY,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 28,
      }}
    >
      {hasBrand ? (
        <Caption
          text="FiberMax"
          size="hero"
          style={{
            opacity: state.brand,
            transform: `translateY(${(1 - state.brand) * 40}px) scale(${0.9 + state.brand * 0.1})`,
          }}
        />
      ) : null}
      {state.captions.map((caption) => (
        <Caption
          key={caption.text}
          text={caption.text}
          size="title"
          progress={state.world}
          style={{
            opacity: caption.appear,
            transform: `translateY(${(1 - caption.appear) * 36}px)`,
            ...(caption.light ? { color: lightInk } : {}),
            ...(hasBrand ? { color: brandColors(1).deep, fontSize: 68 } : {}),
          }}
        />
      ))}
    </div>
  );
}

export function Tableau({ state }: TableauProps) {
  const { width, height } = useVideoConfig();
  const layout = storyLayout(width, height);
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <LittleWorld progress={state.world} layout={layout} />
      <Bloom state={state} layout={layout} />
      <Night dusk={state.dusk} layout={layout} />
      <Shadow lift={state.max.lift} layout={layout} />
      <FeastRing foods={state.foods} plate={state.plate} clock={state.clock} layout={layout} />
      <Burst burst={state.burst} layout={layout} />
      <MaxActor
        max={state.max}
        book={state.book}
        dusk={state.dusk}
        world={state.world}
        layout={layout}
      />
      <BerryHandful berries={state.berries} gulp={state.gulp} layout={layout} />
      <Snooze amount={state.snooze} clock={state.clock} layout={layout} />
      <WeekStrip
        week={state.week}
        world={Math.max(state.world, state.bloomWorld)}
        layout={layout}
      />
      <Captions state={state} layout={layout} />
    </AbsoluteFill>
  );
}
