type ZoneToggleProps = { on: boolean; onChange: (on: boolean) => void };

export function ZoneToggle({ on, onChange }: ZoneToggleProps) {
  return (
    <button
      type="button"
      className="zone-toggle"
      aria-label="Show safe zones"
      aria-pressed={on}
      onClick={() => {
        onChange(!on);
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="6" y="2.5" width="12" height="19" rx="3" />
        <rect x="8.6" y="6.4" width="6.8" height="7.4" rx="1" strokeDasharray="1.6 1.6" />
      </svg>
    </button>
  );
}
