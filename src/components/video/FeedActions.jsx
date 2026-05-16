import './FeedActions.css';

function formatCount(value) {
  const count = Number(value || 0);
  if (count >= 10000) return `${(count / 10000).toFixed(1)}万`;
  return String(count);
}

export function FeedActions({ video }) {
  const actions = [
    { label: '点赞', icon: '♡', count: video.stats.likes },
    { label: '评论', icon: '☰', count: video.stats.comments },
    { label: '收藏', icon: '☆', count: video.stats.favorites },
    { label: '分享', icon: '↗', count: video.stats.shares },
  ];

  return (
    <aside className="feed-actions" aria-label="视频操作">
      <button className="avatar-button" type="button" aria-label="作者主页">
        {video.author.avatarUrl ? (
          <img src={video.author.avatarUrl} alt="" />
        ) : (
          <span>{video.author.name.slice(0, 1)}</span>
        )}
      </button>
      {actions.map((action) => (
        <button key={action.label} className="action-button" type="button" aria-label={action.label}>
          <span className="action-icon">{action.icon}</span>
          <span className="action-count">{formatCount(action.count)}</span>
        </button>
      ))}
    </aside>
  );
}
