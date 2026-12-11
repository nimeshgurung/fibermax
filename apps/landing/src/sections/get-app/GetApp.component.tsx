import { useRef } from 'react';
import type { MouseEvent, RefObject } from 'react';
import { APP_URL, EXPO_GO_STORES, EXPO_LOGO } from './get-app.constants';
import { isPhone } from './get-app.utils';
import { QrCode } from './QrCode.component';
import './get-app.styles.css';

const CLOSE_ICON = 'M6 6l12 12M18 6L6 18';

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

function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
  if (event.target === event.currentTarget) event.currentTarget.close();
}

function Panel({ dialog }: { dialog: RefObject<HTMLDialogElement | null> }) {
  return (
    <dialog
      ref={dialog}
      id="get-app-panel"
      className="ga-panel"
      aria-labelledby="get-app-title"
      onClick={closeOnBackdrop}
    >
      <div className="ga-card">
        <button
          type="button"
          className="ga-close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={CLOSE_ICON} />
          </svg>
        </button>
        <h2 id="get-app-title" className="ga-heading">
          Get FiberMax on your phone
        </h2>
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
    </dialog>
  );
}

export function GetApp() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const phone = isPhone(navigator.userAgent, navigator.maxTouchPoints);
  return (
    <aside className="ga-cta" aria-label="Get the app">
      {phone ? (
        <a className="ga-button" href={APP_URL}>
          <ButtonFace />
        </a>
      ) : (
        <>
          <button
            type="button"
            className="ga-button"
            aria-haspopup="dialog"
            onClick={() => dialogRef.current?.showModal()}
          >
            <ButtonFace />
          </button>
          <Panel dialog={dialogRef} />
        </>
      )}
    </aside>
  );
}
