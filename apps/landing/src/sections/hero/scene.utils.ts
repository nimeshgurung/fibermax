import {
  chipColour,
  clamp,
  fountain,
  Garden,
  gutScreen,
  paintGut,
  startingColony,
} from '../../shared/colony';
import type { Box, Microbe, Zone } from '../../shared/colony';
import { applyCssVars, moodVars } from '../../shared/theme';
import { flyBead, flyGain, make, wait } from './flight.utils';
import type { Point, Rect } from './flight.utils';
import { afterMeal, foods, goalGrams, greeting, pokeLines } from './hero.data';
import type { Food } from './hero.data';
import { MaxMotion } from './max-motion.utils';
import type { MaxParts, Pose } from './max-motion.utils';

const PEEK = 338;
const MASCOT_SIZE = 176;
const FEET = 11;
const ZONE: Zone = { x0: 22, x1: 368, y0: 60, y1: PEEK - 8 };
const MAX_BOX = { x: 195 - MASCOT_SIZE / 2, y: PEEK - MASCOT_SIZE + FEET, size: MASCOT_SIZE };

export type SceneElements = {
  hero: HTMLElement;
  screen: HTMLDivElement;
  stage: HTMLDivElement;
  mascot: HTMLDivElement;
  body: HTMLDivElement;
  shadow: HTMLDivElement;
  gut: HTMLCanvasElement;
  garden: HTMLCanvasElement;
  bubble: HTMLParagraphElement;
  grams: HTMLOutputElement;
  plants: HTMLSpanElement;
  progress: SVGPathElement;
  fly: HTMLDivElement;
  feed: HTMLButtonElement;
};

export type SceneParts = SceneElements & {
  poses: MaxParts['poses'];
  quiet: () => HTMLElement[];
};

type SceneHooks = { onGoal: () => void; still: boolean; dark: () => boolean };

const box = (rect: DOMRect): Box => ({
  left: rect.left,
  top: rect.top,
  right: rect.right,
  bottom: rect.bottom,
  width: rect.width,
  height: rect.height,
});

export class Scene {
  colony: Microbe[] = startingColony(ZONE);
  grams = 0;
  mood = 0;
  readonly max: MaxMotion;
  readonly garden: Garden;
  private shownGrams = 0;
  private cssMood = -1;
  private lastTime = 0;
  private frameId = 0;
  private sayToken = 0;
  private eaten = new Set<number>();
  private queue: Food[] = [];
  private eating = false;
  private fed = 0;
  private pokes = 0;
  private alive = true;

  constructor(
    private readonly parts: SceneParts,
    private readonly hooks: SceneHooks,
  ) {
    this.max = new MaxMotion(parts, hooks.still);
    this.garden = new Garden(
      parts.garden,
      {
        stage: () => box(parts.stage.getBoundingClientRect()),
        quiet: () => parts.quiet().map((element) => box(element.getBoundingClientRect())),
        emitter: () => {
          const rect = parts.mascot.getBoundingClientRect();
          return { x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.45 };
        },
        kinds: () => this.colony.map((microbe) => microbe.kind),
        mood: () => this.mood,
      },
      hooks.still,
    );
    parts.mascot.style.transform = `translate(${MAX_BOX.x.toFixed(1)}px,${MAX_BOX.y.toFixed(1)}px) scale(1.000)`;
    this.say(greeting(0));
  }

  start() {
    this.layoutGarden();
    const frame = (ms: number) => {
      if (!this.alive) return;
      this.frame(ms);
      this.frameId = requestAnimationFrame(frame);
    };
    this.frameId = requestAnimationFrame(frame);
  }

  stop() {
    this.alive = false;
    cancelAnimationFrame(this.frameId);
  }

  layoutGarden() {
    this.garden.layout(innerWidth, innerHeight, devicePixelRatio);
  }

  frame(ms: number) {
    const time = ms / 1000;
    const dt = clamp(time - this.lastTime, 0, 0.05);
    this.lastTime = time;
    const target = clamp(this.grams / goalGrams);
    this.mood = this.hooks.still
      ? target
      : this.mood + (target - this.mood) * (1 - Math.exp(-dt * 2.2));
    this.applyMood();
    this.countUp(dt);
    this.max.step(time, dt, this.mood);
    this.placeBubble();
    this.paint(time, dt);
    this.garden.draw(ms);
  }

  private applyMood() {
    if (Math.abs(this.mood - this.cssMood) < 0.002) return;
    this.cssMood = this.mood;
    applyCssVars(moodVars(this.mood));
  }

  private countUp(dt: number) {
    const shown = this.shownGrams + (this.grams - this.shownGrams) * (1 - Math.exp(-dt * 5));
    this.shownGrams = Math.abs(this.grams - shown) < 0.04 || this.hooks.still ? this.grams : shown;
    this.parts.grams.textContent = `${Math.round(this.shownGrams)}`;
    const share = clamp(this.shownGrams / goalGrams);
    this.parts.progress.style.strokeDasharray = `${(share * 100).toFixed(2)} 200`;
    this.parts.progress.style.opacity = share > 0.004 ? '1' : '0';
  }

  private placeBubble() {
    const lift = MAX_BOX.size * 0.1 - this.max.hop * 0.9 - (this.max.shown === 'joy' ? 14 : 0);
    this.parts.bubble.style.transform = `translate(195px,${(MAX_BOX.y + lift).toFixed(1)}px) translate(-50%,-100%)`;
    this.parts.bubble.style.opacity = this.parts.bubble.textContent ? '1' : '0';
  }

