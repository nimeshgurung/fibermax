import type { AudioStreamOptions } from 'expo-audio';

export const streamSettings = {
  sampleRate: 16000,
  channels: 1,
  encoding: 'int16',
} as const satisfies AudioStreamOptions;

const DEEPGRAM_LISTEN_URL =
  'wss://api.deepgram.com/v1/listen?' +
  'model=nova-3&language=en&smart_format=true' +
  `&encoding=linear16&sample_rate=${String(streamSettings.sampleRate)}` +
  `&channels=${String(streamSettings.channels)}` +
  '&interim_results=true';

const OPEN_TIMEOUT_MS = 10_000;

export const keepAliveEveryMs = 5_000;

export const finaliseWaitMs = 1_200;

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
