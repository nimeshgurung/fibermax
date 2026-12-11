import { ButtonIcon } from './ButtonIcon.component';

type FeedButtonProps = { feeding: boolean; onFeed: () => void };

export function FeedButton({ feeding, onFeed }: FeedButtonProps) {
  return (
    <button type="button" className="fp-feed" disabled={feeding} onClick={onFeed}>
      <ButtonIcon name="mic" />
      Feed Max
    </button>
  );
}
