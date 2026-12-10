function NibbleMic() {
  return (
    <>
      <path
        d="M7 7.5A5 5 0 0 1 14.11 2.97A2 2 0 0 0 14.3 6.2A2.1 2.1 0 0 0 17 9V10A5 5 0 0 1 7 10z"
        fill="currentColor"
      />
      <path d="M4.6 11.5a7.4 7.4 0 0 0 14.8 0M12 19v2" stroke="currentColor" strokeWidth="2" />
    </>
  );
}

function NibbleCamera() {
  return (
    <>
      <path
        fillRule="evenodd"
        d="M10.1 4h3.8q.7 0 1.05.6L16.1 6.5h.4A2.2 2.2 0 0 0 18.6 9.2A2.2 2.2 0 0 0 21.5 11.2V17a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3V9.5a3 3 0 0 1 3-3h2.4l1.15-1.9q.35-.6 1.05-.6zM12 9.4a3.8 3.8 0 1 0 0 7.6a3.8 3.8 0 0 0 0-7.6z"
        fill="currentColor"
      />
      <circle cx="12" cy="13.2" r="1.6" fill="currentColor" />
    </>
  );
}

export function ButtonIcon({ name }: { name: 'mic' | 'camera' }) {
  return (
    <span className="fp-chip" aria-hidden="true">
      <svg
        className="fp-icon"
        viewBox="0 0 24 24"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {name === 'mic' ? <NibbleMic /> : <NibbleCamera />}
      </svg>
    </span>
  );
}
