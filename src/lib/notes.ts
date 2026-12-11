import { blogFeedUrl } from '@/data/profile';
import { notesSnapshot, type Note } from '@/data/notes-snapshot';

let cache: Note[] | null = null;

function decode(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/<[^>]+>/g, '')
    .trim();
}

function tag(item: string, name: string): string {
  const match = item.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return match ? decode(match[1]) : '';
}

/**
 * Blog articles, newest first. Fetches the live RSS feed at build time and falls back to the committed
 * snapshot if the network is unavailable, so builds never fail because of the blog.
 * Topic labels from the snapshot are kept for known URLs.
 */
export async function getNotes(): Promise<{ notes: Note[]; live: boolean }> {
  if (cache) return { notes: cache, live: true };
  if (process.env.NOTES_OFFLINE === '1') return { notes: notesSnapshot, live: false };
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(blogFeedUrl, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
    const topics = new Map(notesSnapshot.map((n) => [n.url, n.topic]));
    const notes: Note[] = items
      .map((item) => {
        const url = tag(item, 'link');
        const date = new Date(tag(item, 'pubDate'));
        const summary = tag(item, 'description');
        return {
          title: tag(item, 'title'),
          url,
          date: Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10),
          summary: summary.length > 220 ? `${summary.slice(0, 217).trimEnd()}…` : summary,
          topic: topics.get(url) ?? tag(item, 'category') ?? '',
        };
      })
      .filter((n) => n.title && n.url.startsWith('https://'))
      .sort((a, b) => b.date.localeCompare(a.date));
    if (notes.length === 0) throw new Error('empty feed');
    cache = notes;
    return { notes, live: true };
  } catch {
    return { notes: notesSnapshot, live: false };
  }
}
