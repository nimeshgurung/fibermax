import { Dots } from './Dots.component';
import { SafeZones } from './SafeZones.component';
import { ShortInfo, ShortNav, ShortRail, ShortTop } from './ShortChrome.component';
import type { FeedProps } from './phone.types';
import './short.styles.css';

export function ShortFeed({
  caption,
  pager,
  safeZones,
  children,
}: FeedProps & { safeZones: boolean }) {
  return (
    <div className="short">
      <div className="short__media">
        {children}
        {safeZones ? <SafeZones /> : null}
      </div>
      <div className="short__chrome" aria-hidden="true">
        <ShortTop />
        <ShortRail />
        <ShortInfo caption={caption} />
        {pager ? <Dots ids={pager.ids} active={pager.active} className="short__dots" /> : null}
        <ShortNav />
      </div>
    </div>
  );
}
