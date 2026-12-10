const PITCH = 1.35;
const RATE = 1.04;
const LONGEST_MS = 12000;

const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

function friendlyVoice(voices: readonly SpeechSynthesisVoice[]) {
  return (
    voices.find((voice) => voice.lang === 'en-GB' && voice.localService) ??
    voices.find((voice) => voice.lang === 'en-GB') ??
    voices.find((voice) => voice.lang.startsWith('en'))
  );
}

export function speakAloud(line: string): Promise<void> {
  if (!canSpeak()) return Promise.resolve();
  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(line.replaceAll('’', "'"));
  const voice = friendlyVoice(synth.getVoices());
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang ?? 'en-GB';
  utterance.pitch = PITCH;
  utterance.rate = RATE;
  return new Promise((resolve) => {
    const done = () => {
      resolve();
    };
    utterance.addEventListener('end', done);
    utterance.addEventListener('error', done);
    window.setTimeout(done, LONGEST_MS);
    synth.speak(utterance);
  });
}

export function hush() {
  if (canSpeak()) window.speechSynthesis.cancel();
}
