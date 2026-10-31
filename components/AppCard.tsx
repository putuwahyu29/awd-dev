'use client';

import { ExternalLink, Smartphone, Monitor, Globe, Layers } from 'lucide-react';
import { AppItem } from '@/lib/apps';
import { useLanguage } from '@/context/LanguageContext';

interface AppCardProps {
  app: AppItem;
}

export default function AppCard({ app }: AppCardProps) {
  const { t, lang } = useLanguage();

  const isEn = lang === 'en';
  const tagline = isEn && app.taglineEn ? app.taglineEn : app.tagline;
  const description = isEn && app.descriptionEn ? app.descriptionEn : app.description;
  const category = isEn && app.categoryEn ? app.categoryEn : app.category;

  const getPlatformBadge = (platformName: string) => {
    const p = platformName.toLowerCase();
    if (p.includes('android')) {
      return {
        label: 'Android',
        icon: Smartphone,
      };
    }
    if (p.includes('windows') || p.includes('mac') || p.includes('linux') || p.includes('desktop')) {
      return {
        label: 'Desktop',
        icon: Monitor,
      };
    }
    if (p.includes('web')) {
      return {
        label: 'Web',
        icon: Globe,
      };
    }
    return {
      label: platformName,
      icon: Layers,
    };
  };

  // Group platforms to keep badges compact & professional
  const uniquePlatformBadges = Array.from(
    new Set(
      app.platforms.map((p) => {
        const lower = p.toLowerCase();
        if (lower.includes('android')) return 'android';
        if (lower.includes('windows') || lower.includes('mac') || lower.includes('linux') || lower.includes('desktop')) {
          return 'desktop';
        }
        if (lower.includes('web')) return 'web';
        return lower;
      })
    )
  ).map((type) => getPlatformBadge(type));

  return (
    <div className="group bg-card hover:bg-card-hover border border-main hover:border-blue-500/40 rounded-xl p-5 sm:p-6 transition-all duration-200 flex flex-col justify-between shadow-2xs hover:shadow-md">
      {/* Top Header & Content */}
      <div className="space-y-4">
        {/* App Identity */}
        <div className="flex items-start gap-3.5">
          <div className="w-14 h-14 rounded-xl overflow-hidden bg-main border border-main shrink-0 p-1 flex items-center justify-center">
            <img
              src={app.icon}
              alt={app.name}
              className="w-full h-full object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/apple-icon.png';
              }}
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[11px] font-mono text-muted uppercase tracking-wider font-medium">
                {category}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-main group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
              {app.name}
            </h3>

            {tagline && (
              <p className="text-xs text-sub line-clamp-1 mt-0.5 font-medium">
                {tagline}
              </p>
            )}
          </div>
        </div>

        {/* Concise Description */}
        <p className="text-sub text-xs sm:text-sm leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Platform Tags */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {uniquePlatformBadges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono bg-main text-sub font-medium border border-main"
              >
                <Icon className="w-3 h-3 text-muted" />
                <span>{badge.label}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-4 mt-5 border-t border-main flex items-center justify-between">
        <span className="text-[11px] font-mono text-muted">
          {app.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
        </span>

        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all shadow-xs group/btn"
        >
          <span>{t('Kunjungi Website', 'Visit Website')}</span>
          <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
}
