import { Badge, Chip, ColourSwatch, FoodChip, Pill, useTheme } from '@fibermax/design-system';
import { useState } from 'react';
import { badgeToneSamples, goalChips, sampleFoods, samplePills } from './controls-preview.data';
import { Specimen, SpecimenRow } from './Specimen.component';

const MANY_NEW = 120;

const ignoreDisabledChange = () => undefined;

export function ChipGallery() {
  const [chosen, setChosen] = useState<readonly string[]>(['More plants']);
  const toggle = (label: string, selected: boolean) => {
    setChosen((current) =>
      selected ? [...current, label] : current.filter((item) => item !== label),
    );
  };
  return (
    <Specimen
      title="Chips"
      note="Selectable chips show a check as well as a fill. Food chips take their colour from the food family."
    >
      <SpecimenRow label="Goals (tap to choose)">
        {goalChips.map(({ label, icon }) => (
          <Chip
            key={label}
            label={label}
            icon={icon}
            selected={chosen.includes(label)}
            onSelectedChange={(selected) => {
              toggle(label, selected);
            }}
          />
        ))}
      </SpecimenRow>
      <SpecimenRow label="Disabled">
        <Chip label="Chosen" selected onSelectedChange={ignoreDisabledChange} disabled />
        <Chip
          label="Not chosen"
          selected={false}
          onSelectedChange={ignoreDisabledChange}
          disabled
        />
      </SpecimenRow>
      <SpecimenRow label="Food families">
        {sampleFoods.map(({ label, grams }, family) => (
          <FoodChip key={label} label={label} family={family} grams={grams} />
        ))}
        <FoodChip label="Coffee" family="nonPlant" />
      </SpecimenRow>
    </Specimen>
  );
}

export function BadgeGallery() {
  return (
    <Specimen
      title="Badges and pills"
      note="Badges mark something new or count it. Pills carry a short status. Neither is tappable."
    >
      <SpecimenRow label="Badges">
        <Badge label="New" ringed />
        <Badge count={3} accessibilityLabel="3 new foods" />
        <Badge count={MANY_NEW} accessibilityLabel={`${MANY_NEW} new foods`} />
        <Badge accessibilityLabel="Unread" />
        <Badge tone="danger" count={1} accessibilityLabel="1 problem" ringed />
      </SpecimenRow>
      <SpecimenRow label="Badge tones">
        {badgeToneSamples.map((tone) => (
          <Badge key={tone} tone={tone} label={tone} />
        ))}
      </SpecimenRow>
      <SpecimenRow label="Pills">
        {samplePills.map(({ label, icon, tone }) => (
          <Pill key={label} label={label} icon={icon} tone={tone} />
        ))}
      </SpecimenRow>
    </Specimen>
  );
}

export function SwatchGallery() {
  const { family } = useTheme();
  const [picked, setPicked] = useState(0);
  return (
    <Specimen
      title="Colour swatches"
      note="Small dots mark a food's colour. Large swatches are radio buttons with a springy ring."
    >
      <SpecimenRow label="Small dots">
        {family.families.map((swatch, index) => (
          <ColourSwatch
            key={swatch.chip}
            size="small"
            colour={swatch.chip}
            accessibilityLabel={`Family ${index + 1}`}
          />
        ))}
      </SpecimenRow>
      <SpecimenRow label="Selectable (tap one)">
        {family.families.slice(0, 4).map((swatch, index) => (
          <ColourSwatch
            key={swatch.microbe}
            colour={swatch.microbe}
            accessibilityLabel={`Family ${index + 1}`}
            selected={picked === index}
            onPress={() => {
              setPicked(index);
            }}
          />
        ))}
      </SpecimenRow>
    </Specimen>
  );
}
