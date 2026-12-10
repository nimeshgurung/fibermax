import { Icon } from './Icon.component';
import { Dots } from './Dots.component';
import type { Pager } from './phone.types';
import { account, avatarSrc, photoCounts } from './sample.data';

export function PhotoBar() {
  return (
    <div className="photo__bar" aria-hidden="true">
      <strong>
        Home
        <Icon name="down" />
      </strong>
      <span>
        <Icon name="heart" />
        <Icon name="inbox" />
      </span>
    </div>
  );
}

export function PhotoHeader() {
  return (
    <div className="photo__header" aria-hidden="true">
      <span className="photo__avatar">
        <img src={avatarSrc} alt="" />
      </span>
      <span className="photo__who">
        <strong>{account}</strong>
        <span>Sponsored</span>
      </span>
      <Icon name="more" className="photo__more" />
    </div>
  );
}

export function PhotoActions({ pager }: { pager?: Pager }) {
  return (
    <div className="photo__actions" aria-hidden="true">
      <Icon name="heart" />
      <Icon name="comment" />
      <Icon name="send" />
      {pager ? <Dots ids={pager.ids} active={pager.active} className="photo__dots" /> : null}
      <Icon name="bookmark" className="photo__save" />
    </div>
  );
}

const LIMIT = 58;

const clip = (text: string) =>
  text.length <= LIMIT ? text : `${text.slice(0, text.lastIndexOf(' ', LIMIT))}…`;

export function PhotoText({ caption }: { caption: string }) {
  return (
    <div className="photo__text" aria-hidden="true">
      <strong>{photoCounts.likes} likes</strong>
      <p className="photo__caption">
        <b>{account}</b> {clip(caption)} <span className="photo__muted">more</span>
      </p>
      <span className="photo__muted">View all {photoCounts.comments} comments</span>
      <span className="photo__age">{photoCounts.age}</span>
    </div>
  );
}

const navIcons = ['home', 'search', 'create', 'clips'] as const;

export function PhotoNav() {
  return (
    <nav className="photo__nav" aria-hidden="true">
      {navIcons.map((name) => (
        <Icon key={name} name={name} solid={name === 'home'} />
      ))}
      <span className="photo__me">
        <img src={avatarSrc} alt="" />
      </span>
    </nav>
  );
}
