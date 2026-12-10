import { Composition, Still } from 'remotion';
import { slideFrames, videoFormat } from './shared/format';
import { carousels, stories } from './stories';

const frames = [
  { suffix: 'slide', frame: slideFrames.feed },
  { suffix: 'tall', frame: slideFrames.tall },
] as const;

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
        frames.flatMap(({ suffix, frame }) =>
          story.slides.map((Slide, index) => (
            <Still
              key={`${story.id}-${suffix}-${index + 1}`}
              id={`${story.id}-${suffix}-${index + 1}`}
              component={Slide}
              width={frame.width}
              height={frame.height}
            />
          )),
        ),
      )}
    </>
  );
}
