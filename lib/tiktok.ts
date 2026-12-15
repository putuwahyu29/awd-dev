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

async function fetchTikTokOEmbed(item: TikTokConfigItem): Promise<TikTokVideo> {
  const fallback: TikTokVideo = {
    url: item.url,
    title: item.customTitle || 'Konten Edukasi & Tips Coding di TikTok',
    authorName: '@aguswahyudupayana',
    thumbnailUrl: item.thumbnail || undefined,
    badge: item.badge || undefined,
  };

  try {
    const endpoint = `https://www.tiktok.com/oembed?url=${encodeURIComponent(item.url)}`;
    const res = await fetch(endpoint, {
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return fallback;
    }

    const data = (await res.json()) as TikTokOEmbedResponse;
    return {
      url: item.url,
      title: item.customTitle?.trim() || data.title?.trim() || fallback.title,
      authorName: data.author_name ? `@${data.author_name.replace(/^@/, '')}` : fallback.authorName,
      thumbnailUrl: item.thumbnail || data.thumbnail_url || undefined,
      badge: item.badge || undefined,
    };
  } catch {
    return fallback;
  }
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
