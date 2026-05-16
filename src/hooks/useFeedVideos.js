import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchFeedVideos } from '../services/videoService';

export function useFeedVideos() {
  const [videos, setVideos] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);
  const cursorRef = useRef(null);
  const loadingRef = useRef(false);

  const loadMore = useCallback(async () => {
    if (loadingRef.current) return;

    loadingRef.current = true;
    setStatus((current) => (current === 'idle' ? 'loading' : 'loading-more'));
    setError(null);

    try {
      const result = await fetchFeedVideos({ cursor: cursorRef.current });
      cursorRef.current = result.nextCursor;
      setVideos((current) => {
        const seen = new Set(current.map((item) => item.id));
        const nextItems = result.list.filter((item) => !seen.has(item.id));
        return [...current, ...nextItems];
      });
      setStatus('ready');
    } catch (requestError) {
      setError(requestError);
      setStatus('error');
    } finally {
      loadingRef.current = false;
    }
  }, []);

  useEffect(() => {
    loadMore();
  }, [loadMore]);

  useEffect(() => {
    if (videos.length > 0 && activeIndex >= videos.length - 2) {
      loadMore();
    }
  }, [activeIndex, loadMore, videos.length]);

  return {
    videos,
    activeIndex,
    setActiveIndex,
    status,
    error,
    retry: loadMore,
  };
}
