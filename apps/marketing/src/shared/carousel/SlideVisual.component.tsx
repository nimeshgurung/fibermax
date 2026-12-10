import type { PaletteName } from '@fibermax/design-system/tokens';
import type { Visual } from './carousel.types';
import { FoodAdds } from './FoodAdds.component';
import { GramMeter } from './GramMeter.component';
import { SwapCards } from './SwapCards.component';
import { VarietyPairs } from './VarietyPairs.component';
import { WeekSteps } from './WeekSteps.component';

type SlideVisualProps = { visual: Visual; palette: PaletteName; mood: number };

export function SlideVisual({ visual, palette, mood }: SlideVisualProps) {
  switch (visual.kind) {
    case 'meter':
      return <GramMeter grams={visual.grams} palette={palette} mood={mood} />;
    case 'adds':
      return <FoodAdds items={visual.items} palette={palette} />;
    case 'swap':
      return <SwapCards from={visual.from} to={visual.to} palette={palette} />;
    case 'weeks':
      return <WeekSteps grams={visual.grams} palette={palette} />;
    case 'pairs':
      return <VarietyPairs items={visual.items} palette={palette} microbes />;
    case 'chips':
      return <VarietyPairs items={visual.items} palette={palette} microbes={false} />;
  }
}
