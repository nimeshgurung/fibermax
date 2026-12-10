import { useMemo, useState } from 'react';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeOut,
  LinearTransition,
  ReduceMotion,
} from 'react-native-reanimated';
import { usePrefersReducedMotion } from '../../motion';
import { useTheme } from '../../theme';
import { duration, size, space } from '../../tokens';
import { stickerMeasure } from '../sticker';
import { MealItems } from './MealItems.component';
import { MealSummary } from './MealSummary.component';
import type { Meal } from './meal-row.types';

type MealRowProps = {
  meal: Meal;
  separated?: boolean;
  fresh?: boolean;
};

const LEAD_GAP = space.md;

function useRowMotion() {
  const reduceMotion = usePrefersReducedMotion();
  return useMemo(() => {
    const policy = reduceMotion ? ReduceMotion.Always : ReduceMotion.Never;
    return {
      layout: LinearTransition.duration(duration.moderate).reduceMotion(policy),
      arrive: FadeInDown.duration(duration.long).reduceMotion(policy),
      open: FadeIn.duration(duration.standard).reduceMotion(policy),
      close: FadeOut.duration(duration.quick).reduceMotion(policy),
    };
  }, [reduceMotion]);
}

export function MealRow({ meal, separated = false, fresh = false }: MealRowProps) {
  const theme = useTheme();
  const motion = useRowMotion();
  const [expanded, setExpanded] = useState(false);

  return (
    <Animated.View
      entering={fresh ? motion.arrive : undefined}
      layout={motion.layout}
      style={{
        borderTopWidth: separated ? size.border : 0,
        borderTopColor: theme.color.outline,
      }}
    >
      <MealSummary
        meal={meal}
        fresh={fresh}
        expanded={expanded}
        leadGap={LEAD_GAP}
        onToggle={() => {
          setExpanded((open) => !open);
        }}
      />
      {expanded ? (
        <MealItems
          items={meal.items}
          indent={stickerMeasure.thumb.dimension + LEAD_GAP}
          entering={motion.open}
          exiting={motion.close}
        />
      ) : null}
    </Animated.View>
  );
}
