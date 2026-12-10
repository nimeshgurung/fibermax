import { Icon } from './Icon.component';
import { PhotoActions, PhotoBar, PhotoHeader, PhotoNav, PhotoText } from './PhotoChrome.component';
import type { FeedProps } from './phone.types';
import './photo.styles.css';

export function PhotoFeed({ caption, pager, children }: FeedProps) {
  const position = pager ? pager.ids.indexOf(pager.active) + 1 : 0;
  return (
    <div className="photo">
      <PhotoBar />
      <div className="photo__scroll">
        <PhotoHeader />
        <div className="photo__media">
          {children}
          {pager ? (
            <span className="photo__count" aria-hidden="true">
              {position}/{pager.ids.length}
            </span>
          ) : null}
        </div>
        <div className="photo__cta" aria-hidden="true">
          Install now
          <Icon name="right" />
        </div>
        <PhotoActions pager={pager} />
        <PhotoText caption={caption} />
      </div>
      <PhotoNav />
    </div>
  );
}
