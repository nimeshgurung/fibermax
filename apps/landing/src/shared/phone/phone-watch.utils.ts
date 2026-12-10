export type LoggedFood = { name: string; plant: boolean };

export type Rect = { left: number; top: number; width: number; height: number };

export type PhoneEvent =
  | { type: 'logged'; foods: readonly LoggedFood[] }
  | { type: 'goal'; grams: number }
  | { type: 'tab'; tab: string }
  | { type: 'said'; text: string }
  | { type: 'theme'; index: number }
  | { type: 'camera' }
  | { type: 'plate'; src: string; from: Rect };

type Emit = (event: PhoneEvent) => void;

const NOT_A_PLANT = ', nothing new for your microbes';
const TAB_PREFIX = 'tab-';
const DEFAULT_GOAL = 30;

const watch = (node: Node, options: MutationObserverInit, onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(node, options);
  return observer;
};

function readFoods(meal: Element): LoggedFood[] {
  return Array.from(meal.querySelectorAll('.more li b')).map((label) => {
    const text = label.textContent;
    const plant = !text.endsWith(NOT_A_PLANT);
    return { name: plant ? text : text.slice(0, -NOT_A_PLANT.length), plant };
  });
}

function watchMeals(doc: Document, emit: Emit) {
  const list = doc.getElementById('meals');
  if (!list) return null;
  let count = list.children.length;
  return watch(list, { childList: true }, () => {
    const latest = list.firstElementChild;
    const grew = list.children.length > count;
    count = list.children.length;
    if (grew && latest?.classList.contains('fresh'))
      emit({ type: 'logged', foods: readFoods(latest) });
  });
}

function readGoal(doc: Document) {
  const match = /of (\d+)/.exec(doc.getElementById('goaltxt')?.textContent ?? '');
  return match ? Number(match[1]) : DEFAULT_GOAL;
}

const crossed = (before: number, now: number, goal: number) => before < goal && now >= goal;

const eating = (doc: Document) => doc.getElementById('screen')?.classList.contains('busy') === true;

function watchCounter(doc: Document, emit: Emit) {
  const counter = doc.getElementById('g');
  if (!counter) return null;
  let grams = Number(counter.textContent);
  return watch(counter, { childList: true, characterData: true, subtree: true }, () => {
    const now = Number(counter.textContent);
    if (crossed(grams, now, readGoal(doc)) && eating(doc)) emit({ type: 'goal', grams: now });
    grams = now;
  });
}

function watchTabs(doc: Document, emit: Emit) {
  const bar = doc.getElementById('tabbar');
  if (!bar) return null;
  const active = () =>
    bar.querySelector('[aria-selected="true"]')?.id.replace(TAB_PREFIX, '') ?? '';
  let tab = active();
  return watch(bar, { attributes: true, subtree: true, attributeFilter: ['aria-selected'] }, () => {
    const now = active();
    if (now && now !== tab) emit({ type: 'tab', tab: now });
    tab = now;
  });
}

function watchBubble(doc: Document, emit: Emit) {
  const bubble = doc.getElementById('say');
  if (!bubble) return null;
  let said = bubble.textContent;
  return watch(bubble, { childList: true, characterData: true, subtree: true }, () => {
    if (bubble.textContent === said) return;
    said = bubble.textContent;
    if (said) emit({ type: 'said', text: said });
  });
}

function watchCamera(doc: Document, emit: Emit) {
  const root = doc.documentElement;
  let open = root.classList.contains('incam');
  return watch(root, { attributes: true, attributeFilter: ['class'] }, () => {
    const now = root.classList.contains('incam');
    if (now && !open) emit({ type: 'camera' });
    open = now;
  });
}

export function watchPhone(doc: Document, emit: Emit) {
  return [
    watchMeals(doc, emit),
    watchCounter(doc, emit),
    watchTabs(doc, emit),
    watchBubble(doc, emit),
    watchCamera(doc, emit),
  ].filter((observer) => observer !== null);
}
