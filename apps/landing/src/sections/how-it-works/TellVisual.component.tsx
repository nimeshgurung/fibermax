import { Mascot } from '../../shared/mascot';

export function TellVisual() {
  return (
    <div className="tell">
      <div className="tell__max">
        <Mascot pose="open" />
        <span className="tell__gain">+9 g</span>
      </div>
      <p className="tell__bubble">Oats, beans and a pear.</p>
      <div className="tell__actions" aria-hidden="true">
        <span className="tell__action">
          <svg viewBox="0 0 24 24">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
        </span>
        <span className="tell__action">
          <svg viewBox="0 0 24 24">
            <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
            <circle cx="12" cy="13" r="3.5" />
          </svg>
        </span>
      </div>
    </div>
  );
}
