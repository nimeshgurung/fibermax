import { applyCssVars, sharedVarNames } from '../theme';
import { plateFrom } from './phone-plate.utils';
import { watchPhone } from './phone-watch.utils';
import type { PhoneEvent } from './phone-watch.utils';

type Listener = (event: PhoneEvent) => void;
type Bus = { on: (name: string, handler: (detail: unknown) => void) => void };
type PrototypeApi = { bus: Bus };
type PhoneWindow = Window & { fibermax?: Partial<PrototypeApi> };

const busOf = (win: PhoneWindow) => win.fibermax?.bus;

const links = new WeakMap<Window, PhoneLink>();

export class PhoneLink {
  private readonly listeners = new Set<Listener>();

  private constructor(
    private readonly win: PhoneWindow,
    bus: Bus,
  ) {
    const emit = (event: PhoneEvent) => {
      this.emit(event);
    };
    watchPhone(win.document, emit);
    bus.on('logged', (detail) => {
      const plate = plateFrom(win, detail);
      if (plate) emit(plate);
    });
    bus.on('theme', (detail) => {
      if (typeof detail === 'number') emit({ type: 'theme', index: detail });
    });
    this.mirrorColours();
  }

  static attach(frame: HTMLIFrameElement): PhoneLink | null {
    const win: PhoneWindow | null = frame.contentWindow;
    if (!win) return null;
    const bus = busOf(win);
    return bus ? PhoneLink.linkFor(win, bus) : null;
  }

  private static linkFor(win: PhoneWindow, bus: Bus) {
    const link = links.get(win) ?? new PhoneLink(win, bus);
    links.set(win, link);
    return link;
  }

  subscribe(listener: Listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(event: PhoneEvent) {
    for (const listener of this.listeners) listener(event);
  }

  private mirrorColours() {
    const root = this.win.document.documentElement;
    let last = '';
    const copy = () => {
      let computed: CSSStyleDeclaration | null = null;
      const read = (name: string) =>
        root.style.getPropertyValue(name) ||
        (computed ??= this.win.getComputedStyle(root)).getPropertyValue(name);
      const vars: Record<string, string> = {};
      for (const name of sharedVarNames) {
        const value = read(name).trim();
        if (value) vars[name] = value;
      }
      const key = JSON.stringify(vars);
      if (key === last) return;
      last = key;
      applyCssVars(vars);
    };
    copy();
    new MutationObserver(copy).observe(root, { attributes: true, attributeFilter: ['style'] });
  }
}

export function listenTo(link: PhoneLink, listener: Listener) {
  return link.subscribe(listener);
}
