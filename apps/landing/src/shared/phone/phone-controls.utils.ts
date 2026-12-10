type Tab = 'today' | 'plan' | 'collections';

type PrototypeApi = {
  state: () => { phase: string };
  speak: () => Promise<void>;
  photo: () => Promise<void>;
  reset: () => void;
};

type PhoneWindow = Window & { fibermax?: Partial<PrototypeApi> };

export type PhoneControls = {
  speak: () => boolean;
  photo: () => boolean;
  reset: () => void;
  openTab: (tab: Tab) => void;
};

const apiOf = (frame: HTMLIFrameElement) => {
  const win: PhoneWindow | null = frame.contentWindow;
  return win?.fibermax;
};

const atHome = (api: Partial<PrototypeApi> | undefined) => api?.state?.().phase === 'home';

export function phoneControls(frame: HTMLIFrameElement): PhoneControls {
  const run = (action: 'speak' | 'photo') => {
    const api = apiOf(frame);
    if (!atHome(api)) return false;
    void api?.[action]?.();
    return true;
  };
  return {
    speak: () => run('speak'),
    photo: () => run('photo'),
    reset: () => {
      apiOf(frame)?.reset?.();
    },
    openTab: (tab) => {
      frame.contentDocument?.getElementById(`tab-${tab}`)?.click();
    },
  };
}
