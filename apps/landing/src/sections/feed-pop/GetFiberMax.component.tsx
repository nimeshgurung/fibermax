import type { PhoneProps } from '../../shared/phone';
import './get-fibermax.styles.css';

const INVITE = 'Try me right here. Tap Speak.';

export function GetFiberMax({ controls }: Pick<PhoneProps, 'controls'>) {
  return (
    <aside className="fp-cta" aria-label="Get FiberMax">
      <p>Ready to feed him for real?</p>
      <button
        type="button"
        className="fp-second"
        onClick={() => {
          controls?.invite(INVITE);
        }}
      >
        Get FiberMax
      </button>
    </aside>
  );
}
