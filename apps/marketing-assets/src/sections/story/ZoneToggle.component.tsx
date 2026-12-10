type ZoneToggleProps = { on: boolean; onChange: (on: boolean) => void };

export function ZoneToggle({ on, onChange }: ZoneToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      className="zone-toggle"
      onClick={() => {
        onChange(!on);
      }}
    >
      <span className="zone-toggle__track" aria-hidden="true">
        <span />
      </span>
      Show safe zones
    </button>
  );
}
