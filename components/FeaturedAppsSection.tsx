'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { AppItem } from '@/lib/apps';
import AppCard from './AppCard';
import { useLanguage } from '@/context/LanguageContext';

interface FeaturedAppsSectionProps {
  apps: AppItem[];
}

export default function FeaturedAppsSection({ apps }: FeaturedAppsSectionProps) {
  const { t } = useLanguage();

  if (!apps || apps.length === 0) return null;

  // Take top 2 featured apps for the homepage highlight
  const displayApps = apps.slice(0, 2);

  return (
    <section id="apps" className="py-16 border-b border-main bg-card/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('Aplikasi & Software Publik', 'Public Apps & Software')}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-main">
              {t('Aplikasi Siap Pakai untuk Publik', 'Ready-to-Use Public Apps')}
            </h3>
            <p className="text-sub text-xs sm:text-sm mt-1 max-w-xl">
              {t(
                'Koleksi produk digital dan penyimpanan cloud gratis yang dapat langsung Anda buka dan gunakan sekarang juga.',
                'A collection of free digital products and cloud storage that you can open and use right now.'
              )}
            </p>
          </div>

          <Link
            href="/apps"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline font-bold shrink-0"
          >
            <span>{t('Buka Katalog Seluruh Aplikasi', 'View All Apps Catalog')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {displayApps.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
      </div>
    </section>
  );
}

