import fs from 'fs';
import path from 'path';

export interface TikTokConfigItem {
  url: string;
  badge?: string;
  customTitle?: string;
  thumbnail?: string;
}

export interface TikTokVideo {
  url: string;
  title: string;
  authorName: string;
  thumbnailUrl?: string;
  badge?: string;
}

export interface TikTokFeedData {
  profileUrl: string;
  videos: TikTokVideo[];
}

const tiktokJsonPath = path.join(process.cwd(), 'content', 'tiktok.json');

interface TikTokOEmbedResponse {
  title?: string;
  author_name?: string;
  thumbnail_url?: string;
}

interface TikWmResponse {
  code?: number;
  data?: {
    title?: string;
    cover?: string;
    origin_cover?: string;
    author?: {
      unique_id?: string;
    };
  };
}

async function fetchTikWmMetadata(url: string): Promise<{
  title?: string;
  thumbnailUrl?: string;
  authorName?: string;
}> {
  try {
    const endpoint = `https://www.tikwm.com/api/?url=${encodeURIComponent(url)}`;
    const res = await fetch(endpoint, {
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 3600 },
    });
    if (!res.ok) return {};
    const json = (await res.json()) as TikWmResponse;
    const data = json?.data;
    if (!data) return {};
    return {
      title: data.title?.trim() || undefined,
      thumbnailUrl: data.cover || data.origin_cover || undefined,
      authorName: data.author?.unique_id
        ? `@${data.author.unique_id.replace(/^@/, '')}`
        : undefined,
    };
  } catch {
    return {};
  }
}

async function fetchTikTokOEmbed(item: TikTokConfigItem): Promise<TikTokVideo> {
  const fallback: TikTokVideo = {
    url: item.url,
    title: item.customTitle || 'Konten Edukasi & Tips Coding di TikTok',
    authorName: '@aguswahyudupayana',
    thumbnailUrl: item.thumbnail || undefined,
    badge: item.badge || undefined,
  };

  let title = item.customTitle?.trim() || '';
  let authorName = '';
  let thumbnailUrl = item.thumbnail || '';

  try {
    const endpoint = `https://www.tiktok.com/oembed?url=${encodeURIComponent(item.url)}`;
    const res = await fetch(endpoint, {
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 3600 },
    });

    if (res.ok) {
      const data = (await res.json()) as TikTokOEmbedResponse;
      if (!title && data.title?.trim()) title = data.title.trim();
      if (data.author_name) authorName = `@${data.author_name.replace(/^@/, '')}`;
      if (!thumbnailUrl && data.thumbnail_url) thumbnailUrl = data.thumbnail_url;
    }
  } catch {
    // Fall through to TikWM fallback below
  }

  if (!title || !thumbnailUrl) {
    const extra = await fetchTikWmMetadata(item.url);
    if (!title && extra.title) title = extra.title;
    if (!thumbnailUrl && extra.thumbnailUrl) thumbnailUrl = extra.thumbnailUrl;
    if (!authorName && extra.authorName) authorName = extra.authorName;
  }

  return {
    url: item.url,
    title: title || fallback.title,
    authorName: authorName || fallback.authorName,
    thumbnailUrl: thumbnailUrl || undefined,
    badge: item.badge || undefined,
  };
}

export async function getFeaturedTikTokVideos(limit = 3): Promise<TikTokFeedData> {
  const defaultResult: TikTokFeedData = {
    profileUrl: 'https://www.tiktok.com/@aguswahyudupayana',
    videos: [],
  };

  try {
    if (!fs.existsSync(tiktokJsonPath)) {
      return defaultResult;
    }

    const raw = fs.readFileSync(tiktokJsonPath, 'utf8');
    const parsed = JSON.parse(raw) as { profileUrl?: string; videos?: TikTokConfigItem[] };
    const profileUrl = parsed.profileUrl || defaultResult.profileUrl;
    const validItems = (parsed.videos || [])
      .filter((v) => typeof v?.url === 'string' && v.url.trim().startsWith('http'))
      .slice(0, limit);

    if (validItems.length === 0) {
      return { profileUrl, videos: [] };
    }

    const videos = await Promise.all(validItems.map((item) => fetchTikTokOEmbed(item)));
    return { profileUrl, videos };
  } catch (error) {
    console.error('Error reading content/tiktok.json:', error);
    return defaultResult;
  }
}
