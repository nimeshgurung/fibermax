import type { LoggedFood, PhoneEvent } from '../../shared/phone';
import { pokeLines, reactions, topicLabels, topicOrder, turns } from './conversation.data';
import type { Reply, Turn, TurnId } from './conversation.data';

export type Talk = {
  told: readonly TurnId[];
  meals: number;
  usedPhoto: boolean;
  goalReached: boolean;
  seen: readonly string[];
};

export const startTalk = (): Talk => ({
  told: [],
  meals: 0,
  usedPhoto: false,
  goalReached: false,
  seen: [],
});

const tell = (talk: Talk, id: TurnId): Talk =>
  talk.told.includes(id) ? talk : { ...talk, told: [...talk.told, id] };

const see = (talk: Talk, key: string): Talk => ({ ...talk, seen: [...talk.seen, key] });

export function openTurn(talk: Talk, id: TurnId): { talk: Talk; turn: Turn } {
  const base = id === 'hello' ? { ...talk, told: [] } : talk;
  return { talk: tell(base, id), turn: turns[id] };
}

function followUps(talk: Talk): Reply[] {
  const open = topicOrder.filter(
    (id) => !talk.told.includes(id) && !(id === 'photo' && talk.usedPhoto),
  );
  const [next] = open;
  if (!next) return [{ label: 'Tell me again', to: 'close' }];
  const replies: Reply[] = [{ label: topicLabels[next] ?? 'Go on', to: next }];
  if (next !== 'close' && open.includes('close')) replies.push({ label: 'I’m in', to: 'close' });
  return replies;
}

const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

function namesOf(foods: readonly LoggedFood[]): string {
  const names = foods.map((food) => food.name.toLowerCase()).filter((name) => name.length > 0);
  const listed =
    names.length > 1
      ? `${names.slice(0, -1).join(', ')} and ${names.at(-1) ?? ''}`
      : names.join('');
  return capitalise(listed);
}

function mealTurn(talk: Talk, foods: readonly LoggedFood[]): Turn {
  const plants = foods.filter((food) => food.plant);
  const replies = followUps(talk);
  if (plants.length === 0) {
    return {
      lines: [`${namesOf(foods)}? ${reactions.nibble}`, reactions.noGuilt],
      mood: 'tired',
      replies,
    };
  }
  if (talk.goalReached) return { lines: [reactions.full, reactions.party], mood: 'joy', replies };
  const [first] = plants;
  const lead = capitalise(first?.name.toLowerCase() ?? '');
  if (talk.meals > 0) return { lines: [`${lead}! ${reactions.moreMeal}`], mood: 'joy', replies };
  return { lines: [`${lead}! ${reactions.lookAtThem}`, reactions.firstMeal], mood: 'joy', replies };
}

function once(talk: Talk, key: string, turn: Turn): { talk: Talk; turn: Turn | null } {
  if (talk.seen.includes(key)) return { talk, turn: null };
  return { talk: see(talk, key), turn };
}

export function reactTo(talk: Talk, event: PhoneEvent): { talk: Talk; turn: Turn | null } {
  switch (event.type) {
    case 'logged': {
      const turn = mealTurn(talk, event.foods);
      return { talk: { ...talk, meals: talk.meals + 1, goalReached: false }, turn };
    }
    case 'goal':
      return { talk: { ...talk, goalReached: true }, turn: null };
    case 'camera':
      return once({ ...talk, usedPhoto: true }, 'camera', { lines: [reactions.camera] });
    case 'tab':
      if (event.tab === 'plan')
        return once(tell(talk, 'plan'), 'plan', { lines: [reactions.planTab] });
      if (event.tab === 'collections') {
        const turn = { lines: [reactions.collectionsTab] };
        return once(tell(talk, 'collections'), 'collections', turn);
      }
      return { talk, turn: null };
    case 'said':
      if (!pokeLines.includes(event.text)) return { talk, turn: null };
      return once(talk, 'poke', { lines: [reactions.poked, reactions.gentle], mood: 'joy' });
    case 'theme':
      return once(talk, 'theme', { lines: [reactions.theme], mood: 'joy' });
  }
}

export function nudge(talk: Talk): { talk: Talk; turn: Turn | null } {
  return once(talk, 'nudge', { lines: [reactions.nudge] });
}

export function lineTiming(line: string, still: boolean) {
  const words = line.split(' ');
  if (still) return { typing: 0, perWord: 0, after: 900 + words.length * 120 };
  return {
    typing: Math.min(1100, 420 + line.length * 9),
    perWord: 150,
    after: 900 + words.length * 110,
  };
}
