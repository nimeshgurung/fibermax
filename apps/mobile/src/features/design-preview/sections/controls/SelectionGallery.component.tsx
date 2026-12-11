import { Checkbox, SegmentedControl, Stepper, Switch, Text, space } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { View } from 'react-native';
import { paceOptions, planOptions } from './controls-preview.data';
import { Specimen, SpecimenRow } from './Specimen.component';

const GOAL_RANGE = { min: 25, max: 40 } as const;

function LabelledControl({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: space.md,
      }}
    >
      <Text variant="body">{label}</Text>
      {children}
    </View>
  );
}

export function SegmentedGallery() {
  const [plan, setPlan] = useState<'progress' | 'week'>('progress');
  const [pace, setPace] = useState<'gentle' | 'steady' | 'keen'>('steady');
  return (
    <Specimen
      title="Segmented control"
      note="The thumb slides with the settle curve and squeezes while pressed. A change plays a selection tick."
    >
      <SpecimenRow label="Plan header">
        <View style={{ flex: 1 }}>
          <SegmentedControl
            options={planOptions}
            value={plan}
            onChange={setPlan}
            accessibilityLabel="Plan view"
          />
        </View>
      </SpecimenRow>
      <SpecimenRow label="Settings, with details">
        <View style={{ flex: 1 }}>
          <SegmentedControl
            options={paceOptions}
            value={pace}
            onChange={setPace}
            accessibilityLabel="Pace"
          />
        </View>
      </SpecimenRow>
      <SpecimenRow label="Disabled">
        <View style={{ flex: 1 }}>
          <SegmentedControl
            options={paceOptions}
            value="gentle"
            onChange={setPace}
            accessibilityLabel="Pace"
            disabled
          />
        </View>
      </SpecimenRow>
    </Specimen>
  );
}

export function SwitchGallery() {
  const [reminders, setReminders] = useState(true);
  const [sounds, setSounds] = useState(false);
  return (
    <Specimen
      title="Switch"
      note="51 by 31 pt. The knob stretches while held and springs across with a selection tick."
    >
      <LabelledControl label="Daily reminder">
        <Switch
          value={reminders}
          onValueChange={setReminders}
          accessibilityLabel="Daily reminder"
        />
      </LabelledControl>
      <LabelledControl label="Sounds">
        <Switch value={sounds} onValueChange={setSounds} accessibilityLabel="Sounds" />
      </LabelledControl>
      <LabelledControl label="Disabled, on">
        <Switch value onValueChange={setSounds} accessibilityLabel="Disabled, on" disabled />
      </LabelledControl>
      <LabelledControl label="Disabled, off">
        <Switch
          value={false}
          onValueChange={setSounds}
          accessibilityLabel="Disabled, off"
          disabled
        />
      </LabelledControl>
    </Specimen>
  );
}

export function CheckboxGallery() {
  const [seeds, setSeeds] = useState(true);
  const [beans, setBeans] = useState(false);
  return (
    <Specimen
      title="Checkbox"
      note="A 26 pt box in a 44 pt target. The tick pops in with the overshoot curve and a selection tick."
    >
      <LabelledControl label="Seeds on your porridge">
        <Checkbox
          value={seeds}
          onValueChange={setSeeds}
          accessibilityLabel="Seeds on your porridge"
        />
      </LabelledControl>
      <LabelledControl label="Beans in your pasta">
        <Checkbox value={beans} onValueChange={setBeans} accessibilityLabel="Beans in your pasta" />
      </LabelledControl>
      <LabelledControl label="Disabled, on">
        <Checkbox value onValueChange={setBeans} accessibilityLabel="Disabled, on" disabled />
      </LabelledControl>
      <LabelledControl label="Disabled, off">
        <Checkbox
          value={false}
          onValueChange={setBeans}
          accessibilityLabel="Disabled, off"
          disabled
        />
      </LabelledControl>
    </Specimen>
  );
}

type GoalStepperProps = {
  label: string;
  initial: number;
  disabled?: boolean;
};

function GoalStepper({ label, initial, disabled = false }: GoalStepperProps) {
  const [goal, setGoal] = useState(initial);
  return (
    <LabelledControl label={label}>
      <Stepper
        value={goal}
        onChange={setGoal}
        min={GOAL_RANGE.min}
        max={GOAL_RANGE.max}
        unit="g"
        spokenUnit="grams"
        accessibilityLabel={label}
        disabled={disabled}
      />
    </LabelledControl>
  );
}

export function StepperGallery() {
  return (
    <Specimen
      title="Stepper"
      note="Daily goal from 25 to 40 g. The number pops on each step and the end that is reached turns off. With VoiceOver, swipe up or down to adjust."
    >
      <GoalStepper label="Daily goal" initial={30} />
      <GoalStepper label="At the minimum" initial={GOAL_RANGE.min} />
      <GoalStepper label="At the maximum" initial={GOAL_RANGE.max} />
      <GoalStepper label="Disabled" initial={30} disabled />
    </Specimen>
  );
}
