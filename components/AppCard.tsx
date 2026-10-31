'use client';

import { ExternalLink, Smartphone, Monitor, Globe, CheckCircle2, Sparkles, Layers } from 'lucide-react';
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

  // Helper for user-friendly platform labels and icons
  const getPlatformInfo = (platformName: string) => {
    const p = platformName.toLowerCase();
    if (p.includes('android')) {
      return {
        label: t('HP Android', 'Android App'),
        icon: Smartphone,
        color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
      };
    }
    if (p.includes('windows') || p.includes('mac') || p.includes('linux') || p.includes('desktop')) {
      return {
        label: t('Laptop & PC', 'Desktop (PC/Mac)'),
        icon: Monitor,
        color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
      };
    }
    if (p.includes('web')) {
      return {
        label: t('Web Browser', 'Web Browser'),
        icon: Globe,
        color: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
      };
    }
    return {
      label: platformName,
      icon: Layers,
      color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    };
  };

  // Group platforms to avoid duplicates like Windows, macOS, Linux showing as 3 desktop badges
  const uniquePlatformTypes = Array.from(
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
  ).map((type) => {
    if (type === 'android') return getPlatformInfo('android');
    if (type === 'desktop') return getPlatformInfo('windows');
    if (type === 'web') return getPlatformInfo('web');
    return getPlatformInfo(type);
  });

  return (
    <div className="group bg-card hover:bg-card-hover border border-main hover:border-blue-500/40 rounded-2xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between shadow-2xs hover:shadow-xl hover:-translate-y-1 relative overflow-hidden">
      {/* Top Background Gradient Glow Accent */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-blue-500/5 rounded-bl-full pointer-events-none group-hover:bg-blue-500/10 transition-colors" />

      {/* Main Content Area */}
      <div className="space-y-5">
        {/* Header: Icon, Name, Category, & Status */}
        <div className="flex items-start gap-4">
          {/* Squircle App Logo */}
          <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-2xl overflow-hidden bg-main border border-main shrink-0 shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
            <img
              src={app.icon}
              alt={`${app.name} logo`}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/apple-icon.png';
              }}
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                {category}
              </span>

              {app.status === 'Live' && (
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {t('Siap Pakai', 'Ready to Use')}
                </span>
              )}
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-main group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
              {app.name}
            </h3>

            {tagline && (
              <p className="text-xs sm:text-sm font-medium text-sub line-clamp-1 mt-0.5">
                {tagline}
              </p>
            )}
          </div>
        </div>

        {/* Human-friendly Description */}
        <p className="text-sub text-xs sm:text-sm leading-relaxed line-clamp-3">
          {description}
        </p>

        {/* Platform Badges */}
        <div className="space-y-2 pt-1">
          <span className="text-[11px] font-mono text-muted uppercase tracking-wider block font-medium">
            {t('Dapat Digunakan di:', 'Available on:')}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {uniquePlatformTypes.map((plat, idx) => {
              const IconComponent = plat.icon;
              return (
                <span
                  key={idx}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-bold border ${plat.color}`}
                >
                  <IconComponent className="w-3.5 h-3.5 shrink-0" />
                  <span>{plat.label}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer: Single Clean Primary CTA Button */}
      <div className="pt-6 mt-6 border-t border-main">
        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-mono text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.99] transition-all shadow-md shadow-blue-500/20 group/btn"
        >
          <span>{t('Buka Aplikasi / Kunjungi Website Resmi', 'Open App / Official Website')}</span>
          <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
}

