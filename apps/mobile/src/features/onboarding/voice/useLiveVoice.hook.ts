import { duration } from '@fibermax/design-system';
import { AudioStudioModule, useAudioRecorder } from '@siteed/audio-studio';
import type { AudioDataEvent } from '@siteed/audio-studio';
import { useCallback, useEffect, useRef, useState } from 'react';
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
  sessionTranscript,
  writeAudio,
} from './voice-session.utils';
import type { VoiceSession } from './voice-session.utils';

export type VoicePhase = 'idle' | 'connecting' | 'listening' | 'finishing';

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

export function useLiveVoice(options: LiveVoiceOptions) {
  const recorder = useAudioRecorder();
  const [phase, setPhase] = useState<VoicePhase>('idle');
  const [words, setWords] = useState('');
  const level = useSharedValue(0);
  const sessionRef = useRef<VoiceSession | null>(null);
  const optionsRef = useRef(options);

  useEffect(() => {
    optionsRef.current = options;
  });

  const abandon = useCallback(
    (session: VoiceSession) => {
      closeVoiceSession(session);
      if (sessionRef.current === session) sessionRef.current = null;
      level.set(0);
      void recorder.stopRecording().catch(() => undefined);
    },
    [level, recorder],
  );

  const finish = useCallback(async () => {
    const session = sessionRef.current;
    if (!session || session.ended) return;
    const live = session.ready;
    session.ended = true;
    setPhase('finishing');
    level.set(0);
    await recorder.stopRecording().catch(() => undefined);
    if (live) await finaliseWords(session);
    const transcript = sessionTranscript(session);
    abandon(session);
    setPhase('idle');
    if (live) optionsRef.current.onFinished(transcript);
  }, [abandon, level, recorder]);

  const start = useCallback(async () => {
    if (sessionRef.current) return;
    const session = newVoiceSession();
    sessionRef.current = session;
    setWords('');
    setPhase('connecting');
    try {
      const socket = await connect(session, recorder, level);
      if (!socket) {
        abandon(session);
        return;
      }
      socket.onmessage = (event: MessageEvent) => {
        if (hearWords(session, event.data)) setWords(sessionTranscript(session));
      };
      socket.onclose = socket.onerror = () => {
        void finish();
      };
      goLive(session, socket);
      setPhase('listening');
    } catch {
      const cancelled = isEnded(session);
      abandon(session);
      if (cancelled) return;
      setPhase('idle');
      optionsRef.current.onUnavailable();
    }
  }, [abandon, finish, level, recorder]);

  useEffect(
    () => () => {
      const session = sessionRef.current;
      if (session) abandon(session);
    },
    [abandon],
  );

  return { phase, words, level, start, stop: finish };
}
