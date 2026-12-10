import { useCallback, useEffect, useRef, useState } from 'react';
import { PhoneLink, setPhonePalette } from './phone-link.utils';

const RETRY_MS = 120;
const RETRIES = 60;

export function usePhone() {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [link, setLink] = useState<PhoneLink | null>(null);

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

  const setPalette = useCallback((index: number) => {
    setPhonePalette(frameRef.current, index);
  }, []);

  return { frameRef, link, setPalette };
}
