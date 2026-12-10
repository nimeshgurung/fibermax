import { mediaUrl, posterFile, videoFile, type Story } from '../../shared/catalogue';
import { usePlayer } from './usePlayer.hook';

function PlayMark({ hidden }: { hidden: boolean }) {
  if (hidden) return null;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l10.8-6.8a1 1 0 0 0 0-1.72L9.5 4.34A1 1 0 0 0 8 5.2z" />
    </svg>
  );
}

export function FilmPlayer({ story }: { story: Story }) {
  const { videoRef, barRef, reducedMotion, playing, setPlaying, toggle } = usePlayer();
  return (
    <>
      <video
        ref={videoRef}
        className="player__video"
        src={mediaUrl(videoFile(story))}
        poster={mediaUrl(posterFile(story))}
        aria-label={story.video}
        preload={reducedMotion ? 'none' : 'metadata'}
        muted
        loop
        playsInline
        onPlay={() => {
          setPlaying(true);
        }}
        onPause={() => {
          setPlaying(false);
        }}
      />
      <button
        type="button"
        className="player__toggle"
        aria-label={`Play ${story.title}`}
        aria-pressed={playing}
        onClick={toggle}
      >
        <PlayMark hidden={playing} />
      </button>
      <span className="player__progress" aria-hidden="true">
        <i ref={barRef} />
      </span>
    </>
  );
}
