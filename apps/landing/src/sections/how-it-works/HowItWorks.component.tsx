import { Beat } from './Beat.component';
import { BrightenVisual } from './BrightenVisual.component';
import { PlantsVisual } from './PlantsVisual.component';
import { TellVisual } from './TellVisual.component';
import './how-it-works.styles.css';

export function HowItWorks() {
  return (
    <section className="how" aria-labelledby="how-title">
      <h2 id="how-title" className="section-title">
        How it works
      </h2>
      <div className="how__beats">
        <Beat step={1} title="Tell Max what you ate." line="Say it or snap it.">
          <TellVisual />
        </Beat>
        <Beat step={2} title="Watch your world brighten." line="Aim for 30 g of fibre a day.">
          <BrightenVisual />
        </Beat>
        <Beat step={3} title="Collect 30 plants a week." line="Oats, beans, berries: all count.">
          <PlantsVisual />
        </Beat>
      </div>
    </section>
  );
}
