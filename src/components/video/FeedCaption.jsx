import './FeedCaption.css';

export function FeedCaption({ video }) {
  return (
    <footer className="feed-caption">
      <strong>@{video.author.name}</strong>
      {video.description ? <p>{video.description}</p> : null}
      {video.musicTitle ? <span>♪ {video.musicTitle}</span> : null}
    </footer>
  );
}
