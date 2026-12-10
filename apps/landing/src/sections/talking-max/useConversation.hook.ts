import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import type { PhoneLink } from '../../shared/phone';
import type { Reply, Turn } from './conversation.data';
import { nudge, openTurn, reactTo, startTalk } from './conversation.utils';
import type { Talk } from './conversation.utils';
import type { MaxControls } from './max-motion.utils';
import { Speaker } from './speaker.utils';
import type { View } from './speaker.utils';
import { hush } from './voice.utils';

const FIRST_LINE_MS = 900;
const IDLE_MS = 26000;

type Options = {
  link: PhoneLink | null;
  still: boolean;
  sound: boolean;
  motionRef: RefObject<MaxControls | null>;
};

export function useConversation({ link, still, sound, motionRef }: Options) {
  const [view, setView] = useState<View>({ bubble: null, replies: [] });
  const talkRef = useRef<Talk>(startTalk());
  const speakerRef = useRef<Speaker | null>(null);
  const soundOnRef = useRef(sound);
  const idleRef = useRef(0);

  const play = useCallback((turn: Turn | null, cutIn = false) => {
    clearTimeout(idleRef.current);
    if (turn) speakerRef.current?.say(turn, cutIn);
  }, []);

  useEffect(() => {
    soundOnRef.current = sound;
    if (!sound) hush();
  }, [sound]);

  useEffect(() => {
    const voice = new Speaker({
      render: setView,
      pose: (pose) => {
        motionRef.current?.setPose(pose);
      },
      react: (mood) => {
        motionRef.current?.cheer(mood === 'joy');
      },
      still,
      sound: () => soundOnRef.current,
      settled: () => {
        clearTimeout(idleRef.current);
        idleRef.current = setTimeout(() => {
          const nudged = nudge(talkRef.current);
          talkRef.current = nudged.talk;
          play(nudged.turn);
        }, IDLE_MS);
      },
    });
    speakerRef.current = voice;
    const opened = openTurn(talkRef.current, 'hello');
    talkRef.current = opened.talk;
    const start = setTimeout(() => {
      voice.say(opened.turn);
    }, FIRST_LINE_MS);
    return () => {
      clearTimeout(start);
      clearTimeout(idleRef.current);
      voice.stop();
      hush();
    };
  }, [still, motionRef, play]);

  useEffect(() => {
    if (!link) return undefined;
    return link.subscribe((event) => {
      const reacted = reactTo(talkRef.current, event);
      talkRef.current = reacted.talk;
      play(reacted.turn, true);
    });
  }, [link, play]);

  const choose = useCallback(
    (reply: Reply) => {
      if (!('to' in reply)) return;
      const opened = openTurn(talkRef.current, reply.to);
      talkRef.current = opened.talk;
      setView((current) => ({ ...current, replies: [] }));
      play(opened.turn);
    },
    [play],
  );

  return { view, choose };
}
