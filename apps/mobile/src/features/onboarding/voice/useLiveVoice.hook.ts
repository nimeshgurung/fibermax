import { duration } from '@fibermax/design-system';
import { AudioStudioModule, useAudioRecorder } from '@siteed/audio-studio';
import type { AudioDataEvent } from '@siteed/audio-studio';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSharedValue, withTiming } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { requestVoiceToken } from '@/shared/api';
import { awaitOpen, openDeepgramSocket, streamingRecording } from './deepgram.client';
import { pcmLevel, toPcmBuffer } from './pcm.utils';
import {
  closeVoiceSession,
  finaliseWords,
  goLive,
  hearWords,
  isEnded,
  newVoiceSession,
  pauseBeforeDone,
  sessionTranscript,
  writeAudio,
} from './voice-session.utils';
import type { VoiceSession } from './voice-session.utils';

type VoicePhase = 'idle' | 'connecting' | 'listening' | 'finishing';

type LiveVoiceOptions = {
  onFinished: (transcript: string) => void;
  onUnavailable: () => void;
};

type Recorder = ReturnType<typeof useAudioRecorder>;

type MicPermissions = { requestPermissionsAsync: () => Promise<{ granted: boolean }> };

async function micAllowed(): Promise<boolean> {
  const permissions = AudioStudioModule as MicPermissions;
  const { granted } = await permissions.requestPermissionsAsync();
  return granted;
}

async function connect(
  session: VoiceSession,
  recorder: Recorder,
  level: SharedValue<number>,
): Promise<WebSocket | null> {
  if (!(await micAllowed())) throw new Error('The microphone is not allowed.');
  const { token } = await requestVoiceToken();
  if (isEnded(session)) return null;
  await recorder.startRecording({
    ...streamingRecording,
    onAudioStream: (event: AudioDataEvent) => {
      const buffer = toPcmBuffer(event.data);
      level.set(withTiming(pcmLevel(buffer), { duration: duration.instant }));
      writeAudio(session, buffer);
      return Promise.resolve();
    },
  });
  if (isEnded(session)) return null;
  const socket = openDeepgramSocket(token);
  session.socket = socket;
  await awaitOpen(socket);
  return isEnded(session) ? null : socket;
}

type Heard = (words: string, changed: boolean) => void;

function listenTo(session: VoiceSession, socket: WebSocket, heard: Heard) {
  let last = '';
  socket.onmessage = (event: MessageEvent) => {
    if (!hearWords(session, event.data)) return;
    const now = sessionTranscript(session);
    const changed = now !== last;
    last = now;
    heard(now, changed);
  };
}

function usePause() {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clear = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
  }, []);
  const arm = useCallback(
    (ms: number, then: () => void) => {
      clear();
      timerRef.current = setTimeout(then, ms);
    },
    [clear],
  );
  return useMemo(() => ({ arm, clear }), [arm, clear]);
}

export function useLiveVoice(options: LiveVoiceOptions) {
  const latestRecorder = useAudioRecorder();
  const recorderRef = useRef(latestRecorder);
  const [phase, setPhase] = useState<VoicePhase>('idle');
  const [words, setWords] = useState('');
  const level = useSharedValue(0);
  const sessionRef = useRef<VoiceSession | null>(null);
  const optionsRef = useRef(options);
  const pause = usePause();

  useEffect(() => {
    optionsRef.current = options;
    recorderRef.current = latestRecorder;
  });

  const abandon = useCallback(
    (session: VoiceSession) => {
      pause.clear();
      closeVoiceSession(session);
      if (sessionRef.current === session) sessionRef.current = null;
      level.set(0);
      void recorderRef.current.stopRecording().catch(() => undefined);
    },
    [level, pause],
  );

  const finish = useCallback(async () => {
    const session = sessionRef.current;
    if (!session || session.ended) return;
    const live = session.ready;
    session.ended = true;
    setPhase('finishing');
    level.set(0);
    await recorderRef.current.stopRecording().catch(() => undefined);
    if (live) await finaliseWords(session);
    const transcript = sessionTranscript(session);
    abandon(session);
    setPhase('idle');
    if (live) optionsRef.current.onFinished(transcript);
  }, [abandon, level]);

  const start = useCallback(async () => {
    if (sessionRef.current) return;
    const session = newVoiceSession();
    sessionRef.current = session;
    setWords('');
    setPhase('connecting');
    try {
      const socket = await connect(session, recorderRef.current, level);
      if (!socket) {
        abandon(session);
        return;
      }
      const wait = (words: string) => {
        pause.arm(pauseBeforeDone(words), () => void finish());
      };
      listenTo(session, socket, (now, changed) => {
        setWords(now);
        if (changed) wait(now);
      });
      socket.onclose = socket.onerror = () => {
        void finish();
      };
      goLive(session, socket);
      wait('');
      setPhase('listening');
    } catch {
      const cancelled = isEnded(session);
      abandon(session);
      if (cancelled) return;
      setPhase('idle');
      optionsRef.current.onUnavailable();
    }
  }, [abandon, finish, level, pause]);

  useEffect(
    () => () => {
      const session = sessionRef.current;
      if (session) abandon(session);
    },
    [abandon],
  );

  return { phase, words, level, start, stop: finish };
}
