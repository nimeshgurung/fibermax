import { afterEach, describe, expect, it, vi } from 'vitest';
import type { PhoneEvent } from '../../shared/phone';
import type { Reply, Turn } from './conversation.data';
import { nudge, openTurn, reactTo, startTalk } from './conversation.utils';
import type { Talk } from './conversation.utils';
import { Speaker } from './speaker.utils';
import type { View } from './speaker.utils';
import { speakAloud } from './voice.utils';

const lentils = { name: 'lentils', plant: true };
const toast = { name: 'white toast', plant: false };

function react(talk: Talk, ...events: PhoneEvent[]) {
  let current = talk;
  const turns: (Turn | null)[] = [];
  for (const event of events) {
    const reacted = reactTo(current, event);
    current = reacted.talk;
    turns.push(reacted.turn);
  }
  return { talk: current, turns };
}

const offersSignUp = (replies: readonly Reply[] = []) => replies.some((reply) => 'signUp' in reply);

describe('talking Max', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('walks a visitor from hello to the sign-up in a few taps', () => {
    let { talk, turn } = openTurn(startTalk(), 'hello');
    let taps = 0;
    while (!offersSignUp(turn.replies) && taps < 12) {
      const next = turn.replies?.find((reply) => 'to' in reply);
      if (!next || !('to' in next)) break;
      ({ talk, turn } = openTurn(talk, next.to));
      taps += 1;
    }
    expect(offersSignUp(turn.replies)).toBe(true);
    expect(taps).toBeLessThan(12);
  });

  it('cheers a plant meal by name, then keeps the talk going', () => {
    const { turns } = react(
      startTalk(),
      { type: 'logged', foods: [lentils, toast] },
      { type: 'logged', foods: [lentils] },
    );
    const [first, second] = turns;
    expect(first?.lines[0]?.startsWith('Lentils!')).toBe(true);
    expect(first?.mood).toBe('joy');
    expect(first?.lines.length).toBeGreaterThan(second?.lines.length ?? 0);
    expect(second?.replies?.length).toBeGreaterThan(0);
  });

  it('is gentle about a meal with no plants in it', () => {
    const { turns } = react(startTalk(), { type: 'logged', foods: [toast] });
    expect(turns[0]?.mood).toBe('tired');
    expect(turns[0]?.lines[0]?.startsWith('White toast?')).toBe(true);
  });

  it('celebrates the meal that reaches the daily goal', () => {
    const plain = react(startTalk(), { type: 'logged', foods: [lentils] }).turns[0];
    const full = react(
      startTalk(),
      { type: 'goal', grams: 31 },
      { type: 'logged', foods: [lentils] },
    ).turns;
    expect(full[0]).toBeNull();
    expect(full[1]?.mood).toBe('joy');
    expect(full[1]?.lines).not.toEqual(plain?.lines);
  });

  it('comments on each tab, the camera and a new theme only once', () => {
    const { turns } = react(
      startTalk(),
      { type: 'tab', tab: 'plan' },
      { type: 'tab', tab: 'plan' },
      { type: 'camera' },
      { type: 'camera' },
      { type: 'theme', index: 2 },
      { type: 'theme', index: 3 },
      { type: 'tab', tab: 'today' },
    );
    expect(turns.map((turn) => turn !== null)).toEqual([
      true,
      false,
      true,
      false,
      true,
      false,
      false,
    ]);
  });

  it('nudges an idle visitor at most once', () => {
    const first = nudge(startTalk());
    expect(first.turn).not.toBeNull();
    expect(nudge(first.talk).turn).toBeNull();
  });

  it('types each line word by word, moves his mouth, then offers the replies', async () => {
    vi.useFakeTimers();
    const views: View[] = [];
    const poses: (string | null)[] = [];
    const settled = vi.fn();
    const speaker = new Speaker({
      render: (view) => views.push(view),
      pose: (pose) => poses.push(pose),
      react: vi.fn(),
      still: false,
      sound: () => false,
      settled,
    });
    const { turn } = openTurn(startTalk(), 'hungry');
    speaker.say(turn);
    await vi.runAllTimersAsync();

    const last = views.at(-1);
    const lastLine = turn.lines.at(-1) ?? '';
    expect(views.some((view) => view.bubble?.typing)).toBe(true);
    expect(last?.bubble?.words.join(' ')).toBe(lastLine);
    expect(last?.bubble?.shown).toBe(lastLine.split(' ').length);
    expect(last?.replies).toEqual(turn.replies);
    expect(poses).toContain('open');
    expect(settled).toHaveBeenCalledTimes(1);
  });

  it('stays quiet where the browser cannot speak', async () => {
    await expect(speakAloud('Hey, I’m Max.')).resolves.toBeUndefined();
  });
});
