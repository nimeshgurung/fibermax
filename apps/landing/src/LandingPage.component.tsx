import { useEffect, useState } from 'react';
import { AppFrame } from './sections/app-frame';
import { TalkingMax } from './sections/talking-max';
import { TopBar } from './sections/top-bar';
import { usePhone } from './shared/phone';

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function LandingPage() {
  const { frameRef, link, setPalette: paintPhone } = usePhone();
  const [palette, setPalette] = useState(0);
  const [sound, setSound] = useState(false);
  const [still] = useState(reducedMotion);

  useEffect(
    () =>
      link?.subscribe((event) => {
        if (event.type === 'theme') setPalette(event.index);
      }),
    [link],
  );

  return (
    <main className="landing">
      <TopBar
        palette={palette}
        onPalette={(index) => {
          setPalette(index);
          paintPhone(index);
        }}
      />
      <TalkingMax link={link} sound={sound} onSound={setSound} still={still} />
      <AppFrame frameRef={frameRef} />
    </main>
  );
}
