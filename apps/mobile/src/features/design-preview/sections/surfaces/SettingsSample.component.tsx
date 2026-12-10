import { countWithUnit, InlineConfirm, SettingsGroup, SettingsRow } from '@fibermax/design-system';
import { useState } from 'react';
import { DemoToggle } from './DemoToggle.component';

const LOGGED_TODAY = 12;

export function SettingsSample() {
  const [reminders, setReminders] = useState(true);
  const [opened, setOpened] = useState(0);
  const [logged, setLogged] = useState(LOGGED_TODAY);
  const openRow = () => {
    setOpened((count) => count + 1);
  };
  return (
    <>
      <SettingsGroup title="Your plan" footer="Separators line up with the row text.">
        <SettingsRow
          icon="target"
          title="Daily goal"
          value="30 g"
          onPress={openRow}
          accessibilityHint="Opens the goal picker"
        />
        <SettingsRow
          icon="sliders"
          title="Theme"
          subtitle={`Navigation row, opened ${countWithUnit(opened, 'times')}`}
          onPress={openRow}
        />
        <SettingsRow icon="sprout" variant="value" title="Plants this week" value="17" />
        <SettingsRow
          icon="sunrise"
          variant="toggle"
          title="Morning nudge"
          subtitle="A gentle reminder at 8:00"
          accessory={<DemoToggle label="Morning nudge" on={reminders} onChange={setReminders} />}
        />
      </SettingsGroup>
      <SettingsGroup title="Today">
        <SettingsRow variant="value" title="Logged so far" value={`${logged} g`} />
        <SettingsRow
          variant="destructive"
          title="Put today back"
          subtitle="Destructive row"
          onPress={() => {
            setLogged(LOGGED_TODAY);
          }}
        />
        <InlineConfirm
          icon="replay"
          title="Start today again"
          subtitle="Asks first, then times out"
          prompt="This clears everything you logged today."
          confirmLabel="Reset today"
          cancelLabel="Keep it"
          doneMessage="Done. Today is fresh."
          onConfirm={() => {
            setLogged(0);
          }}
        />
      </SettingsGroup>
    </>
  );
}
