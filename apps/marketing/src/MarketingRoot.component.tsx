import { Composition, Still } from 'remotion';
import { slideFrames, videoFormat } from './shared/format';
import { ClipPlate } from './shared/two-tables';
import { carousels, stories } from './stories';

const frames = [
  { suffix: 'slide', frame: slideFrames.feed },
  { suffix: 'tall', frame: slideFrames.tall },
] as const;

type PlateProps = { story: string; clip: string };

function StoryPlate({ story, clip }: PlateProps) {
  const plate = stories
    .find((film) => film.id === story)
    ?.plates?.find((candidate) => candidate.cut.clip.id === clip);
  return plate ? <ClipPlate plate={plate} /> : null;
}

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
      {stories.flatMap((story) =>
        (story.plates ?? []).map((plate) => (
          <Composition
            key={`${story.id}-plate-${plate.cut.clip.id}`}
            id={`${story.id}-plate-${plate.cut.clip.id}`}
            component={StoryPlate}
            defaultProps={{ story: story.id, clip: plate.cut.clip.id }}
            durationInFrames={plate.length}
            fps={videoFormat.fps}
            width={videoFormat.width}
            height={videoFormat.height}
          />
        )),
      )}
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
