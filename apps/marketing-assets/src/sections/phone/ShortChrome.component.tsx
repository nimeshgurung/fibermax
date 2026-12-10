import { Icon } from './Icon.component';
import { account, avatarSrc, hashtags, shortCounts, sound } from './sample.data';

export function ShortTop() {
  return (
    <div className="short__top">
      <span className="short__tabs">
        <span>Following</span>
        <i />
        <strong>For You</strong>
      </span>
      <Icon name="search" className="short__search" />
    </div>
  );
}

export function ShortRail() {
  return (
    <div className="short__rail">
      <span className="short__avatar">
        <img src={avatarSrc} alt="" />
        <span className="short__follow">
          <Icon name="plus" />
        </span>
      </span>
      {shortCounts.map((item) => (
        <span key={item.label} className="short__action">
          <Icon name={item.icon} solid />
          <span>{item.count}</span>
        </span>
      ))}
      <span className="short__disc">
        <img src={avatarSrc} alt="" />
      </span>
    </div>
  );
}

export function ShortInfo({ caption }: { caption: string }) {
  return (
    <div className="short__info">
      <strong className="short__handle">@{account}</strong>
      <span className="short__sponsored">Sponsored</span>
      <p className="short__caption">
        {caption} <b>{hashtags.join(' ')}</b>
      </p>
      <span className="short__sound">
        <Icon name="music" />
        {sound}
      </span>
      <span className="short__cta">
        Download
        <Icon name="right" />
      </span>
    </div>
  );
}

const navItems = [
  { icon: 'home', label: 'Home' },
  { icon: 'friends', label: 'Friends' },
  { icon: 'plus', label: '' },
  { icon: 'inbox', label: 'Inbox' },
  { icon: 'profile', label: 'Profile' },
] as const;

export function ShortNav() {
  return (
    <nav className="short__nav">
      {navItems.map((item) =>
        item.label === '' ? (
          <span key={item.icon} className="short__create">
            <Icon name="plus" />
          </span>
        ) : (
          <span key={item.icon} className={item.icon === 'home' ? 'short__tab--on' : undefined}>
            <Icon name={item.icon} solid={item.icon === 'home'} />
            {item.label}
          </span>
        ),
      )}
    </nav>
  );
}
