import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Sparkles, ShieldCheck, HeartHandshake, Zap } from 'lucide-react';
import { getApps } from '@/lib/apps';
import Navbar from '@/components/Navbar';
import AppsShowcase from '@/components/AppsShowcase';
import Footer from '@/components/Footer';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://awd.my.id';

export const metadata: Metadata = {
  title: 'Katalog Aplikasi & Produk Publik Siap Pakai — awd.dev',
  description:
    'Temukan dan gunakan berbagai aplikasi publik, penyimpanan cloud tanpa batas kuota, alat privasi, dan software gratis karya I Putu Agus Wahyu Dupayana untuk HP Android, Laptop, dan Web.',
  alternates: {
    canonical: `${siteUrl}/apps`,
  },
  openGraph: {
    title: 'Katalog Aplikasi & Produk Publik Siap Pakai | awd.dev',
    description:
      'Aplikasi gratis, penyimpanan cloud, dan alat digital karya I Putu Agus Wahyu Dupayana yang dapat langsung digunakan oleh masyarakat umum.',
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
    title: 'Katalog Aplikasi & Produk Publik Siap Pakai | awd.dev',
    description:
      'Koleksi aplikasi dan software gratis siap pakai karya I Putu Agus Wahyu Dupayana.',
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
        name: 'Katalog Aplikasi Publik Siap Pakai — I Putu Agus Wahyu Dupayana',
        description:
          'Koleksi aplikasi gratis, cloud storage, dan alat produktivitas karya I Putu Agus Wahyu Dupayana.',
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
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'IDR',
        },
      })),
    ],
  };

  return (
    <div className="bg-main text-main flex flex-col min-h-screen font-sans selection:bg-blue-600 selection:text-white">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appsJsonLd) }}
      />

      <main className="flex-1 pt-24 sm:pt-28 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Breadcrumb / Back Navigation */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono text-muted hover:text-blue-600 transition-colors py-1 group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              <span>Kembali ke Beranda (awd.dev)</span>
            </Link>
          </div>

          {/* Page Hero Header */}
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>APLIKASI & PRODUK PUBLIK</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-main tracking-tight leading-tight">
              Aplikasi Siap Pakai untuk Kebutuhan Anda
            </h1>

            <p className="text-sub text-sm sm:text-base leading-relaxed">
              Koleksi aplikasi, alat produktivitas, dan penyimpanan awan karya <strong>I Putu Agus Wahyu Dupayana</strong> yang dapat Anda gunakan secara langsung dan gratis. Klik tombol pada masing-masing aplikasi untuk langsung menuju website resminya.
            </p>
          </div>

          {/* Quick Value Propositions / Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-card border border-main shadow-2xs">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs sm:text-sm font-bold text-main">100% Gratis Digunakan</h4>
                <p className="text-[11px] sm:text-xs text-sub leading-normal">
                  Seluruh aplikasi bebas dipakai tanpa biaya tersembunyi.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-card border border-main shadow-2xs">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500 shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs sm:text-sm font-bold text-main">Aman & Terpercaya</h4>
                <p className="text-[11px] sm:text-xs text-sub leading-normal">
                  Fokus pada privasi data Anda dengan arsitektur sisi klien.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-card border border-main shadow-2xs">
              <div className="p-2 rounded-lg bg-purple-500/10 text-purple-500 shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs sm:text-sm font-bold text-main">Multi-Platform</h4>
                <p className="text-[11px] sm:text-xs text-sub leading-normal">
                  Tersedia untuk HP Android, Laptop/PC, dan Web Browser.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Apps Showcase Grid */}
          <AppsShowcase initialApps={apps} />

          {/* Footer Callout */}
          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-card border border-main text-center space-y-3 shadow-2xs">
            <h3 className="text-lg sm:text-xl font-bold text-main">
              Punya Masukan atau Ide Fitur Baru?
            </h3>
            <p className="text-sub text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
              Seluruh aplikasi ini terus dikembangkan secara aktif. Jika Anda menemukan kendala atau memiliki saran fitur yang ingin ditambahkan, jangan ragu untuk menghubungi saya.
            </p>
            <div className="pt-2">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm"
              >
                <HeartHandshake className="w-3.5 h-3.5" />
                <span>Kirim Masukan & Hubungi Saya</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

