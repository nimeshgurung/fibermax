import { useState } from 'react';
import type { PhoneProps } from '../../shared/phone';
import { challengeHint, landingChallenges } from './challenges.data';
import type { LandingChallenge } from './challenges.data';
import './challenges.styles.css';

type ChallengeId = LandingChallenge['id'];

function ChallengeCard({
  challenge,
  open,
  onOpen,
}: {
  challenge: LandingChallenge;
  open: boolean;
  onOpen: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        className={open ? 'ch-card on' : 'ch-card'}
        aria-pressed={open}
        onClick={onOpen}
      >
        <span className="ch-pic">
          <img src={challenge.picture} alt="" draggable={false} />
        </span>
        <span className="ch-words">
          <b>{challenge.name}</b>
          <span>{challenge.line}</span>
        </span>
        <em>{challenge.tag}</em>
      </button>
    </li>
  );
}

export function Challenges({ controls }: Pick<PhoneProps, 'controls'>) {
  const [open, setOpen] = useState<ChallengeId | null>(null);
  const show = (id: ChallengeId) => {
    if (controls?.openChallenge(id)) setOpen(id);
  };
  return (
    <section className="ch-panel" aria-labelledby="ch-title">
      <p className="ch-kicker">New in FiberMax</p>
      <h2 id="ch-title">
        Challenges, <strong>with friends.</strong>
      </h2>
      <p className="ch-sub">
        Race your friends to 30 plants, keep a steady week, or feed one giant gut together.
      </p>
      <ul className="ch-list">
        {landingChallenges.map((challenge) => (
          <ChallengeCard
            key={challenge.id}
            challenge={challenge}
            open={open === challenge.id}
            onOpen={() => {
              show(challenge.id);
            }}
          />
        ))}
      </ul>
      <p className="ch-hint" aria-live="polite">
        {challengeHint(open)}
      </p>
    </section>
  );
}
