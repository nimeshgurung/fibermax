export type Story = {
  id: string;
  title: string;
  video?: string;
  slides: readonly string[];
};

export type SlideShape = 'tall' | 'slide';
