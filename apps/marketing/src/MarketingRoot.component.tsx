import { Composition, Still } from 'remotion';
import { slideFormat, videoFormat } from './shared/format';
import { carousels, stories } from './stories';

export function MarketingRoot() {
  return (
    <>
      {stories.map((story) => (
        <Composition
          key={`${story.id}-video`}
          id={`${story.id}-video`}
          component={story.Video}
          durationInFrames={story.durationInFrames}
          fps={videoFormat.fps}
          width={videoFormat.width}
          height={videoFormat.height}
        />
      ))}
      {[...stories, ...carousels].flatMap((story) =>
        story.slides.map((Slide, index) => (
          <Still
            key={`${story.id}-slide-${index + 1}`}
            id={`${story.id}-slide-${index + 1}`}
            component={Slide}
            width={slideFormat.width}
            height={slideFormat.height}
          />
        )),
      )}
    </>
  );
}
