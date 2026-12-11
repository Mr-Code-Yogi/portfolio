const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function monthYear(year: number, month?: number, long = false): string {
  if (!month) return String(year);
  return `${(long ? MONTHS_LONG : MONTHS)[month - 1]} ${year}`;
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m) return iso;
  return d ? `${d} ${MONTHS[m - 1]} ${y}` : `${MONTHS[m - 1]} ${y}`;
}

export const publicationStatusLabel: Record<string, string> = {
  published: 'Published',
  accepted: 'Accepted',
  presented: 'Presented',
  submitted: 'Submitted',
  preprint: 'Preprint',
  'in-preparation': 'In preparation',
};

export const publicationTypeLabel: Record<string, string> = {
  'conference-paper': 'Conference paper',
  'workshop-paper': 'Workshop paper',
  'book-chapter': 'Book chapter',
  'journal-article': 'Journal article',
  'conference-presentation': 'Conference presentation',
};

export const engineeringCategoryLabel: Record<string, string> = {
  'ai-system': 'AI system',
  'research-infrastructure': 'Research infrastructure',
  'mobile-application': 'Mobile application',
  'full-stack-platform': 'Full-stack platform',
};

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Name of the site owner as it appears in author lists, for highlighting. */
export const SELF = 'Gaurav Kumar';
