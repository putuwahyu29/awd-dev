'use client';

import { useState } from 'react';
import { ExternalLink, Calendar, Rss, Play, Clapperboard } from 'lucide-react';
import { BlogPost } from '@/lib/rss';
import { TikTokFeedData } from '@/lib/tiktok';
import { useLanguage } from '@/context/LanguageContext';

interface BlogFeedProps {
  posts: BlogPost[];
  tiktok?: TikTokFeedData;
}

export default function BlogFeed({ posts, tiktok }: BlogFeedProps) {
  const { t } = useLanguage();
  const tiktokVideos = tiktok?.videos?.slice(0, 3) || [];
  const [activeTab, setActiveTab] = useState<'tiktok' | 'blog'>(
    tiktokVideos.length > 0 ? 'tiktok' : 'blog'
  );

  const top3Posts = posts.slice(0, 3);
  const tiktokProfileUrl = tiktok?.profileUrl || 'https://www.tiktok.com/@aguswahyudupayana';

  return (
    <section id="blog" className="py-14 border-b border-main bg-main">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1 flex items-center gap-1.5 font-bold">
              {activeTab === 'blog' ? <Rss className="w-3.5 h-3.5" /> : <Clapperboard className="w-3.5 h-3.5" />}
              {t('Artikel & Konten Edukasi', 'Articles & Creator Content')}
            </h2>
            <h3 className="text-xl sm:text-2xl font-bold text-main">
              {activeTab === 'blog'
                ? t('Artikel & Catatan Teknis Terbaru', 'Latest Technical Articles & Notes')
                : t('3 Konten TikTok Pilihan', 'Top 3 Featured TikTok Videos')}
            </h3>
          </div>

          <a
            href={activeTab === 'blog' ? 'https://blog.awd.my.id' : tiktokProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline font-medium shrink-0"
          >
            <span>{activeTab === 'blog' ? 'blog.awd.my.id' : '@aguswahyudupayana'}</span>
            <ExternalLink className="w-3.5 h-3.5 text-muted" />
          </a>
        </div>

        {/* Tab Switcher */}
        <div
          role="tablist"
          aria-label={t('Tab blog dan konten', 'Blog and content tabs')}
          className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-card border border-main shadow-2xs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'tiktok'}
            onClick={() => setActiveTab('tiktok')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeTab === 'tiktok'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-sub hover:text-main hover:bg-main'
            }`}
          >
            <Clapperboard className="w-3.5 h-3.5" />
            <span>{t('Konten Pilihan', 'Featured Content')}</span>
            {tiktokVideos.length > 0 && (
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] ${
                  activeTab === 'tiktok'
                    ? 'bg-white/20 text-white'
                    : 'bg-main text-muted border border-main'
                }`}
              >
                {tiktokVideos.length}
              </span>
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'blog'}
            onClick={() => setActiveTab('blog')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeTab === 'blog'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-sub hover:text-main hover:bg-main'
            }`}
          >
            <Rss className="w-3.5 h-3.5" />
            <span>{t('Artikel Blog', 'Blog Articles')}</span>
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] ${
                activeTab === 'blog'
                  ? 'bg-white/20 text-white'
                  : 'bg-main text-muted border border-main'
              }`}
            >
              {top3Posts.length}
            </span>
          </button>
        </div>

        {/* Blog Tab */}
        {activeTab === 'blog' && (
          <>
            {top3Posts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {top3Posts.map((post, idx) => (
                  <a
                    key={post.link + idx}
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-5 rounded-xl bg-card hover:bg-card-hover border border-main hover:border-sub transition-colors flex flex-col justify-between shadow-2xs"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono text-muted">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                          {post.pubDate}
                        </span>
                      </div>

                      <h4 className="text-base font-bold text-main group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug">
                        {post.title}
                      </h4>

                      <p className="text-sub text-xs line-clamp-3 leading-relaxed">
                        {post.snippet}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-main flex items-center justify-between text-xs font-mono text-muted">
                      <span className="text-sub group-hover:text-main flex items-center gap-1 font-medium">
                        {t('Baca Selengkapnya', 'Read Full Article')}
                        <ExternalLink className="w-3 h-3 text-muted" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center bg-card rounded-xl border border-main text-muted text-sm">
                {t(
                  'Artikel tidak dapat dimuat langsung. Silakan kunjungi blog.awd.my.id.',
                  'Articles could not be loaded. Please visit blog.awd.my.id.'
                )}
              </div>
            )}

            <div className="pt-2 text-center">
              <a
                href="https://blog.awd.my.id"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-medium text-main bg-card hover:bg-card-hover border border-main transition-colors shadow-2xs"
              >
                <span>{t('Lihat Semua Artikel di Blog', 'Explore All Articles on Blog')}</span>
                <ExternalLink className="w-3.5 h-3.5 text-muted" />
              </a>
            </div>
          </>
        )}

        {/* TikTok Tab */}
        {activeTab === 'tiktok' && (
          <>
            {tiktokVideos.length > 0 ? (
              <div
                className={`grid grid-cols-1 gap-5 ${
                  tiktokVideos.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
                }`}
              >
                {tiktokVideos.map((video, idx) => (
                  <a
                    key={video.url + idx}
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-xl bg-card hover:bg-card-hover border border-main hover:border-blue-500/50 transition-all overflow-hidden flex flex-col justify-between shadow-2xs"
                  >
                    <div className="relative aspect-16/10 bg-main overflow-hidden border-b border-main">
                      {video.thumbnailUrl ? (
                        <img
                          src={video.thumbnailUrl}
                          alt={video.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-slate-900 to-slate-800 text-white/80">
                          <Clapperboard className="w-10 h-10" />
                        </div>
                      )}

                      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                        <div className="w-11 h-11 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 fill-slate-900 ml-0.5" />
                        </div>
                      </div>

                      {video.badge && (
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-600 text-white shadow-xs">
                          {video.badge}
                        </span>
                      )}
                    </div>

                    <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                      <h4 className="text-sm font-bold text-main group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug">
                        {video.title}
                      </h4>

                      <div className="pt-2 border-t border-main flex items-center justify-between text-xs font-mono text-muted">
                        <span>{video.authorName}</span>
                        <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold">
                          {t('Tonton', 'Watch')}
                          <ExternalLink className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center bg-card rounded-xl border border-main space-y-3">
                <p className="text-sub text-sm">
                  {t(
                    'Belum ada link video TikTok yang ditambahkan. Tambahkan hingga 3 URL video TikTok melalui Keystatic (/keystatic → Konten TikTok Pilihan).',
                    'No TikTok video links added yet. Add up to 3 TikTok video URLs via Keystatic (/keystatic → Featured TikTok Content).'
                  )}
                </p>
                <a
                  href={tiktokProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                  <span>{t('Kunjungi Profil TikTok', 'Visit TikTok Profile')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
