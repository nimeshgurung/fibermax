import { useEffect, useRef, useState } from 'react';
import { phoneControls } from './phone-controls.utils';
import type { PhoneControls } from './phone-controls.utils';
import { PhoneLink } from './phone-link.utils';

const RETRY_MS = 120;
const RETRIES = 60;

export function usePhone() {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [link, setLink] = useState<PhoneLink | null>(null);
  const [controls, setControls] = useState<PhoneControls | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return undefined;
    let tries = 0;
    let timer = 0;
    const connect = () => {
      clearTimeout(timer);
      const attached = PhoneLink.attach(frame);
      if (attached) {
        setLink(attached);
        setControls(phoneControls(frame));
        return;
      }
      tries += 1;
      if (tries < RETRIES) timer = window.setTimeout(connect, RETRY_MS);
    };
    frame.addEventListener('load', connect);
    connect();
    return () => {
      clearTimeout(timer);
      frame.removeEventListener('load', connect);
    };
  }, []);

  return { frameRef, link, controls };
}
