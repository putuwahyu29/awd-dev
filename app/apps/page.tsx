import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getApps } from '@/lib/apps';
import Navbar from '@/components/Navbar';
import AppsShowcase from '@/components/AppsShowcase';
import Footer from '@/components/Footer';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://awd.my.id';

export const metadata: Metadata = {
  title: 'Katalog Aplikasi & Produk Publik — awd.dev',
  description:
    'Daftar produk perangkat lunak, sistem penyimpanan awan, dan utilitas digital karya I Putu Agus Wahyu Dupayana yang dapat digunakan langsung oleh publik.',
  alternates: {
    canonical: `${siteUrl}/apps`,
  },
  openGraph: {
    title: 'Katalog Aplikasi & Produk Publik | awd.dev',
    description:
      'Daftar produk perangkat lunak dan utilitas digital karya I Putu Agus Wahyu Dupayana.',
    url: `${siteUrl}/apps`,
    siteName: 'awd.dev',
    type: 'website',
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Katalog Aplikasi Publik — I Putu Agus Wahyu Dupayana',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Katalog Aplikasi & Produk Publik | awd.dev',
    description:
      'Daftar aplikasi dan produk perangkat lunak karya I Putu Agus Wahyu Dupayana.',
    images: [`${siteUrl}/og-image.jpg`],
    creator: '@putuwahyu29',
  },
};

export const revalidate = 3600;

export default async function AppsPage() {
  const apps = await getApps();

  const appsJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/apps/#collectionpage`,
        url: `${siteUrl}/apps`,
        name: 'Katalog Aplikasi Publik — I Putu Agus Wahyu Dupayana',
        description:
          'Koleksi aplikasi dan sistem perangkat lunak karya I Putu Agus Wahyu Dupayana.',
        publisher: {
          '@id': `${siteUrl}/#person`,
        },
      },
      ...apps.map((app) => ({
        '@type': 'SoftwareApplication',
        name: app.name,
        description: app.description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: app.platforms.join(', '),
        url: app.url,
      })),
    ],
  };

  return (
    <div className="bg-main text-main flex flex-col min-h-screen font-sans selection:bg-blue-600 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appsJsonLd) }}
      />

      <Navbar />

      <main className="pt-24 flex-1">
        {/* Header Banner */}
        <div className="bg-card border-b border-main py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-mono font-medium text-sub bg-main hover:bg-card-hover border border-main transition-colors w-fit shadow-2xs group"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 group-hover:-translate-x-1 transition-transform" />
              <span>Kembali ke Beranda</span>
            </Link>

            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-main tracking-tight">
                Katalog Aplikasi & Produk Publik
              </h1>
              <p className="text-sub text-sm sm:text-base mt-1.5 max-w-2xl leading-relaxed">
                Daftar aplikasi mandiri, sistem penyimpanan cloud, dan utilitas digital karya <strong>I Putu Agus Wahyu Dupayana</strong> yang dirilis dan dapat digunakan langsung oleh publik ({apps.length} Aplikasi).
              </p>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <AppsShowcase initialApps={apps} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
