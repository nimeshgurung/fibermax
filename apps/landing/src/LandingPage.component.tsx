import { AppFrame } from './sections/app-frame';
import { FeedPop } from './sections/feed-pop';
import { GetApp } from './sections/get-app';
import { usePhone } from './shared/phone';

export function LandingPage() {
  const { frameRef, link, controls } = usePhone();

  return (
    <>
      <main className="landing">
        <FeedPop link={link} controls={controls} />
        <AppFrame frameRef={frameRef} />
      </main>
      <GetApp />
    </>
  );
}
