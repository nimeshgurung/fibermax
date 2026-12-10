import type { Mood, Reply, Turn } from './conversation.data';
import { lineTiming } from './conversation.utils';
import type { Pose } from './max-motion.utils';
import { speakAloud } from './voice.utils';

export type Bubble = { id: number; words: readonly string[]; shown: number; typing: boolean };

export type View = { bubble: Bubble | null; replies: readonly Reply[] };

type SpeakerHooks = {
  render: (view: View) => void;
  pose: (pose: Pose | null) => void;
  react: (mood: Mood) => void;
  still: boolean;
  sound: () => boolean;
  settled: () => void;
};

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

export class Speaker {
  private pending: Turn[] = [];
  private replies: readonly Reply[] = [];
  private bubble: Bubble | null = null;
  private running = false;
  private cut = false;
  private stopped = false;
  private lineId = 0;

  constructor(private readonly hooks: SpeakerHooks) {}

  say(turn: Turn, cutIn = false) {
    if (cutIn && this.running) this.cut = true;
    this.pending.push(turn);
    if (!this.running) void this.run();
  }

  stop() {
    this.stopped = true;
  }

  private interrupted() {
    return this.cut || this.stopped;
  }

  private show(bubble: Bubble | null, replies: readonly Reply[] = []) {
    this.bubble = bubble;
    this.hooks.render({ bubble, replies });
  }

  private async run() {
    this.running = true;
    this.show(this.bubble);
    for (let turn = this.pending.shift(); turn && !this.stopped; turn = this.pending.shift()) {
      this.cut = false;
      for (const line of turn.lines) {
        if (this.interrupted()) break;
        await this.speak(line, turn.mood);
      }
      if (turn.replies) this.replies = turn.replies;
    }
    this.running = false;
    if (this.stopped) return;
    this.show(this.bubble, this.replies);
    this.hooks.settled();
  }

  private async speak(line: string, mood: Mood | undefined) {
    const { still } = this.hooks;
    const timing = lineTiming(line, still);
    const words = line.split(' ');
    const id = ++this.lineId;
    this.hooks.pose(null);
    if (timing.typing > 0) {
      this.show({ id, words, shown: 0, typing: true });
      await wait(timing.typing);
    }
    const voice = this.hooks.sound() ? speakAloud(line) : Promise.resolve();
    if (still) {
      this.show({ id, words, shown: words.length, typing: false });
    } else {
      for (let shown = 1; shown <= words.length; shown++) {
        this.show({ id, words, shown, typing: false });
        this.hooks.pose('open');
        await wait(timing.perWord * 0.55);
        this.hooks.pose('idle');
        await wait(timing.perWord * 0.45 + ((shown * 37) % 60));
      }
    }
    this.hooks.pose(mood ?? null);
    if (mood) this.hooks.react(mood);
    await Promise.all([wait(timing.after), voice]);
  }
}
