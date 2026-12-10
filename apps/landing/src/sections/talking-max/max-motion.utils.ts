export type Pose = 'idle' | 'open' | 'joy' | 'tired' | 'chew';
type ShownPose = Exclude<Pose, 'chew'>;

type MaxParts = {
  body: HTMLElement;
  shadow: HTMLElement;
  poses: Readonly<Record<ShownPose, HTMLElement>>;
};

export function readParts(body: HTMLElement | null, shadow: HTMLElement | null): MaxParts | null {
  if (!body || !shadow) return null;
  const poses = {} as Record<ShownPose, HTMLElement>;
  for (const image of body.querySelectorAll<HTMLElement>('[data-pose]')) {
    poses[image.dataset.pose as ShownPose] = image;
  }
  return { body, shadow, poses };
}

export class MaxMotion {
  pose: Pose | null = null;
  shown: ShownPose | '' = '';
  hop = 0;
  private hopVelocity = 0;
  private squash = 0;
  private squashVelocity = 0;
  private nextBlink = 2;
  private blinkEnd = 0;

  constructor(
    private readonly parts: MaxParts,
    private readonly still: boolean,
  ) {}

  kick(velocity: number) {
    if (!this.still) this.squashVelocity += velocity;
  }

  jump(velocity: number) {
    if (!this.still && this.hop <= 0) this.hopVelocity = velocity;
  }

  private shownPose(mood: number): ShownPose {
    const wanted = this.pose ?? (mood < 0.2 ? 'tired' : 'idle');
    return wanted === 'chew' ? 'idle' : wanted;
  }

  private choosePose(time: number, mood: number): ShownPose {
    const shown = this.shownPose(mood);
    if (this.blinkDue(time, shown)) {
      this.blinkEnd = time + 0.13;
      this.nextBlink = time + 1.6 + Math.random() * 2.4;
    }
    this.parts.body.classList.toggle('blink', shown === 'idle' && time < this.blinkEnd);
    this.show(shown);
    return shown;
  }

  private blinkDue(time: number, shown: ShownPose) {
    return shown === 'idle' && this.pose !== 'chew' && !this.still && time > this.nextBlink;
  }

  private show(shown: ShownPose) {
    if (shown === this.shown) return;
    if (this.shown) this.parts.poses[this.shown].classList.remove('on');
    this.parts.poses[shown].classList.add('on');
    this.shown = shown;
  }

  private spring(dt: number) {
    this.squashVelocity += (-this.squash * 320 - this.squashVelocity * 14) * dt;
    this.squash += this.squashVelocity * dt;
    if (this.hop > 0 || this.hopVelocity > 0) {
      this.hopVelocity -= 1500 * dt;
      this.hop += this.hopVelocity * dt;
      if (this.hop <= 0) {
        this.hop = 0;
        this.hopVelocity = 0;
        this.kick(-1.6);
      }
    }
  }

  step(time: number, dt: number, mood: number) {
    this.choosePose(time, mood);
    this.spring(dt);
    const breath = this.still ? 0 : Math.sin(time * (mood < 0.3 ? 1.3 : 2)) * 0.012;
    const scaleY = 1 + breath + this.squash;
    const scaleX = 1 - this.squash * 0.7 - breath * 0.5;
    this.parts.body.style.transform = `translateY(${(-this.hop).toFixed(1)}px) rotate(${(0).toFixed(2)}deg) scale(${scaleX.toFixed(4)},${scaleY.toFixed(4)})`;
    this.parts.shadow.style.transform = `scale(${(1 - this.hop / 160).toFixed(3)})`;
    this.parts.shadow.style.opacity = (1 - this.hop / 110).toFixed(2);
  }
}

export type MaxControls = {
  setPose: (pose: Pose | null) => void;
  cheer: (joyful: boolean) => void;
};

const JUMP = 430;
const SLUMP = -1.4;

export function controlsFor(max: MaxMotion): MaxControls {
  return {
    setPose: (pose) => {
      max.pose = pose;
    },
    cheer: (joyful) => {
      if (joyful) max.jump(JUMP);
      else max.kick(SLUMP);
    },
  };
}
