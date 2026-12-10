import type { RecordingConfig } from '@siteed/audio-studio';

const DEEPGRAM_LISTEN_URL =
  'wss://api.deepgram.com/v1/listen?' +
  'model=nova-3&language=en&smart_format=true' +
  '&encoding=linear16&sample_rate=16000&channels=1' +
  '&interim_results=true&utterance_end_ms=1500';

const OPEN_TIMEOUT_MS = 10_000;

export const keepAliveEveryMs = 5_000;

export const finaliseWaitMs = 1_200;

export const streamingRecording: Omit<RecordingConfig, 'onAudioStream'> = {
  sampleRate: 16000,
  channels: 1,
  encoding: 'pcm_16bit',
  interval: 100,
  keepAwake: true,
  enableProcessing: false,
  output: { primary: { enabled: false } },
};

type DeepgramMessage = {
  type?: string;
  is_final?: boolean;
  from_finalize?: boolean;
  channel?: { alternatives?: { transcript?: string }[] };
};

type DeepgramWords = {
  transcript: string;
  isFinal: boolean;
  fromFinalize: boolean;
};

type NativeWebSocket = new (
  url: string,
  protocols: string | string[] | null,
  options: { headers: Record<string, string> },
) => WebSocket;

export function openDeepgramSocket(token: string): WebSocket {
  const WithHeaders = WebSocket as unknown as NativeWebSocket;
  return new WithHeaders(DEEPGRAM_LISTEN_URL, null, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function awaitOpen(socket: WebSocket): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error('Deepgram did not open in time.'));
    }, OPEN_TIMEOUT_MS);
    socket.onopen = () => {
      clearTimeout(timer);
      resolve();
    };
    socket.onerror = () => {
      clearTimeout(timer);
      reject(new Error('Deepgram refused the connection.'));
    };
    socket.onclose = () => {
      clearTimeout(timer);
      reject(new Error('Deepgram closed before it opened.'));
    };
  });
}

export function readDeepgramWords(data: unknown): DeepgramWords | null {
  try {
    const message = JSON.parse(String(data)) as DeepgramMessage;
    if (message.type !== 'Results') return null;
    return {
      transcript: message.channel?.alternatives?.[0]?.transcript ?? '',
      isFinal: message.is_final === true,
      fromFinalize: message.from_finalize === true,
    };
  } catch {
    return null;
  }
}

export function isUtteranceEnd(data: unknown): boolean {
  try {
    return (JSON.parse(String(data)) as DeepgramMessage).type === 'UtteranceEnd';
  } catch {
    return false;
  }
}

export function sendControl(
  socket: WebSocket | null,
  type: 'KeepAlive' | 'Finalize' | 'CloseStream',
) {
  if (socket?.readyState !== WebSocket.OPEN) return;
  try {
    socket.send(JSON.stringify({ type }));
  } catch {
    return;
  }
}