  private paint(time: number, dt: number) {
    const canvas = this.parts.gut;
    const density = Math.min(2, devicePixelRatio || 1);
    if (canvas.width !== gutScreen.width * density) {
      canvas.width = gutScreen.width * density;
      canvas.height = gutScreen.height * density;
    }
    const context = canvas.getContext('2d');
    if (!context) return;
    context.setTransform(density, 0, 0, density, 0, 0);
    const frame = {
      time,
      dt,
      mood: this.mood,
      zone: ZONE,
      still: this.hooks.still,
      dark: this.hooks.dark(),
    };
    paintGut(context, this.colony, frame);
  }

  say(text: string, hold?: number) {
    const token = ++this.sayToken;
    this.parts.bubble.textContent = text;
    if (!hold) return;
    setTimeout(() => {
      if (this.sayToken === token && !this.eating)
        this.parts.bubble.textContent = greeting(this.grams);
    }, hold);
  }

  local(element: Element): Rect {
    const screen = this.parts.screen.getBoundingClientRect();
    const scale = screen.width / this.parts.screen.offsetWidth;
    const rect = element.getBoundingClientRect();
    return {
      x: (rect.left - screen.left) / scale,
      y: (rect.top - screen.top) / scale,
      w: rect.width / scale,
      h: rect.height / scale,
    };
  }

  mouth(): Point {
    return { x: MAX_BOX.x + MAX_BOX.size * 0.5, y: MAX_BOX.y + MAX_BOX.size * 0.63 };
  }

  fork(): Point {
    return { x: MAX_BOX.x + MAX_BOX.size * 0.5, y: MAX_BOX.y + MAX_BOX.size * 0.36 };
  }

  feed() {
    const food = foods[this.fed % foods.length];
    if (!food) return;
    this.fed += 1;
    this.queue.push(food);
    if (!this.eating) void this.drain();
  }

  private async drain() {
    this.eating = true;
    for (let food = this.queue.shift(); food && this.alive; food = this.queue.shift()) {
      await this.eat(food);
    }
    this.eating = false;
  }

  private setPose(pose: Pose | null) {
    this.max.pose = pose;
  }

  private serve(food: Food): HTMLElement {
    const chip = make('div', 'chip', food.name.charAt(0).toUpperCase() + food.name.slice(1));
    chip.style.background = chipColour(food.kind);
    this.parts.fly.append(chip);
    const button = this.local(this.parts.feed);
    chip.style.transition = 'none';
    chip.style.translate = `${button.x + button.w / 2 - chip.offsetWidth / 2}px ${button.y - chip.offsetHeight - 14}px`;
    chip.getBoundingClientRect();
    chip.style.transition = '';
    chip.classList.add('on');
    return chip;
  }

  burst(food: Pick<Food, 'kind' | 'grams'>) {
    const time = performance.now() / 1000 + 0.05;
    fountain(this.colony, { ...food, origin: this.fork(), time }, ZONE, this.hooks.still);
  }

  private async eat(food: Food) {
    const still = this.hooks.still;
    const chip = this.serve(food);
    await wait(still ? 0 : 420);
    this.setPose('open');
    await wait(170);
    const from = this.local(chip);
    chip.style.visibility = 'hidden';
    await flyBead({
      layer: this.parts.fly,
      from,
      mouth: () => this.mouth(),
      label: chip.textContent,
      colour: chipColour(food.kind),
      still,
    });
    chip.remove();
    this.swallow(food);
    await wait(230);
    this.max.kick(-2);
    this.burst(food);
    await wait(260);
    this.max.kick(-1.6);
    await wait(240);
    this.cheer(food);
    await wait(1250);
    void wait(700).then(() => {
      if (!this.eating) this.setPose(null);
    });
  }

  private swallow(food: Food) {
    this.setPose('chew');
    this.max.kick(-2.4);
    const fresh = !this.eaten.has(food.kind);
    this.eaten.add(food.kind);
    this.grams += food.grams;
    this.parts.plants.textContent = `${this.eaten.size} ${this.eaten.size === 1 ? 'plant' : 'plants'}`;
    void flyGain({
      layer: this.parts.fly,
      text: `+${food.grams} g`,
      from: { x: MAX_BOX.x + MAX_BOX.size * 0.78, y: MAX_BOX.y + MAX_BOX.size * 0.34 },
      to: () => this.local(this.parts.grams),
      still: this.hooks.still,
    }).then(() => {
      this.parts.grams.classList.remove('bump');
      this.parts.grams.getBoundingClientRect();
      this.parts.grams.classList.add('bump');
    });
    this.parts.bubble.dataset.fresh = fresh ? 'true' : 'false';
  }

  private cheer(food: Food) {
    this.setPose('joy');
    this.max.jump(430);
    setTimeout(() => {
      this.max.jump(360);
    }, 520);
    const fresh = this.parts.bubble.dataset.fresh === 'true';
    this.say(afterMeal(this.grams, food.grams, fresh), 3200);
    if (this.grams >= goalGrams && this.grams - food.grams < goalGrams) this.hooks.onGoal();
  }

  poke() {
    if (this.eating) return;
    const hungry = this.mood < 0.3;
    const line = this.pokeLine(hungry);
    this.pokes += 1;
    this.max.kick(hungry ? -1.4 : -2.2);
    if (!hungry) this.max.jump(260);
    this.say(line, 1700);
  }

  private pokeLine(hungry: boolean) {
    const lines = hungry ? pokeLines.hungry : pokeLines.fed;
    return lines[this.pokes % lines.length] ?? '';
  }
}
