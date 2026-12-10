export type StoryLayout = {
  width: number;
  height: number;
  maxSize: number;
  groundY: number;
  centerX: number;
  bodyY: number;
  weekY: number;
  captionY: number;
  unit: number;
};

const portrait = { maxSize: 880, ground: 0.75, week: 0.075, caption: 0.215 };
const square = { maxSize: 640, ground: 0.8, week: 0.06, caption: 0.2 };

export function storyLayout(width: number, height: number): StoryLayout {
  const shape = height / width > 1.5 ? portrait : square;
  const groundY = height * shape.ground;
  return {
    width,
    height,
    maxSize: shape.maxSize,
    groundY,
    centerX: width / 2,
    bodyY: groundY - shape.maxSize * 0.42,
    weekY: height * shape.week,
    captionY: height * shape.caption,
    unit: shape.maxSize / 480,
  };
}
