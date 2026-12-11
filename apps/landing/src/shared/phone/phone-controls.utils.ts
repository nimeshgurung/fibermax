type ChallengeNav = {
  depth: number;
  top: string | null;
  push: (id: string) => Promise<void>;
  back: () => Promise<void>;
};

type PrototypeApi = {
  challenges: { nav: ChallengeNav };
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

export type PhoneControls = {
  speak: () => boolean;
  snapPlate: () => boolean;
  paint: (index: number) => void;
  invite: (text: string) => void;
  openChallenge: (id: string) => boolean;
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

async function showChallenge(nav: ChallengeNav, id: string) {
  while (nav.depth && nav.top !== id) await nav.back();
  await nav.push(id);
}

function openChallenge(frame: HTMLIFrameElement, id: string) {
  const nav = apiOf(frame)?.challenges?.nav;
  if (!nav) return false;
  frame.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  void showChallenge(nav, id);
  return true;
}

function snapPlate(frame: HTMLIFrameElement) {
  if (!atHome(apiOf(frame))) return false;
  call(frame, 'photo');
  void pause(SNAP_AFTER_MS).then(() => {
    call(frame, 'snap');
  });
  return true;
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
    openChallenge: (id) => openChallenge(frame, id),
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
