export function StatusBar() {
  return (
    <div className="status" aria-hidden="true">
      <span className="status__time">9:41</span>
      <span className="status__icons">
        <svg viewBox="0 0 18 12" className="status__signal">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" className="status__wifi">
          <path d="M8 2.2c2.4 0 4.6.9 6.2 2.4l1.2-1.3A10.8 10.8 0 0 0 8 .4C5.2.4 2.6 1.5.6 3.3l1.2 1.3A8.9 8.9 0 0 1 8 2.2z" />
          <path d="M8 5.6c1.5 0 2.8.5 3.8 1.4l1.2-1.3A7.3 7.3 0 0 0 8 3.8c-1.9 0-3.7.7-5 1.9L4.2 7c1-.9 2.3-1.4 3.8-1.4z" />
          <path d="M8 9.1c.6 0 1.1.2 1.5.5L8 11.3 6.5 9.6c.4-.3.9-.5 1.5-.5z" />
        </svg>
        <svg viewBox="0 0 27 12" className="status__battery">
          <rect
            x="0.5"
            y="0.5"
            width="23"
            height="11"
            rx="3.5"
            fill="none"
            stroke="currentColor"
            opacity="0.4"
          />
          <rect x="2" y="2" width="16" height="8" rx="2" />
          <path d="M25 4v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2z" opacity="0.45" />
        </svg>
      </span>
    </div>
  );
}
