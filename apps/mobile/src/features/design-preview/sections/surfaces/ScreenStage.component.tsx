import { Card, Text, layout, space } from '@fibermax/design-system';
import { CloseButton, HeaderScreen } from '@/shared/header';
import { sampleMeals } from './surfaces-preview.data';

type ScreenStageProps = {
  onClose: () => void;
};

const STAGE_CONTENT = { paddingHorizontal: layout.screenGutter, gap: space.xl } as const;

export function ScreenStage({ onClose }: ScreenStageProps) {
  return (
    <HeaderScreen
      title="Plan"
      subtitle={
        <Text variant="footnote" color="textMuted" emphasized size={13} leading={15.6}>
          Week 3 · 7 to 13 December
        </Text>
      }
      contentStyle={STAGE_CONTENT}
      trailing={<CloseButton label="Close the screen demo" onPress={onClose} />}
    >
      <Text variant="subheadline" color="textMuted">
        Scroll up: the large title rides with the content and slips under the bar, then the centred
        title fades in. Pull down past the top and it grows a touch.
      </Text>
      {sampleMeals.map((meal) => (
        <Card key={meal.name}>
          <Text variant="headline">{meal.name}</Text>
          <Text variant="subheadline" color="textMuted">
            {`${meal.time} · ${meal.grams} g fibre`}
          </Text>
        </Card>
      ))}
    </HeaderScreen>
  );
}
