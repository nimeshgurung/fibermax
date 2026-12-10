type PrototypeApi = {
  state: () => { phase: string };
  speak: () => Promise<void>;
  photo: () => Promise<void>;
  snap: () => void;
  palette: (index: number) => void;
};

type PhoneWindow = Window & {
  fibermax?: Partial<PrototypeApi>;
  say?: (text: string, holdMs: number) => void;
};

const SAY_FOR_MS = 4500;
const SNAP_AFTER_MS = 1900;
const CUTOUT_AFTER_MS = 450;

export type PhoneControls = {
  speak: () => boolean;
  snapPlate: () => Promise<string | null>;
  paint: (index: number) => void;
  invite: (text: string) => void;
};

const apiOf = (frame: HTMLIFrameElement) => {
  const win: PhoneWindow | null = frame.contentWindow;
  return win?.fibermax;
};

const atHome = (api: Partial<PrototypeApi> | undefined) => api?.state?.().phase === 'home';

const pause = (ms: number) =>
  new Promise<void>((done) => {
    setTimeout(done, ms);
  });

const call = (frame: HTMLIFrameElement, action: 'photo' | 'snap') => {
  void apiOf(frame)?.[action]?.();
};

const cutoutOf = (frame: HTMLIFrameElement) =>
  frame.contentDocument?.getElementById('stkimg')?.getAttribute('src') ?? null;

async function snapPlate(frame: HTMLIFrameElement) {
  if (!atHome(apiOf(frame))) return null;
  call(frame, 'photo');
  await pause(SNAP_AFTER_MS);
  call(frame, 'snap');
  await pause(CUTOUT_AFTER_MS);
  return cutoutOf(frame);
}

export function phoneControls(frame: HTMLIFrameElement): PhoneControls {
  return {
    speak: () => {
      const api = apiOf(frame);
      if (!atHome(api)) return false;
      void api?.speak?.();
      return true;
    },
    snapPlate: () => snapPlate(frame),
    paint: (index) => {
      apiOf(frame)?.palette?.(index);
    },
    invite: (text) => {
      frame.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      const win: PhoneWindow | null = frame.contentWindow;
      if (atHome(win?.fibermax)) win?.say?.(text, SAY_FOR_MS);
    },
  };
}
