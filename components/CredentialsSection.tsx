'use client';

import { useState } from 'react';
import {
  Award,
  GraduationCap,
  Code2,
  Star,
  ExternalLink,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Mic,
  MapPin,
  Calendar,
  Video,
  FileText,
  Pin,
  X,
  ZoomIn,
} from 'lucide-react';
import { Publication } from '@/lib/publications';
import { Certification } from '@/lib/certifications';
import { GitHubRepo } from '@/lib/github';
import { SpeakingEvent } from '@/lib/speaking';
import { useLanguage } from '@/context/LanguageContext';

interface CredentialsSectionProps {
  publications: Publication[];
  certifications: Certification[];
  repos: GitHubRepo[];
  speakingEvents?: SpeakingEvent[];
}

type TabKey = 'publications' | 'certifications' | 'speaking' | 'github';

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function CredentialsSection({
  publications,
  certifications,
  repos,
  speakingEvents = [],
}: CredentialsSectionProps) {
  const { lang, t } = useLanguage();

  const formatSpeakingDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
    if (!match) return dateStr;
    const year = Number(match[1]);
    const month = Number(match[2]) - 1;
    const day = Number(match[3]);
    const date = new Date(Date.UTC(year, month, day));
    return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(date);
  };

  const availableTabs: { key: TabKey; label: string; count: number }[] = [
    { key: 'speaking' as TabKey, label: t('Speaker', 'Speaking'), count: speakingEvents.length },
    ...(certifications.length > 0
      ? [{ key: 'certifications' as TabKey, label: t('Sertifikasi', 'Certifications'), count: certifications.length }]
      : []),
    ...(publications.length > 0
      ? [{ key: 'publications' as TabKey, label: t('Publikasi', 'Publications'), count: publications.length }]
      : []),
    ...(repos.length > 0
      ? [{ key: 'github' as TabKey, label: 'GitHub', count: repos.slice(0, 3).length }]
      : []),
  ];

  const [activeTab, setActiveTab] = useState<TabKey>(availableTabs[0]?.key || 'speaking');
  const [previewEvent, setPreviewEvent] = useState<SpeakingEvent | null>(null);

  if (availableTabs.length === 0) return null;

  const top3Repos = repos.slice(0, 3);

  return (
    <section id="credentials" className="py-16 border-b border-main bg-main">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header & Contextual Link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1 font-bold">
              {t('Kredensial & Kontribusi', 'Credentials & Contributions')}
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-main">
              {t('Riset, Sertifikasi, Speaker & Open Source', 'Research, Certifications, Speaking & Open Source')}
            </h3>
            <p className="text-sub text-xs sm:text-sm mt-1 max-w-xl">
              {t(
                'Rekam jejak publikasi ilmiah, sertifikasi teknis, pengalaman pembicara (online/offline), dan repositori terbuka di GitHub.',
                'Track record of scientific publications, verified certifications, online/offline speaking engagements, and open-source GitHub repositories.'
              )}
            </p>
          </div>

          {activeTab === 'publications' && (
            <a
              href="https://scholar.google.com/citations?user=NeiAOi8AAAAJ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold text-blue-600 dark:text-blue-400 bg-card hover:bg-card-hover border border-main transition-all shadow-2xs shrink-0 self-start md:self-auto"
            >
              <GraduationCap className="w-4 h-4" />
              <span>{t('Profil Google Scholar', 'Google Scholar Profile')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          {activeTab === 'certifications' && (
            <a
              href="https://www.linkedin.com/in/aguswahyu/details/certifications/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold text-blue-600 dark:text-blue-400 bg-card hover:bg-card-hover border border-main transition-all shadow-2xs shrink-0 self-start md:self-auto"
            >
              <Award className="w-4 h-4" />
              <span>{t('Lihat di LinkedIn', 'View on LinkedIn')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          {activeTab === 'speaking' && (
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold text-blue-600 dark:text-blue-400 bg-card hover:bg-card-hover border border-main transition-all shadow-2xs shrink-0 self-start md:self-auto"
            >
              <Mic className="w-4 h-4" />
              <span>{t('Undang sebagai Pembicara', 'Invite as Speaker')}</span>
            </a>
          )}

          {activeTab === 'github' && (
            <a
              href="https://github.com/putuwahyu29"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold text-blue-600 dark:text-blue-400 bg-card hover:bg-card-hover border border-main transition-all shadow-2xs shrink-0 self-start md:self-auto"
            >
              <GithubIcon className="w-4 h-4" />
              <span>{t('Profil GitHub (@putuwahyu29)', 'GitHub Profile (@putuwahyu29)')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {/* Segmented Tab Control */}
        <div
          role="tablist"
          aria-label={t('Tab kredensial', 'Credentials tabs')}
          className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-card border border-main shadow-2xs"
        >
          {availableTabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-sub hover:text-main hover:bg-main'
                }`}
              >
                {tab.key === 'publications' && <GraduationCap className="w-3.5 h-3.5" />}
                {tab.key === 'certifications' && <Award className="w-3.5 h-3.5" />}
                {tab.key === 'speaking' && <Mic className="w-3.5 h-3.5" />}
                {tab.key === 'github' && <GithubIcon className="w-3.5 h-3.5" />}
                <span>{tab.label}</span>
                {tab.count > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-main text-muted border border-main'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Panel: Publications */}
        {activeTab === 'publications' && (
          <div className="space-y-4">
            {publications.map((pub) => (
              <div
                key={pub.id}
                className="p-6 rounded-xl bg-card border border-main hover:border-sub transition-colors shadow-2xs"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted">
                      <span className="px-2 py-0.5 rounded bg-main text-main font-semibold border border-main">
                        {t(pub.type)}
                      </span>
                      <span>• {pub.year}</span>
                      <span>• {pub.journal}</span>
                    </div>

                    <h4 className="text-lg font-bold text-main leading-snug">{pub.title}</h4>

                    <p className="text-xs text-muted">
                      {t('Penulis:', 'Authors:')}{' '}
                      <span className="text-sub font-medium">{pub.authors}</span>
                    </p>

                    <p className="text-sub text-xs sm:text-sm leading-relaxed pt-1">
                      {pub.abstract}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {pub.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-main text-sub border border-main"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {pub.link && (
                    <div className="shrink-0 pt-1">
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-sub bg-main hover:bg-card-hover border border-main transition-colors shadow-2xs"
                      >
                        <span>{t('Publikasi DOI', 'View Publication DOI')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab Panel: Certifications */}
        {activeTab === 'certifications' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="group p-5 rounded-xl bg-card border border-main hover:border-blue-500/50 transition-all flex flex-col justify-between h-full shadow-xs hover:shadow-md"
              >
                <div className="space-y-3.5">
                  {/* Top Header: Icon/Badge + Issuer + Year */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {cert.badgeImageUrl ? (
                        <img
                          src={cert.badgeImageUrl}
                          alt={cert.title}
                          className="w-10 h-10 object-contain rounded-xl border border-main bg-main p-1 shrink-0"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                          <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-mono font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400 truncate">
                          {cert.issuer}
                        </p>
                        {cert.credentialId && (
                          <p className="text-[11px] font-mono text-muted truncate">
                            ID: {cert.credentialId}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {cert.level && (
                        <span className="text-[10px] font-mono text-muted bg-main border border-main px-2 py-0.5 rounded-md">
                          {cert.level}
                        </span>
                      )}
                      <span className="text-xs font-mono text-sub bg-main border border-main px-2 py-0.5 rounded-md">
                        {cert.issueDate}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h4 className="text-base font-bold text-main leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {cert.title}
                  </h4>

                  {/* Skills */}
                  {cert.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-main text-sub border border-main"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="pt-3.5 mt-4 border-t border-main flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{t('Terverifikasi', 'Verified')}</span>
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-main hover:bg-card-hover border border-main text-blue-600 dark:text-blue-400 font-semibold transition-colors"
                    >
                      <span>{t('Lihat Kredensial', 'View Credential')}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab Panel: Speaking */}
        {activeTab === 'speaking' && (
          speakingEvents.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {speakingEvents.map((item) => (
                <div
                  key={item.slug}
                  role="button"
                  tabIndex={0}
                  onClick={() => setPreviewEvent(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setPreviewEvent(item);
                    }
                  }}
                  className="group h-full rounded-xl bg-card hover:bg-card-hover border border-main hover:border-blue-500/50 transition-all overflow-hidden flex flex-col sm:flex-row shadow-2xs cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {item.image && (
                    <div className="relative w-full h-56 sm:h-auto sm:w-44 sm:aspect-4/5 shrink-0 bg-main border-b sm:border-b-0 sm:border-r border-main overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                        loading="lazy"
                      />
                      {item.pinned && (
                        <span
                          title={t('Acara Unggulan', 'Featured Event')}
                          className="absolute top-2 left-2 p-1.5 rounded-lg bg-amber-500/90 text-white shadow-sm backdrop-blur-xs"
                        >
                          <Pin className="w-3.5 h-3.5" />
                        </span>
                      )}
                      <span className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-xs">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  )}

                  <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 min-w-0 gap-3">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                              item.format === 'Offline'
                                ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30'
                                : item.format === 'Hybrid'
                                ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30'
                                : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                            }`}
                          >
                            {item.format}
                          </span>
                        </div>

                        {item.date && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted shrink-0">
                            <Calendar className="w-3 h-3" />
                            {formatSpeakingDate(item.date)}
                          </span>
                        )}
                      </div>

                      <h4 className="text-sm sm:text-base font-bold text-main leading-snug line-clamp-2">
                        {item.title}
                      </h4>

                      <p className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold line-clamp-1">
                        {item.event}
                      </p>

                      {item.location && (
                        <p className="inline-flex items-center gap-1.5 text-xs text-muted max-w-full">
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{item.location}</span>
                        </p>
                      )}

                      {item.description && (
                        <p className="text-sub text-xs leading-relaxed line-clamp-3">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div className="pt-2.5 border-t border-main flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {item.slidesUrl && (
                          <a
                            href={item.slidesUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono text-sub hover:text-main bg-main hover:bg-card-hover border border-main transition-colors"
                          >
                            <FileText className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                            <span>{t('Materi Slide', 'Slides')}</span>
                            <ArrowUpRight className="w-3 h-3 text-muted" />
                          </a>
                        )}
                        {item.recordingUrl && (
                          <a
                            href={item.recordingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono text-sub hover:text-main bg-main hover:bg-card-hover border border-main transition-colors"
                          >
                            <Video className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span>{t('Info / Rekaman', 'Details / Recording')}</span>
                            <ArrowUpRight className="w-3 h-3 text-muted" />
                          </a>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-blue-600 dark:text-blue-400 group-hover:underline ml-auto">
                        <span>{t('Detail lengkap', 'Full details')}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center bg-card rounded-xl border border-main space-y-2">
              <p className="text-sub text-sm">
                {t(
                  'Belum ada riwayat acara speaker yang ditambahkan. Tambahkan acara online atau offline melalui Keystatic (/keystatic → Speaker & Pembicara).',
                  'No speaking engagements added yet. Add online or offline events via Keystatic (/keystatic → Speaker & Pembicara).'
                )}
              </p>
            </div>
          )
        )}

        {/* Tab Panel: GitHub */}
        {activeTab === 'github' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {top3Repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-xl bg-card hover:bg-card-hover border border-main hover:border-sub transition-colors flex flex-col justify-between shadow-2xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold font-mono text-main group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                      {repo.name}
                    </h4>
                    <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-main transition-colors shrink-0" />
                  </div>

                  <p className="text-sub text-xs line-clamp-2 leading-relaxed font-normal">
                    {repo.description ||
                      t('Repositori terbuka di GitHub @putuwahyu29', 'Public repository on GitHub @putuwahyu29')}
                  </p>
                </div>

                <div className="pt-4 mt-3 border-t border-main flex items-center justify-between text-xs font-mono text-muted">
                  <span className="flex items-center gap-1 text-sub">
                    <Code2 className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                    {repo.language || 'Code'}
                  </span>

                  <span className="flex items-center gap-1 text-amber-500 font-medium">
                    <Star className="w-3 h-3 fill-amber-400" />
                    {repo.stargazers_count}
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Speaking Detail & Poster Modal */}
      {previewEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setPreviewEvent(null)}
          role="dialog"
          aria-modal="true"
          aria-label={previewEvent.title}
        >
          <div
            className="relative max-w-2xl w-full rounded-2xl bg-card border border-main overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-main shrink-0">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                      previewEvent.format === 'Offline'
                        ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30'
                        : previewEvent.format === 'Hybrid'
                        ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30'
                        : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                    }`}
                  >
                    {previewEvent.format}
                  </span>
                  {previewEvent.date && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted">
                      <Calendar className="w-3 h-3" />
                      {formatSpeakingDate(previewEvent.date)}
                    </span>
                  )}
                </div>
                <h4 className="text-base sm:text-lg font-bold text-main leading-snug">
                  {previewEvent.title}
                </h4>
                <p className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold">
                  {previewEvent.event}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewEvent(null)}
                aria-label={t('Tutup detail', 'Close details')}
                className="p-1.5 rounded-lg bg-main hover:bg-card-hover text-sub hover:text-main border border-main transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 space-y-4">
              {previewEvent.image && (
                <div className="bg-main p-3 rounded-xl border border-main flex items-center justify-center">
                  <img
                    src={previewEvent.image}
                    alt={previewEvent.title}
                    className="max-h-[55vh] w-auto object-contain rounded-lg"
                  />
                </div>
              )}

              {previewEvent.location && (
                <div className="flex items-start gap-2 text-xs text-sub">
                  <MapPin className="w-4 h-4 shrink-0 text-muted mt-0.5" />
                  <span>{previewEvent.location}</span>
                </div>
              )}

              {previewEvent.description && (
                <p className="text-sm text-sub leading-relaxed">{previewEvent.description}</p>
              )}

              {(previewEvent.slidesUrl || previewEvent.recordingUrl) && (
                <div className="pt-3 border-t border-main flex flex-wrap items-center gap-2">
                  {previewEvent.slidesUrl && (
                    <a
                      href={previewEvent.slidesUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-sub hover:text-main bg-main hover:bg-card-hover border border-main transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      <span>{t('Materi Slide', 'Slides')}</span>
                      <ArrowUpRight className="w-3 h-3 text-muted" />
                    </a>
                  )}
                  {previewEvent.recordingUrl && (
                    <a
                      href={previewEvent.recordingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-sub hover:text-main bg-main hover:bg-card-hover border border-main transition-colors"
                    >
                      <Video className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{t('Info / Rekaman', 'Details / Recording')}</span>
                      <ArrowUpRight className="w-3 h-3 text-muted" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
