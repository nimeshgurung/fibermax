import type { Story } from './catalogue.types';

export const catalogue: readonly Story[] = [
  {
    id: 'first-errand',
    title: "Max's first errand",
    video: 'Max sets out and collects four fibre foods.',
    slides: [
      'Opener: grey Max steps out of his burrow.',
      'Oats, the first food, bring back colour.',
      'Beans land in his sticker tray.',
      'Tension: berries hang just out of reach.',
      'One jump and the berries are his.',
      'Max home again, world in full colour.',
      'End card: logo, tagline and four stickers.',
    ],
  },
  {
    id: 'grey-to-colour',
    title: 'Grey to colour',
    video: "One day of meals paints Max's grey world.",
    slides: [
      '7 am: grey world, tired Max.',
      'Breakfast turns the sky blue.',
      'Lunch turns the hills green.',
      'Afternoon dip: the colour starts to fade.',
      'Dinner: sunset and flowers in bloom.',
      '10 pm: a glowing garden under the stars.',
      'End card: logo and tagline at night.',
    ],
  },
  {
    id: 'thirty-plants',
    title: 'Thirty plants',
    video: "A week of plants fills Max's jar to thirty.",
    slides: [
      'Hook: an empty jar and seven days.',
      'Monday: the first three plants drop in.',
      'Wednesday: eight in one day.',
      'A slow day: the count stalls at fifteen.',
      'Sunday: one plant short of thirty.',
      'Payoff: Max hugs a full jar.',
      'End card: logo and the 30-plant goal.',
    ],
  },
  {
    id: 'snap-it',
    title: 'Snap it',
    video: 'A plate photo becomes a sticker that feeds Max.',
    slides: [
      'Hook: tired Max next to a plate.',
      'The camera frames the plate.',
      'Photo of a plate turns into a sticker.',
      'Meal stickers fly to Max.',
      'Payoff: 30 g logged, Max glows.',
      'End card: logo and "Snap it. Feed Max."',
    ],
  },
  {
    id: 'no-guilt',
    title: 'No guilt',
    video: 'A patchy week where every bit of fibre counts.',
    slides: [
      'Monday: two full plates, happy Max.',
      'Tuesday: a busy day, sleepy Max.',
      "A missed day doesn't break anything.",
      'Wednesday: a few berries wake him up.',
      'A handful gets a feast of a welcome.',
      'End card: logo and "Any amount counts."',
    ],
  },
  {
    id: 'brand-sting',
    title: 'Brand sting',
    video: 'Three-second logo sting to close any ad.',
    slides: ['Max with the line "Feed Max fibre."'],
  },
];
