import { getCollection, type CollectionEntry } from 'astro:content';

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export async function getPublications(): Promise<CollectionEntry<'publications'>[]> {
  const items = await getCollection('publications');
  return items.sort((a, b) => b.data.year - a.data.year || (b.data.month ?? 0) - (a.data.month ?? 0) || a.data.order - b.data.order);
}

export async function getResearch(): Promise<CollectionEntry<'research'>[]> {
  return (await getCollection('research')).sort(byOrder);
}

export async function getEngineering(): Promise<CollectionEntry<'engineering'>[]> {
  return (await getCollection('engineering')).sort(byOrder);
}

/** Experiment files present on disk (checked without querying an empty collection, which logs warnings). */
const experimentFiles = Object.keys(import.meta.glob('/src/content/experiments/**/*.md'));

export async function getExperiments(): Promise<CollectionEntry<'experiments'>[]> {
  if (experimentFiles.length === 0) return [];
  return (await getCollection('experiments')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Lab appears in navigation only once real experiment records exist. */
export async function hasLabContent(): Promise<boolean> {
  return experimentFiles.length > 0;
}
