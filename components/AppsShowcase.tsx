'use client';

import { useState, useMemo } from 'react';
import { Search, Sparkles, Smartphone, Monitor, Globe, Layers, RotateCcw } from 'lucide-react';
import { AppItem } from '@/lib/apps';
import AppCard from './AppCard';
import { useLanguage } from '@/context/LanguageContext';

interface AppsShowcaseProps {
  initialApps: AppItem[];
}

export default function AppsShowcase({ initialApps }: AppsShowcaseProps) {
  const { t, lang } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');

  const filterOptions = [
    { id: 'all', label: t('Semua Perangkat', 'All Devices'), icon: Layers },
    { id: 'android', label: t('HP Android', 'Android'), icon: Smartphone },
    { id: 'desktop', label: t('Laptop & PC', 'Desktop / PC'), icon: Monitor },
    { id: 'web', label: t('Web Browser', 'Web Browser'), icon: Globe },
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
    <div className="space-y-8">
      {/* Search & Platform Filter Controls */}
      <div className="bg-card border border-main rounded-2xl p-4 sm:p-6 shadow-2xs space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t(
              'Cari aplikasi berdasarkan nama atau fungsi (misal: TeleDrive, cloud, foto, email)...',
              'Search apps by name or purpose (e.g. TeleDrive, cloud, photo, email)...'
            )}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-main border border-main text-xs sm:text-sm font-sans text-main placeholder:text-muted focus:outline-none focus:border-blue-600 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-muted hover:text-main px-1"
            >
              ✕
            </button>
          )}
        </div>

        {/* Platform Quick Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-mono text-muted mr-1 font-medium hidden sm:inline-block">
            {t('Filter Perangkat:', 'Filter Device:')}
          </span>
          {filterOptions.map((opt) => {
            const Icon = opt.icon;
            const isActive = selectedPlatform === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setSelectedPlatform(opt.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all font-semibold ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20'
                    : 'bg-main text-sub hover:text-main border border-main hover:border-blue-500/30'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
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
              className="inline-flex items-center gap-1 text-xs font-mono text-muted hover:text-blue-500 ml-auto transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{t('Reset Filter', 'Reset')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Header Counter */}
      <div className="flex items-center justify-between text-xs font-mono text-sub px-1">
        <span>
          {t('Menampilkan', 'Showing')} <strong className="text-main font-bold">{filteredApps.length}</strong> {t('aplikasi siap pakai', 'ready-to-use apps')}
        </span>
        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          {t('100% Gratis & Publik', '100% Free & Public')}
        </span>
      </div>

      {/* Grid of App Cards */}
      {filteredApps.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredApps.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-card border border-main rounded-2xl p-12 text-center space-y-4 shadow-2xs">
          <div className="w-14 h-14 mx-auto rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
            <Search className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="text-base sm:text-lg font-bold text-main">
              {t('Aplikasi Tidak Ditemukan', 'No Apps Found')}
            </h4>
            <p className="text-sub text-xs sm:text-sm max-w-md mx-auto">
              {t(
                'Tidak ada aplikasi yang cocok dengan kata kunci atau filter yang Anda pilih. Coba gunakan kata kunci lain.',
                'No applications match your search keywords or chosen device filter. Try using another keyword.'
              )}
            </p>
          </div>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedPlatform('all');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t('Tampilkan Semua Aplikasi', 'Show All Apps')}</span>
          </button>
        </div>
      )}
    </div>
  );
}

