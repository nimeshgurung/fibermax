import { useRef } from 'react';
import { appUrl } from '../../shared/links';
import type { PhoneLink } from '../../shared/phone';
import type { MaxControls } from './max-motion.utils';
import { MaxFigure } from './MaxFigure.component';
import { SoundToggle } from './SoundToggle.component';
import { SpeechBubble } from './SpeechBubble.component';
import { useConversation } from './useConversation.hook';
import './talking-max.styles.css';

type TalkingMaxProps = {
  link: PhoneLink | null;
  sound: boolean;
  onSound: (on: boolean) => void;
  still: boolean;
};

export function TalkingMax({ link, sound, onSound, still }: TalkingMaxProps) {
  const motionRef = useRef<MaxControls | null>(null);
  const { view, choose } = useConversation({ link, still, sound, motionRef });
  const { bubble, replies } = view;
  const spoken = bubble && !bubble.typing && bubble.shown === bubble.words.length;

  return (
    <aside className="talk" aria-label="Max">
      <SpeechBubble bubble={bubble} />
      <div className="talk-max">
        <MaxFigure motionRef={motionRef} still={still} />
        <SoundToggle on={sound} onChange={onSound} />
      </div>
      <p className="talk-heard" aria-live="polite">
        {spoken ? bubble.words.join(' ') : ''}
      </p>
      <div className="talk-replies" role="group" aria-label="Answer Max">
        {replies.map((reply, index) =>
          'to' in reply ? (
            <button
              key={reply.label}
              type="button"
              className="reply"
              style={{ '--i': index } as React.CSSProperties}
              onClick={() => {
                choose(reply);
              }}
            >
              {reply.label}
            </button>
          ) : (
            <a
              key={reply.label}
              className="reply sign-up"
              style={{ '--i': index } as React.CSSProperties}
              href={appUrl}
            >
              {reply.label}
            </a>
          ),
        )}
      </div>
    </aside>
  );
}
