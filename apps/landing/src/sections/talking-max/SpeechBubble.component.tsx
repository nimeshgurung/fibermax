import type { Bubble } from './speaker.utils';

export function SpeechBubble({ bubble }: { bubble: Bubble | null }) {
  if (!bubble) return <div className="say empty" aria-hidden="true" />;
  return (
    <div className={`say${bubble.typing ? ' typing' : ''}`} key={bubble.id} aria-hidden="true">
      <p>
        {bubble.words.map((word, index) => (
          <span key={`${String(index)}-${word}`} className={index < bubble.shown ? 'in' : ''}>
            {word}
          </span>
        ))}
      </p>
      <span className="dots">
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}
