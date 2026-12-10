import type { Tweak } from '@fibermax/api-contract';
import {
  Card,
  Pill,
  Pressable,
  Text,
  controlHeight,
  cornerCurve,
  radius,
  size,
  space,
  useTheme,
} from '@fibermax/design-system';
import { View } from 'react-native';
import { groupEmoji } from '@/shared/meals';
import { habitNote } from './plan.utils';
import type { WeekDay } from './plan.utils';

const GLYPH_TILE = controlHeight.large - space.xxs;
const DAY_DISC = controlHeight.compact + space.xxxs;

type TweakCardProps = {
  tweak: Tweak;
  days: readonly WeekDay[];
  done: readonly boolean[];
  onToggleToday: () => void;
};

const discOutline = {
  past: { borderWidth: size.border, borderStyle: 'solid' },
  today: { borderWidth: size.focusRing, borderStyle: 'solid' },
  later: { borderWidth: size.border, borderStyle: 'dashed' },
} as const;

function useDiscStyle(day: WeekDay, done: boolean) {
  const { color } = useTheme();
  return {
    width: DAY_DISC,
    height: DAY_DISC,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    ...discOutline[day.phase],
    borderColor: done ? color.primary : color.outlineStrong,
    backgroundColor: done ? color.primary : undefined,
  } as const;
}

function DayDisc({ day, done, onToggle }: { day: WeekDay; done: boolean; onToggle: () => void }) {
  const disc = useDiscStyle(day, done);
  const letter = (
    <Text variant="caption1" emphasized color={done ? 'onPrimary' : 'textMuted'}>
      {day.letter}
    </Text>
  );
  if (!day.isToday) return <View style={disc}>{letter}</View>;
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel="Done today"
      accessibilityState={{ checked: done }}
      haptic="selection"
      onPress={onToggle}
      style={disc}
    >
      {letter}
    </Pressable>
  );
}

export function TweakCard({ tweak, days, done, onToggleToday }: TweakCardProps) {
  const { color } = useTheme();
  const doneCount = done.filter(Boolean).length;
  const daysLeft = days.filter((day) => !day.isPast && !(day.isToday && done[day.index])).length;
  return (
    <Card>
      <View style={{ gap: space.md }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
          <View
            style={{
              width: GLYPH_TILE,
              height: GLYPH_TILE,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: radius.md,
              borderCurve: cornerCurve,
              backgroundColor: color.surfaceVariant,
            }}
          >
            <Text variant="title2">{groupEmoji[tweak.group]}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text variant="title3">{tweak.title}</Text>
          </View>
          <Pill label={`+${tweak.grams} g`} tone="accent" />
        </View>
        <Text variant="subheadline" color="textMuted">
          {tweak.why}
        </Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          {days.map((day) => (
            <DayDisc
              key={day.index}
              day={day}
              done={done[day.index] ?? false}
              onToggle={onToggleToday}
            />
          ))}
        </View>
        <Text variant="footnote" color="textMuted" emphasized>
          {habitNote(doneCount, daysLeft)}
        </Text>
      </View>
    </Card>
  );
}
