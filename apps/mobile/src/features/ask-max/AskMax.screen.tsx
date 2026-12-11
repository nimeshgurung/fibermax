import { choreography, usePrefersReducedMotion } from '@fibermax/design-system';
import { useRootNavigationState } from 'expo-router';
import { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { closeScreen, setStatusBarOverDark } from '@/shared/navigation';
import { nextAsk } from './ask-max.store';
import type { CardActions } from './ask-max.types';
import { answerFor, kindFor, questionFor } from './ask-max.utils';
import { AskPill } from './AskPill.component';
import { FlightText, useFlight } from './Flight.component';
import { IslandView } from './Island.component';
import { useAskPlan } from './useAskPlan.hook';
import { useIsland } from './useIsland.hook';
import { usePill } from './usePill.hook';

const SHOW_LENGTH = 200;
const THINK_LEAD = 280;

type NavState = { index?: number; routes: readonly { name: string; state?: NavState }[] };

function activeName(state: NavState | undefined): string | undefined {
  if (!state) return undefined;
  return state.routes[state.index ?? 0]?.name;
}

function findTabs(state: NavState | undefined): NavState | undefined {
  return state?.routes
    .map((route) => (route.name === '(tabs)' ? route.state : findTabs(route.state)))
    .find(Boolean);
}

function useUnderlyingTab(): string {
  const root = useRootNavigationState() as NavState;
  return activeName(findTabs(root)) ?? 'today';
}

function useAskRun() {
  const reduceMotion = usePrefersReducedMotion();
  const tab = useUnderlyingTab();
  const ask = useAskPlan();
  const island = useIsland();
  const pill = usePill();
  const flight = useFlight();
  const startedRef = useRef(false);
  const leavingRef = useRef(false);
  const pause = (ms: number) =>
    new Promise<void>((resolve) => setTimeout(resolve, reduceMotion ? 0 : ms));

  const close = () => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    void island
      .close()
      .then(() => pause(SHOW_LENGTH))
      .then(() => {
        closeScreen();
      });
  };

  const run = async () => {
    const kind = kindFor(tab, nextAsk(tab));
    const text = questionFor(kind, ask.plan);
    await pill.listen(text);
    const rect = pill.send();
    const thinking = pause(THINK_LEAD).then(() => island.think());
    await flight.fly(text, rect);
    await thinking;
    await pause(choreography.thinking);
    if (!leavingRef.current) await island.open(answerFor(kind, ask.plan, ask.week));
  };

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    void run();
  });

  const actions: CardActions = {
    plan: ask.plan,
    week: ask.week,
    close,
    morph: (card) => {
      void island.morph(card);
    },
    add: (swap) => {
      ask.add(swap);
      close();
    },
    swapIn: (old, next) => {
      ask.swapIn(old, next);
      close();
    },
  };
  return { island, pill, flight, actions };
}

export function AskMaxScreen() {
  const { island, pill, flight, actions } = useAskRun();
  const cardOut = island.mode === 'card';
  useEffect(() => {
    setStatusBarOverDark(cardOut);
    return () => {
      setStatusBarOverDark(false);
    };
  }, [cardOut]);
  return (
    <View testID="ask-max-screen" style={StyleSheet.absoluteFill}>
      <AskPill pill={pill} />
      <FlightText flight={flight} />
      <IslandView island={island} actions={actions} />
    </View>
  );
}
