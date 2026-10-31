'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AppItem } from '@/lib/apps';
import AppCard from './AppCard';
import { useLanguage } from '@/context/LanguageContext';

interface FeaturedAppsSectionProps {
  apps: AppItem[];
}

export default function FeaturedAppsSection({ apps }: FeaturedAppsSectionProps) {
  const { t } = useLanguage();

  if (!apps || apps.length === 0) return null;

  const displayApps = apps.slice(0, 2);

  return (
    <section id="apps" className="py-16 border-b border-main">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1 font-bold">
              {t('Aplikasi Publik', 'Public Software')}
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-main">
              {t('Aplikasi & Utilitas Publik', 'Public Applications & Tools')}
            </h3>
            <p className="text-sub text-xs sm:text-sm mt-1 max-w-xl">
              {t(
                'Perangkat lunak dan sistem cloud mandiri yang dapat diakses langsung oleh pengguna.',
                'Standalone software and cloud systems accessible directly by users.'
              )}
            </p>
          </div>

          <Link
            href="/apps"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline font-bold shrink-0"
          >
            <span>{t('Lihat Seluruh Aplikasi', 'View All Applications')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {displayApps.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
      </div>
    </section>
  );
}
