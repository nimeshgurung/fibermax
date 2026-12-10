type SoundToggleProps = { on: boolean; onChange: (on: boolean) => void };

export function SoundToggle({ on, onChange }: SoundToggleProps) {
  return (
    <button
      type="button"
      className="sound"
      aria-pressed={on}
      aria-label="Hear Max"
      title={on ? 'Mute Max' : 'Hear Max'}
      onClick={() => {
        onChange(!on);
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="cone" d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" />
        {on ? (
          <path className="wave" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.6 7.6 0 0 1 0 11" />
        ) : (
          <path className="wave" d="M16 9.5l5 5M21 9.5l-5 5" />
        )}
      </svg>
    </button>
  );
}
