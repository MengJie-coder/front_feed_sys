import { useEffect, useRef, useState } from 'react';
import './VideoPlayer.css';

export function VideoPlayer({ video }) {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const player = videoRef.current;
    if (!player) return;

    setPaused(false);
    player.currentTime = 0;
    player.muted = true;
    player.play().catch(() => setPaused(true));
  }, [video.id]);

  const togglePlayback = () => {
    const player = videoRef.current;
    if (!player) return;

    if (player.paused) {
      player.play().then(() => setPaused(false));
    } else {
      player.pause();
      setPaused(true);
    }
  };

  return (
    <button className="video-player" type="button" onClick={togglePlayback} aria-label="播放或暂停视频">
      <video
        ref={videoRef}
        key={video.id}
        src={video.videoUrl}
        poster={video.posterUrl}
        muted
        autoPlay
        loop
        playsInline
        preload="auto"
      />
      {paused ? <span className="pause-indicator">▶</span> : null}
    </button>
  );
}
