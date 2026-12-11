import {
  finaliseWaitMs,
  keepAliveEveryMs,
  readDeepgramWords,
  sendControl,
} from './deepgram.client';
import { joinTranscript } from './pcm.utils';

export type VoiceSession = {
  socket: WebSocket | null;
  ready: boolean;
  queued: ArrayBuffer[];
  finalWords: string;
  interimWords: string;
  keepAlive: ReturnType<typeof setInterval> | null;
  ended: boolean;
  onFinalised: (() => void) | null;
};

export function newVoiceSession(): VoiceSession {
  return {
    socket: null,
    ready: false,
    queued: [],
    finalWords: '',
    interimWords: '',
    keepAlive: null,
    ended: false,
    onFinalised: null,
  };
}

export function isEnded(session: VoiceSession): boolean {
  return session.ended;
}

export function sessionTranscript(session: VoiceSession): string {
  return joinTranscript(session.finalWords, session.interimWords);
}

export function writeAudio(session: VoiceSession, buffer: ArrayBuffer) {
  const { socket } = session;
  if (session.ready && socket?.readyState === WebSocket.OPEN) {
    socket.send(buffer);
    return;
  }
  if (!session.ended) session.queued.push(buffer);
}

const PAUSE = { silentMs: 9000, startingMs: 4500, settledMs: 2600, settledWords: 3 } as const;

export function pauseBeforeDone(transcript: string): number {
  const words = transcript.trim().split(/\s+/).filter(Boolean).length;
  if (words === 0) return PAUSE.silentMs;
  return words < PAUSE.settledWords ? PAUSE.startingMs : PAUSE.settledMs;
}

export function hearWords(session: VoiceSession, data: unknown): boolean {
  const words = readDeepgramWords(data);
  if (!words) return false;
  if (words.isFinal) {
    session.finalWords = joinTranscript(session.finalWords, words.transcript);
    session.interimWords = '';
  } else if (words.transcript) {
    session.interimWords = words.transcript;
  }
  if (words.fromFinalize) session.onFinalised?.();
  return true;
}

export function goLive(session: VoiceSession, socket: WebSocket) {
  for (const chunk of session.queued) socket.send(chunk);
  session.queued = [];
  session.ready = true;
  session.keepAlive = setInterval(() => {
    sendControl(socket, 'KeepAlive');
  }, keepAliveEveryMs);
}

export function finaliseWords(session: VoiceSession): Promise<void> {
  const { socket } = session;
  if (socket?.readyState !== WebSocket.OPEN) return Promise.resolve();
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, finaliseWaitMs);
    session.onFinalised = () => {
      clearTimeout(timer);
      resolve();
    };
    sendControl(socket, 'Finalize');
  });
}

export function closeVoiceSession(session: VoiceSession) {
  session.ended = true;
  session.ready = false;
  session.queued = [];
  session.onFinalised = null;
  if (session.keepAlive !== null) clearInterval(session.keepAlive);
  session.keepAlive = null;
  const { socket } = session;
  session.socket = null;
  if (!socket) return;
  socket.onmessage = null;
  socket.onclose = null;
  socket.onerror = null;
  sendControl(socket, 'CloseStream');
  socket.close();
}
