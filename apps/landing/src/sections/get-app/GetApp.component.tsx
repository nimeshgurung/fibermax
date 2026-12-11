import { APP_URL, EXPO_GO_STORES, EXPO_LOGO } from './get-app.constants';
import { isPhone } from './get-app.utils';
import { QrCode } from './QrCode.component';
import './get-app.styles.css';

const PANEL_ID = 'get-app-panel';

function ButtonFace() {
  return (
    <>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={EXPO_LOGO} />
      </svg>
      <span>
        <small>Open in Expo Go</small>
        <b>Get the app</b>
      </span>
    </>
  );
}

function Panel() {
  return (
    <div id={PANEL_ID} className="ga-panel" popover="auto">
      <QrCode text={APP_URL} label="QR code that opens FiberMax in Expo Go" />
      <p className="ga-title">Scan with your phone’s camera</p>
      <p className="ga-note">
        Install Expo Go first:{' '}
        {EXPO_GO_STORES.map((store, index) => (
          <span key={store.id}>
            {index > 0 ? ' or ' : null}
            <a href={store.href} target="_blank" rel="noreferrer">
              {store.label}
            </a>
          </span>
        ))}
        .
      </p>
    </div>
  );
}

export function GetApp() {
  const phone = isPhone(navigator.userAgent, navigator.maxTouchPoints);
  return (
    <aside className="ga-cta" aria-label="Get the app">
      {phone ? (
        <a className="ga-button" href={APP_URL}>
          <ButtonFace />
        </a>
      ) : (
        <>
          <button type="button" className="ga-button" popoverTarget={PANEL_ID}>
            <ButtonFace />
          </button>
          <Panel />
        </>
      )}
    </aside>
  );
}
