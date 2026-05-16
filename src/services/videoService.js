import { request } from './request';

function unwrapListPayload(payload) {
  const body = payload?.data ?? payload;
  const list = body?.list ?? body?.items ?? body?.records ?? [];

  return {
    list: Array.isArray(list) ? list : [],
    nextCursor: body?.nextCursor ?? body?.cursor ?? body?.next ?? null,
  };
}

function normalizeVideoItem(item) {
  return {
    id: String(item.id ?? item.videoId ?? item.awemeId),
    videoUrl: item.videoUrl ?? item.playUrl ?? item.url,
    posterUrl: item.posterUrl ?? item.coverUrl ?? item.cover,
    author: {
      id: String(item.author?.id ?? item.user?.id ?? item.userId ?? ''),
      name: item.author?.name ?? item.user?.nickname ?? item.nickname ?? '未命名用户',
      avatarUrl: item.author?.avatarUrl ?? item.user?.avatar ?? item.avatarUrl,
    },
    description: item.description ?? item.title ?? item.caption ?? '',
    musicTitle: item.musicTitle ?? item.music?.title ?? '',
    stats: {
      likes: item.stats?.likes ?? item.likeCount ?? 0,
      comments: item.stats?.comments ?? item.commentCount ?? 0,
      favorites: item.stats?.favorites ?? item.favoriteCount ?? 0,
      shares: item.stats?.shares ?? item.shareCount ?? 0,
    },
    raw: item,
  };
}

export async function fetchFeedVideos({ cursor, limit = 10 } = {}) {
  const payload = await request('/videos/feed', {
    params: { cursor, limit },
  });
  const { list, nextCursor } = unwrapListPayload(payload);

  return {
    list: list.map(normalizeVideoItem).filter((item) => item.id && item.videoUrl),
    nextCursor,
  };
}
