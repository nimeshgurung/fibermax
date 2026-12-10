import { between, clamp, lerp, noise, seededRandom, smoothstep, TAU } from './colony-math.utils';
import { drawMicrobe, microbeColours } from './microbe-drawing.utils';

const HOMES = 50;
const AMBIENT = 20;
const FRAME_GAP_MS = 31;

export type Box = {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
};

type GardenScene = {
  stage: () => Box;
  quiet: () => readonly Box[];
  emitter: () => { x: number; y: number };
  kinds: () => readonly number[];
  mood: () => number;
};

type Home = { x: number; y: number; depth: number; jitter: number; phase: number; angle: number };
type Drifter = Home & { kind: number };
type Particle = {
  kind: number;
  born: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  gone: number;
};
type Sprite = HTMLCanvasElement & { scale?: number };

export class Garden {
  private context: CanvasRenderingContext2D | null;
  private width = 0;
  private height = 0;
  private density = 1;
  private homes: Home[] = [];
  private drifters: Drifter[] = [];
  private particles: (Particle | null)[] = [];
  private quietBoxes: readonly Box[] = [];
  private last = -1;
  private sprites = new Map<string, Sprite>();
  private spriteKey = '';
  private stillSignature = '';

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly scene: GardenScene,
    private readonly still: boolean,
  ) {
    this.context = canvas.getContext('2d');
  }

  quietAt(x: number, y: number): number {
    let distance = 1e9;
    for (const box of this.quietBoxes) {
      const dx = Math.max(box.left - x, 0, x - box.right);
      const dy = Math.max(box.top - y, 0, y - box.bottom);
      distance = Math.min(distance, Math.hypot(dx, dy));
    }
    return lerp(0.12, 1, smoothstep(0, 110, distance));
  }

  private scatter(seed: number, count: number, keepOut: number, gap: number) {
    const random = seededRandom(seed);
    const stage = this.scene.stage();
    const out: Home[] = [];
    let spacing = Math.sqrt((this.width * this.height) / (count * gap));
    let tries = 0;
    const inStage = (x: number, y: number) =>
      x > stage.left - keepOut &&
      x < stage.right + keepOut &&
      y > stage.top - keepOut &&
      y < stage.bottom + keepOut;
    const crowded = (x: number, y: number) =>
      out.some((q) => (q.x - x) ** 2 + (q.y - y) ** 2 < spacing * spacing);
    while (out.length < count && tries++ < 8000) {
      if (tries % 500 === 0) spacing *= 0.9;
      const x = random() * this.width;
      const y = random() * this.height;
      if (inStage(x, y)) continue;
      if (this.quietAt(x, y) < 0.5 && random() < 0.8) continue;
      if (crowded(x, y)) continue;
      out.push({
        x,
        y,
        depth: random(),
        jitter: random(),
        phase: random() * 50,
        angle: random() * TAU,
      });
    }
    return { out, stage };
  }

  layout(width: number, height: number, pixelRatio: number) {
    this.density = Math.min(1.5, pixelRatio || 1);
    this.width = width;
    this.height = height;
    this.canvas.width = Math.round(width * this.density);
    this.canvas.height = Math.round(height * this.density);
    this.quietBoxes = this.scene.quiet();
    const { out, stage } = this.scatter(23, HOMES, 56, 1.7);
    const cx = stage.left + stage.width / 2;
    const cy = stage.top + stage.height * 0.24;
    const reach = (home: Home) =>
      Math.hypot(home.x - cx, (home.y - cy) * 1.25) * (0.75 + home.jitter * 0.5);
    this.homes = out.sort((a, b) => reach(a) - reach(b));
    this.drifters = this.scatter(57, AMBIENT, -60, 1.1).out.map((home, i) => ({
      ...home,
      kind: i % 8,
    }));
    this.stillSignature = '';
    this.last = -1;
  }

  private sprite(kind: number, blur: number): Sprite {
    const key = `${kind}:${blur}`;
    const cached = this.sprites.get(key);
    if (cached) return cached;
    const scale = 4.6 * this.density;
    const pad = blur * 2.5 * this.density;
    const side = Math.ceil(56 * scale + pad * 2);
    const sprite: Sprite = document.createElement('canvas');
    sprite.width = sprite.height = side;
    const context = sprite.getContext('2d');
    const mood = this.scene.mood();
    if (context) {
      if (blur) context.filter = `blur(${blur * this.density}px)`;
      context.setTransform(scale, 0, 0, scale, side / 2, side / 2);
      drawMicrobe(context, {
        shape: kind < 0 ? kind & 1 : kind % 10,
        x: 0,
        y: 0,
        angle: 0,
        scale: 1,
        colours: microbeColours(kind, blur ? lerp(0.3, 1, mood) : mood),
        wiggle: 1,
      });
    }
    sprite.scale = scale;
    this.sprites.set(key, sprite);
    return sprite;
  }

  private sync(time: number) {
    const kinds = this.scene.kinds();
    const count = Math.min(kinds.length, this.homes.length);
    const origin: { point: { x: number; y: number } | null } = { point: null };
    for (let i = 0; i < count; i++) this.syncOne(i, { kind: kinds[i] ?? -1, time }, origin);
    for (let i = count; i < this.particles.length; i++) {
      const particle = this.particles[i];
      if (particle && !particle.gone) particle.gone = time;
    }
    return kinds.length;
  }

  private syncOne(
    i: number,
    wanted: { kind: number; time: number },
    origin: { point: { x: number; y: number } | null },
  ) {
    const particle = this.particles[i];
    const home = this.homes[i];
    if (!home) return;
    if (!particle || particle.gone) {
      origin.point ??= this.scene.emitter();
      this.particles[i] = this.launch(home, origin.point, {
        kind: wanted.kind,
        born: wanted.time + (particle ? 0 : i * 0.03),
      });
    } else if (particle.kind !== wanted.kind) {
      particle.kind = wanted.kind;
      particle.born = wanted.time;
    }
  }

  private launch(
    home: Home,
    origin: { x: number; y: number },
    birth: { kind: number; born: number },
  ) {
    const particle: Particle = { ...birth, x: home.x, y: home.y, vx: 0, vy: 0, gone: 0 };
    if (this.still) return particle;
    const dx = home.x - origin.x;
    const dy = home.y - origin.y;
    const length = Math.hypot(dx, dy) || 1;
    const speed = between(520, 880);
    particle.x = origin.x + between(-20, 20);
    particle.y = origin.y + between(-20, 20);
    particle.vx = (dx / length) * speed;
    particle.vy = (dy / length) * speed - 140;
    return particle;
  }

  private put(
    sprite: Sprite,
    place: { x: number; y: number; angle: number; size: number },
    alpha: number,
  ) {
    if (!this.context) return;
    const d = this.density;
    const width = (sprite.width * place.size) / (sprite.scale ?? 1);
    const cos = Math.cos(place.angle);
    const sin = Math.sin(place.angle);
    this.context.globalAlpha = alpha;
    this.context.setTransform(d * cos, d * sin, -d * sin, d * cos, place.x * d, place.y * d);
    this.context.drawImage(sprite, -width / 2, -width / 2, width, width);
  }

  draw(ms: number) {
    const context = this.context;
    if (!context || !this.due(ms)) return;
    const time = ms / 1000;
    const dt = this.last < 0 ? 0 : clamp((ms - this.last) / 1000, 0, 0.06);
    this.last = ms;
    const mood = this.scene.mood();
    const key = this.refreshSprites(mood);
    const count = this.sync(time);
    if (this.unchanged([key, count, this.width, this.height].join())) return;
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.drawDrifters(time, mood);
    this.drawParticles(time, dt, mood);
    context.globalAlpha = 1;
  }

  private due(ms: number) {
    if (!this.homes.length || !this.canvas.offsetParent) return false;
    return this.still || ms - this.last >= FRAME_GAP_MS;
  }

  private refreshSprites(mood: number) {
    const key = `0:${String(Math.round(mood * 24))}`;
    if (key !== this.spriteKey) {
      this.spriteKey = key;
      this.sprites.clear();
    }
    return key;
  }

  private unchanged(signature: string) {
    if (!this.still) return false;
    if (signature === this.stillSignature) return true;
    this.stillSignature = signature;
    return false;
  }

  private drawDrifters(time: number, mood: number) {
    const vivid = Math.pow(mood, 0.62);
    for (const home of this.drifters) {
      const x = home.x + noise(time * 0.02 + home.phase, 1) * 60;
      const y = home.y + noise(time * 0.02 + home.phase, 2) * 50;
      const angle = home.angle + noise(time * 0.015 + home.phase, 3) * 0.8;
      const alpha = (0.17 + 0.13 * vivid) * this.quietAt(x, y);
      this.put(this.sprite(home.kind, 3), { x, y, angle, size: 6 + home.depth * 4 }, alpha);
    }
  }

  private drawParticles(time: number, dt: number, mood: number) {
    const clock = { time, dt, live: 0.35 + 0.65 * mood };
    for (let i = 0; i < this.particles.length; i++) this.drawParticle(i, clock);
  }

  private drawParticle(i: number, clock: { time: number; dt: number; live: number }) {
    const particle = this.particles[i];
    const home = this.homes[i];
    if (!particle || !home) return;
    const { time, live } = clock;
    if (particle.gone && time - particle.gone > 0.6) {
      this.particles[i] = null;
      return;
    }
    this.step(particle, home, clock);
    const shown = this.still ? 1 : clamp((time - particle.born) / 0.7);
    if (shown <= 0) return;
    const angle = home.angle + noise(time * 0.03 * live + home.phase, 3) * 1.1 * live;
    const size = (1.9 + home.depth * 1.7) * (0.55 + 0.45 * shown);
    const alpha = this.particleAlpha(particle, home, { time, shown });
    this.put(this.sprite(particle.kind, 0), { x: particle.x, y: particle.y, angle, size }, alpha);
  }

  private particleAlpha(particle: Particle, home: Home, at: { time: number; shown: number }) {
    const fade = particle.gone ? 1 - clamp((at.time - particle.gone) / 0.6) : 1;
    return (
      (0.42 + 0.45 * home.depth) *
      (particle.kind < 0 ? 0.5 : 1) *
      this.quietAt(particle.x, particle.y) *
      fade *
      Math.min(1, at.shown * 2)
    );
  }

  private step(particle: Particle, home: Home, clock: { time: number; dt: number; live: number }) {
    const { time, dt, live } = clock;
    const targetX = home.x + noise(time * 0.045 * live + home.phase, 1) * 46 * live;
    const targetY = home.y + noise(time * 0.045 * live + home.phase, 2) * 38 * live;
    if (this.still) {
      particle.x = targetX;
      particle.y = targetY;
      return;
    }
    particle.vx += ((targetX - particle.x) * 2.4 - particle.vx * 2.1) * dt;
    particle.vy += ((targetY - particle.y) * 2.4 - particle.vy * 2.1) * dt;
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
  }
}
