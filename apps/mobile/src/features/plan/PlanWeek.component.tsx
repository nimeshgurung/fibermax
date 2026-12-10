import type { Tweak } from '@fibermax/api-contract';
import { Button, Card, Text, space } from '@fibermax/design-system';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { mondayIndex, sampleDoneDays, weekDays } from './plan.utils';
import { TweakCard } from './TweakCard.component';

type PlanWeekProps = {
  tweaks: readonly Tweak[];
  pace: number;
  today: Date;
};

function UpNext({ tweak }: { tweak: Tweak | undefined }) {
  if (!tweak) {
    return (
      <Card tone="variant" elevation="flat">
        <View style={{ gap: space.sm }}>
          <Text variant="headline">Want another tweak?</Text>
          <Text variant="subheadline" color="textMuted">
            Ask Max for one. Small additions to food you already eat.
          </Text>
          <Button
            label="Ask Max"
            variant="tinted"
            icon="speech"
            onPress={() => {
              router.push('/ask-max');
            }}
          />
        </View>
      </Card>
    );
  }
  return (
    <Card tone="variant" elevation="flat">
      <View style={{ gap: space.xxs }}>
        <Text variant="footnote" color="textMuted" emphasized>
          Up next week
        </Text>
        <Text variant="headline">{`${tweak.title}, +${tweak.grams} g`}</Text>
        <Text variant="subheadline" color="textMuted">
          {tweak.why}
        </Text>
      </View>
    </Card>
  );
}

export function PlanWeek({ tweaks, pace, today }: PlanWeekProps) {
  const days = useMemo(() => weekDays(today), [today]);
  const [doneToday, setDoneToday] = useState<Readonly<Record<string, boolean>>>({});
  const thisWeek = tweaks.slice(0, pace);
  return (
    <View style={{ gap: space.lg }}>
      <Text variant="subheadline" color="textMuted">
        {thisWeek.length === 1
          ? 'Your tweak this week'
          : `Your ${thisWeek.length} tweaks this week`}
      </Text>
      {thisWeek.map((tweak, index) => {
        const done = sampleDoneDays(index, today).map((past, dayIndex) =>
          dayIndex === mondayIndex(today) ? (doneToday[tweak.id] ?? false) : past,
        );
        return (
          <TweakCard
            key={tweak.id}
            tweak={tweak}
            days={days}
            done={done}
            onToggleToday={() => {
              setDoneToday((current) => ({
                ...current,
                [tweak.id]: !(current[tweak.id] ?? false),
              }));
            }}
          />
        );
      })}
      <UpNext tweak={tweaks[pace]} />
    </View>
  );
}
