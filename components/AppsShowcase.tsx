'use client';

import { useState, useMemo } from 'react';
import { Search, Smartphone, Monitor, Globe, Layers, RotateCcw } from 'lucide-react';
import { AppItem } from '@/lib/apps';
import AppCard from './AppCard';
import { useLanguage } from '@/context/LanguageContext';

interface AppsShowcaseProps {
  initialApps: AppItem[];
}

export default function AppsShowcase({ initialApps }: AppsShowcaseProps) {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');

  const filterOptions = [
    { id: 'all', label: t('Semua', 'All'), icon: Layers },
    { id: 'android', label: 'Android', icon: Smartphone },
    { id: 'desktop', label: 'Desktop', icon: Monitor },
    { id: 'web', label: 'Web', icon: Globe },
  ];

  const filteredApps = useMemo(() => {
    return initialApps.filter((app) => {
      // Platform filter
      if (selectedPlatform !== 'all') {
        const platformsLower = app.platforms.map((p) => p.toLowerCase());
        if (selectedPlatform === 'android' && !platformsLower.some((p) => p.includes('android'))) {
          return false;
        }
        if (
          selectedPlatform === 'desktop' &&
          !platformsLower.some(
            (p) =>
              p.includes('windows') ||
              p.includes('mac') ||
              p.includes('linux') ||
              p.includes('desktop')
          )
        ) {
          return false;
        }
        if (selectedPlatform === 'web' && !platformsLower.some((p) => p.includes('web'))) {
          return false;
        }
      }

      // Search query filter
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = app.name.toLowerCase().includes(q);
        const matchesTagline =
          app.tagline.toLowerCase().includes(q) || (app.taglineEn && app.taglineEn.toLowerCase().includes(q));
        const matchesDesc =
          app.description.toLowerCase().includes(q) ||
          (app.descriptionEn && app.descriptionEn.toLowerCase().includes(q));
        const matchesCategory =
          app.category.toLowerCase().includes(q) ||
          (app.categoryEn && app.categoryEn.toLowerCase().includes(q));
        const matchesPlatform = app.platforms.some((p) => p.toLowerCase().includes(q));

        return matchesName || matchesTagline || matchesDesc || matchesCategory || matchesPlatform;
      }

      return true;
    });
  }, [initialApps, selectedPlatform, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t('Cari nama aplikasi atau kata kunci...', 'Search apps by name or keywords...')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-2 rounded-lg bg-card border border-main text-xs font-mono text-main placeholder:text-muted focus:outline-none focus:border-blue-600 transition-colors shadow-2xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-mono text-muted hover:text-main px-1"
            >
              ✕
            </button>
          )}
        </div>

        {/* Platform Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {filterOptions.map((opt) => {
            const Icon = opt.icon;
            const isActive = selectedPlatform === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setSelectedPlatform(opt.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono transition-colors font-medium shrink-0 ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'bg-card text-sub hover:text-main border border-main hover:bg-card-hover'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{opt.label}</span>
              </button>
            );
          })}

          {(selectedPlatform !== 'all' || searchQuery !== '') && (
            <button
              onClick={() => {
                setSelectedPlatform('all');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-1 text-xs font-mono text-muted hover:text-blue-500 pl-1 transition-colors shrink-0"
              title={t('Reset Filter', 'Reset')}
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Counter */}
      <div className="text-xs font-mono text-sub">
        {t('Menampilkan', 'Showing')} <span className="text-main font-semibold">{filteredApps.length}</span> {t('aplikasi', 'applications')}
      </div>

      {/* Grid */}
      {filteredApps.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredApps.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
      ) : (
        <div className="bg-card border border-main rounded-xl p-10 text-center space-y-3">
          <p className="text-sub text-xs sm:text-sm">
            {t('Tidak ada aplikasi yang sesuai dengan filter atau kata kunci.', 'No applications found matching your search.')}
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedPlatform('all');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-main hover:bg-card-hover border border-main text-main transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{t('Reset Filter', 'Reset Filter')}</span>
          </button>
        </div>
      )}
    </div>
  );
}
