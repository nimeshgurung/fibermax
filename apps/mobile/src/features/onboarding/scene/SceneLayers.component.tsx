import {
  GutColony,
  colonyKinds,
  feedingBeats,
  mascotSize,
  useTheme,
} from '@fibermax/design-system';
import type { TallyFood } from '@fibermax/api-contract';
import { useEffect, useMemo, useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Easing, useSharedValue, withTiming } from 'react-native-reanimated';
import { PlusBadge } from '@/features/today';
import { sceneLayout } from '../onboarding.motion';
import { useOnboardingState } from '../onboarding.store';
import { DealtCard } from './DealtCard.component';
import { LiftChip } from './LiftChip.component';
import { useScene } from './scene.context';

export function SceneColony() {
  const { look } = useScene();
  const kinds = useMemo(() => colonyKinds(look.colony), [look.colony]);
  return (
    <GutColony
      kinds={kinds}
      progress={look.progress}
      dimmed={false}
      zoneTop={sceneLayout.colonyTop}
      zoneBottom={sceneLayout.colonyBottom}
      burstFrom={look.burst}
      popIn={!look.burst}
    />
  );
}

function chipKeys(foods: readonly TallyFood[]): string[] {
  const seen = new Map<string, number>();
  return foods.map((food) => {
    const name = `${food.words}-${food.label}`;
    const count = seen.get(name) ?? 0;
    seen.set(name, count + 1);
    return `${name}-${count}`;
  });
}

export function ChipLayer() {
  const { look, chips } = useScene();
  const keys = chipKeys(look.chips);
  return (
    <View pointerEvents="none" style={{ position: 'absolute', inset: 0 }}>
      {look.chips.map((food, index) => (
        <LiftChip
          key={keys[index]}
          food={food}
          ref={(handle) => {
            chips.current[index] = handle;
          }}
        />
      ))}
    </View>
  );
}

function PlusFly({ grams }: { grams: number }) {
  const { color } = useTheme();
  const { width } = useWindowDimensions();
  const { sheet } = useScene();
  const progress = useSharedValue(0);
  const [from] = useState(() => {
    const top = sheet.get() - mascotSize.regular + sceneLayout.maxFeet;
    return {
      x: (width - mascotSize.regular) / 2 + mascotSize.regular * sceneLayout.plusX,
      y: top + mascotSize.regular * sceneLayout.plusY,
    };
  });
  useEffect(() => {
    progress.set(withTiming(1, { duration: feedingBeats.plusFlight, easing: Easing.linear }));
  }, [progress]);
  const to = { x: 0, y: sceneLayout.headTop + sceneLayout.plusLand, width, height: 0 };
  return <PlusBadge grams={grams} from={from} to={to} progress={progress} ink={color.text} />;
}

export function PlusLayer() {
  const { look } = useScene();
  return (
    <View pointerEvents="none" style={{ position: 'absolute', inset: 0 }}>
      {look.pluses.map((plus) => (
        <PlusFly key={plus.key} grams={plus.grams} />
      ))}
    </View>
  );
}

export function CardLayer({ onToggle }: { onToggle: (id: string) => void }) {
  const { look, cards } = useScene();
  const { draft } = useOnboardingState();
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', inset: 0 }}>
      {look.cards.map((tweak, index) => (
        <DealtCard
          key={tweak.id}
          tweak={tweak}
          skipped={draft.skipped.includes(tweak.id)}
          toggleable={look.step === 'tweaks'}
          showMini={look.step === 'pace'}
          onToggle={() => {
            onToggle(tweak.id);
          }}
          ref={(handle) => {
            cards.current[index] = handle;
          }}
        />
      ))}
    </View>
  );
}
