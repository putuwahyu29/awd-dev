/**
 * Formats a YYYY-MM-DD date string into a localized human-readable date
 * (e.g. "21 November 2026" for Indonesian, "November 21, 2026" for English).
 */
export function formatDisplayDate(dateStr?: string, lang: 'id' | 'en' = 'id'): string {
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
}
