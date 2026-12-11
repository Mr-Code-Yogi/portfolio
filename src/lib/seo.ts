import { profile, profileLinks } from '@/data/profile';

export const SITE = profile.site;

export function absolute(path: string): string {
  return new URL(path, SITE).toString();
}

export function personSchema() {
  return {
    '@type': 'Person',
    '@id': `${SITE}/#person`,
    name: profile.name,
    alternateName: profile.brand,
    url: `${SITE}/`,
    image: absolute(profile.photo.jpg),
    jobTitle: profile.designation.title,
    email: `mailto:${profile.email}`,
    affiliation: {
      '@type': 'Organization',
      name: `${profile.designation.unit}, ${profile.designation.institution}`,
    },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Dev Sanskriti Vishwavidyalaya' },
      { '@type': 'CollegeOrUniversity', name: 'Patliputra University' },
    ],
    knowsAbout: ['Natural Language Processing', 'Knowledge Graphs', 'Large Language Models', 'Computer Vision', 'Mobile Development'],
    sameAs: profileLinks.filter((l) => !l.url.includes('aclanthology')).map((l) => l.url),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
