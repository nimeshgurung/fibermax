type MaxPose = 'idle' | 'open' | 'joy' | 'tired';

export type MaxState = {
  pose: MaxPose;
  lift: number;
  squash: number;
  tilt: number;
  grey: number;
};

export type BookState = {
  show: number;
  rise: number;
  tent: number;
  flip: number;
  fly: number;
};

export type CaptionState = {
  text: string;
  appear: number;
  light: boolean;
};

export type WeekState = {
  today: number;
  monday: number;
  wednesday: number;
};

export type TableauState = {
  clock: number;
  world: number;
  bloom: number;
  bloomWorld: number;
  dusk: number;
  max: MaxState;
  book: BookState;
  snooze: number;
  foods: number;
  plate: number;
  berries: readonly number[];
  gulp: number;
  burst: number;
  week: WeekState;
  captions: readonly CaptionState[];
  brand: number;
};
