export type Story = {
  id: string;
  title: string;
  video?: string;
  post?: string;
  slides: readonly string[];
};

export type SlideShape = 'tall' | 'slide';
