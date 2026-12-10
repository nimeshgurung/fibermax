import { useRef, useState } from 'react';
import { mediaUrl, posterFile, videoFile, type Story } from '../../shared/catalogue';
import { useAutoplay } from './useAutoplay.hook';
import { useReducedMotion } from './useReducedMotion.hook';

function PlayIcon({ playing }: { playing: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {playing ? (
        <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
      ) : (
        <path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l10.8-6.8a1 1 0 0 0 0-1.72L9.5 4.34A1 1 0 0 0 8 5.2z" />
      )}
    </svg>
  );
}

export function VideoFrame({ story, caption }: { story: Story; caption: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  useAutoplay(videoRef, !reducedMotion && !held);

  const toggle = () => {
    const element = videoRef.current;
    if (!element) return;
    if (element.paused) {
      setHeld(false);
      void element.play();
    } else {
      setHeld(true);
      element.pause();
    }
  };

  return (
    <figure className="video">
      <div className="video__frame">
        <video
          ref={videoRef}
          src={mediaUrl(videoFile(story))}
          poster={mediaUrl(posterFile(story))}
          aria-label={caption}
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
          onClick={toggle}
        />
        <button
          type="button"
          className="video__toggle"
          aria-label={playing ? 'Pause' : 'Play'}
          onClick={toggle}
        >
          <PlayIcon playing={playing} />
        </button>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
