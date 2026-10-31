import fs from 'fs';
import path from 'path';

export interface AppItem {
  slug: string;
  name: string;
  tagline: string;
  taglineEn?: string;
  description: string;
  descriptionEn?: string;
  icon: string;
  url: string;
  platforms: string[];
  category: string;
  categoryEn?: string;
  status: 'Live' | 'Beta' | 'Coming Soon' | string;
  featured?: boolean;
  order: number;
}

const appsDirectory = path.join(process.cwd(), 'content/apps');

export async function getApps(): Promise<AppItem[]> {
  if (!fs.existsSync(appsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(appsDirectory);
  const apps: AppItem[] = [];

  for (const fileName of fileNames) {
    if (!fileName.endsWith('.json')) continue;
    const slug = fileName.replace(/\.json$/, '');
    const fullPath = path.join(appsDirectory, fileName);

    try {
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const data = JSON.parse(fileContents);

      apps.push({
        slug,
        name: String(data.name || slug),
        tagline: String(data.tagline || ''),
        taglineEn: data.taglineEn ? String(data.taglineEn) : undefined,
        description: String(data.description || ''),
        descriptionEn: data.descriptionEn ? String(data.descriptionEn) : undefined,
        icon: String(data.icon || '/apple-icon.png'),
        url: String(data.url || '#'),
        platforms: Array.isArray(data.platforms) ? data.platforms.map(String) : [],
        category: String(data.category || 'Umum'),
        categoryEn: data.categoryEn ? String(data.categoryEn) : undefined,
        status: String(data.status || 'Live'),
        featured: Boolean(data.featured),
        order: typeof data.order === 'number' ? data.order : 99,
      });
    } catch (err) {
      console.error(`Error reading app json ${fileName}:`, err);
    }
  }

  // Sort by order ascending, then featured first
  return apps.sort((a, b) => {
    if (a.order !== b.order) {
      return a.order - b.order;
    }
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return a.name.localeCompare(b.name);
  });
}

export async function getFeaturedApps(): Promise<AppItem[]> {
  const all = await getApps();
  return all.filter((app) => app.featured);
}
