import { VideoFeed } from '../../components/video/VideoFeed.jsx';
import { useFeedVideos } from '../../hooks/useFeedVideos.js';
import './HomePage.css';

export function HomePage() {
  const feed = useFeedVideos();

  return (
    <main className="home-page">
      <VideoFeed {...feed} />
    </main>
  );
}
