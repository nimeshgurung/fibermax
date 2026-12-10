import { CallToAction } from './sections/call-to-action';
import { Hero } from './sections/hero';
import { HowItWorks } from './sections/how-it-works';
import { NoGuilt } from './sections/no-guilt';

export function LandingPage() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <NoGuilt />
      <CallToAction />
    </main>
  );
}
