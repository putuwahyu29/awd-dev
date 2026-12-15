import fs from 'fs';
import path from 'path';

export interface SpeakingEvent {
  slug: string;
  title: string;
  event: string;
  format: 'Online' | 'Offline' | 'Hybrid';
  role: string;
  date: string;
  location: string;
  image?: string;
  description: string;
  slidesUrl?: string;
  recordingUrl?: string;
  pinned?: boolean;
}

const speakingDirectory = path.join(process.cwd(), 'content', 'speaking');

export async function getSpeakingEvents(): Promise<SpeakingEvent[]> {
  try {
    if (!fs.existsSync(speakingDirectory)) {
      return [];
    }

    const fileNames = fs.readdirSync(speakingDirectory).filter((f) => f.endsWith('.json'));
    const items: SpeakingEvent[] = fileNames.map((fileName) => {
      const slug = fileName.replace(/\.json$/, '');
      const fullPath = path.join(speakingDirectory, fileName);
      const raw = fs.readFileSync(fullPath, 'utf8');
      const data = JSON.parse(raw);

      return {
        slug,
        title: data.title || slug,
        event: data.event || '',
        format: data.format === 'Offline' || data.format === 'Hybrid' ? data.format : 'Online',
        role: data.role || 'Speaker',
        date: data.date || '',
        location: data.location || '',
        image: data.image || undefined,
        description: data.description || '',
        slidesUrl: data.slidesUrl || undefined,
        recordingUrl: data.recordingUrl || undefined,
        pinned: Boolean(data.pinned),
      };
    });

    return items.sort((a, b) => {
      const pinDiff = (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
      if (pinDiff !== 0) return pinDiff;
      return (b.date || '').localeCompare(a.date || '');
    });
  } catch (error) {
    console.error('Error reading content/speaking:', error);
    return [];
  }
}
