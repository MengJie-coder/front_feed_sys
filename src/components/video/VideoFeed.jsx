import { useCallback, useMemo, useRef } from 'react';
import { FeedActions } from './FeedActions.jsx';
import { FeedCaption } from './FeedCaption.jsx';
import { VideoPlayer } from './VideoPlayer.jsx';
import './VideoFeed.css';

const WHEEL_COOLDOWN = 620;

export function VideoFeed({
  videos,
  activeIndex,
  setActiveIndex,
  status,
  error,
  retry,
}) {
  const wheelLockRef = useRef(false);
  const activeVideo = videos[activeIndex];
  const nextVideo = videos[activeIndex + 1];

  const canGoPrev = activeIndex > 0;
  const canGoNext = activeIndex < videos.length - 1;

  const moveTo = useCallback(
    (nextIndex) => {
      setActiveIndex(Math.max(0, Math.min(nextIndex, videos.length - 1)));
    },
    [setActiveIndex, videos.length],
  );

  const handleWheel = useCallback(
    (event) => {
      if (wheelLockRef.current || Math.abs(event.deltaY) < 18 || videos.length === 0) {
        return;
      }

      wheelLockRef.current = true;
      moveTo(activeIndex + (event.deltaY > 0 ? 1 : -1));

      window.setTimeout(() => {
        wheelLockRef.current = false;
      }, WHEEL_COOLDOWN);
    },
    [activeIndex, moveTo, videos.length],
  );

  const shellClass = useMemo(
    () => `video-feed ${videos.length === 0 ? 'is-empty' : ''}`,
    [videos.length],
  );

  if (status === 'loading' && videos.length === 0) {
    return <section className="feed-state">正在加载视频流...</section>;
  }

  if (status === 'error' && videos.length === 0) {
    return (
      <section className="feed-state">
        <p>视频流暂时不可用</p>
        <span>{error?.message || '请检查后端接口配置'}</span>
        <button type="button" onClick={retry}>
          重试
        </button>
      </section>
    );
  }

  if (!activeVideo) {
    return (
      <section className="feed-state">
        <p>暂无可播放内容</p>
        <span>接口返回视频后，这里会自动进入沉浸式播放。</span>
      </section>
    );
  }

  return (
    <section className={shellClass} onWheel={handleWheel} aria-label="短视频信息流">
      <button
        className="feed-switch feed-switch-prev"
        type="button"
        disabled={!canGoPrev}
        onClick={() => moveTo(activeIndex - 1)}
        aria-label="上一条视频"
      >
        ↑
      </button>
      <div className="phone-stage">
        <VideoPlayer video={activeVideo} />
        <FeedCaption video={activeVideo} />
      </div>
      <FeedActions video={activeVideo} />
      <button
        className="feed-switch feed-switch-next"
        type="button"
        disabled={!canGoNext}
        onClick={() => moveTo(activeIndex + 1)}
        aria-label="下一条视频"
      >
        ↓
      </button>
      {nextVideo ? <video className="preload-video" src={nextVideo.videoUrl} preload="auto" muted /> : null}
    </section>
  );
}
