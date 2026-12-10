import { Button, IconButton } from '@fibermax/design-system';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { buttonVariants, controlSizes } from './controls-preview.data';
import { Specimen, SpecimenRow } from './Specimen.component';

const SAVING_TIME_MS = 1600;

function useBriefBusy() {
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!busy) return undefined;
    const timer = setTimeout(() => {
      setBusy(false);
    }, SAVING_TIME_MS);
    return () => {
      clearTimeout(timer);
    };
  }, [busy]);
  return [
    busy,
    () => {
      setBusy(true);
    },
  ] as const;
}

export function ButtonGallery() {
  const [saving, startSaving] = useBriefBusy();
  return (
    <Specimen
      title="Button"
      note="Filled, gray, tinted and plain, at 32, 44 and 54 pt. Primary buttons play a light tap."
    >
      {buttonVariants.map(({ variant, label }) => (
        <SpecimenRow key={variant} label={label}>
          {controlSizes.map(({ size, label: sizeLabel }) => (
            <Button key={size} label={sizeLabel} variant={variant} size={size} />
          ))}
          <Button label="With icon" variant={variant} icon="plus" />
          <Button label="Disabled" variant={variant} disabled />
        </SpecimenRow>
      ))}
      <SpecimenRow label="Loading (tap to try)">
        <Button
          label={saving ? 'Saving meal' : 'Save meal'}
          icon="check"
          loading={saving}
          onPress={startSaving}
        />
        <Button label="Saving" variant="tinted" loading />
      </SpecimenRow>
      <SpecimenRow label="Full width">
        <View style={{ flex: 1 }}>
          <Button label="Log this meal" size="large" icon="sprout" fullWidth />
        </View>
      </SpecimenRow>
    </Specimen>
  );
}

export function ActionButtonGallery() {
  const [listening, startListening] = useBriefBusy();
  return (
    <Specimen
      title="Action buttons"
      note="Speak and Photo from the Today screen: a 54 pt disc with a caption."
    >
      <SpecimenRow label="Speak and Photo">
        <Button
          size="action"
          label={listening ? 'Listening' : 'Speak'}
          icon="mic"
          loading={listening}
          onPress={startListening}
        />
        <Button size="action" label="Photo" icon="camera" variant="plain" />
        <Button size="action" label="Cancel" icon="close" variant="secondary" />
        <Button size="action" label="Ask" icon="speech" variant="tinted" />
      </SpecimenRow>
      <SpecimenRow label="Past day (disabled)">
        <Button size="action" label="Speak" icon="mic" disabled />
        <Button size="action" label="Photo" icon="camera" variant="plain" disabled />
      </SpecimenRow>
    </Specimen>
  );
}

export function IconButtonGallery() {
  return (
    <Specimen
      title="Icon button"
      note="Round, icon only, always named for VoiceOver. Small ones still get a 44 pt target."
    >
      {buttonVariants.map(({ variant, label }) => (
        <SpecimenRow key={variant} label={label}>
          {controlSizes.map(({ size, label: sizeLabel }) => (
            <IconButton
              key={size}
              icon="gear"
              variant={variant}
              size={size}
              accessibilityLabel={`${sizeLabel} settings`}
            />
          ))}
          <IconButton icon="close" variant={variant} accessibilityLabel="Close" disabled />
        </SpecimenRow>
      ))}
    </Specimen>
  );
}
