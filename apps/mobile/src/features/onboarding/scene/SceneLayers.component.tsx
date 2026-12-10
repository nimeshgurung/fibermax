import { GutColony, colonyKinds } from '@fibermax/design-system';
import { useMemo } from 'react';
import { View } from 'react-native';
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
      burstFrom={null}
      popIn
    />
  );
}

export function ChipLayer() {
  const { look, chips } = useScene();
  return (
    <View pointerEvents="none" style={{ position: 'absolute', inset: 0 }}>
      {look.chips.map((food, index) => (
        <LiftChip
          key={`${food.words}-${food.label}`}
          food={food}
          ref={(handle) => {
            chips.current[index] = handle;
          }}
        />
      ))}
    </View>
  );
}

export function CardLayer({ onToggle }: { onToggle: (id: string) => void }) {
  const { look, cards } = useScene();
  const { draft } = useOnboardingState();
  const showMini = look.step === 'pace' || look.handoff !== 'none';
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', inset: 0 }}>
      {look.cards.map((tweak, index) => (
        <DealtCard
          key={tweak.id}
          tweak={tweak}
          skipped={draft.skipped.includes(tweak.id)}
          toggleable={look.step === 'tweaks'}
          showMini={showMini}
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
