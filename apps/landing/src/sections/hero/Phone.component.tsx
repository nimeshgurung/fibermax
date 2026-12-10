import { Sheet } from './Sheet.component';
import type { Bind } from './useScene.hook';

type PhoneProps = {
  bind: Bind;
  goal: boolean;
  onFeed: () => void;
  onPoke: () => void;
};

const POSES = ['idle', 'open', 'joy', 'tired'] as const;

export function Phone({ bind, goal, onFeed, onPoke }: PhoneProps) {
  return (
    <div className="stage" ref={bind('stage')}>
      <div className="device">
        <div className="screen" ref={bind('screen')}>
          <canvas
            className="colony"
            ref={bind('gut')}
            role="img"
            aria-label="The microbes living in Max’s gut"
          />
          <p className="bubble" ref={bind('bubble')} aria-live="polite" />
          <Sheet bind={bind} goal={goal} onFeed={onFeed} />
          <div className="mascot" ref={bind('mascot')}>
            <div className="shadow" ref={bind('shadow')} />
            <div className="body" ref={bind('body')}>
              {POSES.map((pose) => (
                <img
                  key={pose}
                  ref={bind(pose)}
                  src={`/mascot/${pose}.webp`}
                  alt=""
                  draggable={false}
                />
              ))}
              <i className="lid l" />
              <i className="lid r" />
            </div>
            <button type="button" className="hit" aria-label="Poke Max" onClick={onPoke} />
          </div>
          <div className="fly" ref={bind('fly')} />
          <p className="screen-mark" aria-hidden="true">
            <img src="/mascot/idle.webp" alt="" />
            <b>
              Fiber<em>Max</em>
            </b>
          </p>
          <div className="status" aria-hidden="true">
            <span>9:41</span>
            <i />
          </div>
          <div className="island" />
        </div>
      </div>
    </div>
  );
}
