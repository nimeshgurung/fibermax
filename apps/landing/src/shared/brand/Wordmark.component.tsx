import './wordmark.styles.css';

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <p className={`wordmark ${className}`}>
      <img src="/mascot/idle.webp" alt="" />
      <b>
        Fiber<em>Max</em>
      </b>
    </p>
  );
}
