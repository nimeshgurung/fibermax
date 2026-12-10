import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import './app-frame.styles.css';

const PHONE_HEIGHT = 860;
const PHONE_MARGIN = 28;
const FRAMED_WIDTH = 561;

function stageScale(height: number) {
  return Math.min(1, Math.max(0.4, (height - PHONE_MARGIN) / PHONE_HEIGHT));
}

export function AppFrame({ frameRef }: { frameRef: RefObject<HTMLIFrameElement | null> }) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const fit = () => {
      const shrink = Math.min(1, box.clientWidth / FRAMED_WIDTH);
      const root = document.documentElement.style;
      root.setProperty('--frame-k', shrink.toFixed(4));
      root.setProperty('--stage-s', stageScale(box.clientHeight / shrink).toFixed(4));
    };
    fit();
    const watcher = new ResizeObserver(fit);
    watcher.observe(box);
    return () => {
      watcher.disconnect();
    };
  }, []);

  return (
    <div className="app-frame" ref={boxRef}>
      <iframe ref={frameRef} src="/app.html#skip-intro" title="The FiberMax app" />
    </div>
  );
}
