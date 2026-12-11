import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Content model.
 *
 * Every factual field below must come from a verifiable source (the CV PDF,
 * a publisher record, or the owner's own statement). Optional fields are left
 * out rather than filled with placeholders; templates render only what exists.
 */

/** A diagram rendered as accessible HTML: rows of labelled nodes, read top to bottom. */
const figure = z.object({
  title: z.string(),
  caption: z.string(),
  /** conceptual = explanatory drawing; data = plotted from reported results. */
  kind: z.enum(['conceptual', 'data']),
  layers: z
    .array(
      z.object({
        label: z.string().optional(),
        nodes: z.array(z.object({ label: z.string(), detail: z.string().optional() })).min(1),
      }),
    )
    .optional(),
  bars: z
    .array(z.object({ label: z.string(), value: z.number(), note: z.string().optional() }))
    .optional(),
  unit: z.string().optional(),
  max: z.number().optional(),
  source: z.string().optional(),
});

const link = z.object({ label: z.string(), url: z.string().url() });

export const publicationStatus = z.enum([
  'published',
  'accepted',
  'presented',
  'submitted',
  'preprint',
  'in-preparation',
]);

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    /** Ordered author list exactly as published. Use "et al." only when the full list is unverified. */
    authors: z.array(z.string()).min(1),
    authorListComplete: z.boolean().default(true),
    year: z.number().int(),
    month: z.number().int().min(1).max(12).optional(),
    type: z.enum(['conference-paper', 'workshop-paper', 'book-chapter', 'journal-article', 'conference-presentation']),
    status: publicationStatus,
    statusNote: z.string().optional(),
    venue: z.string(),
    venueShort: z.string(),
    publisher: z.string().optional(),
    series: z.string().optional(),
    address: z.string().optional(),
    pages: z.string().optional(),
    doi: z.string().optional(),
    url: z.string().url().optional(),
    pdf: z.string().url().optional(),
    code: z.string().url().optional(),
    dataset: z.string().url().optional(),
    slides: z.string().url().optional(),
    poster: z.string().url().optional(),
    bibtex: z.string().optional(),
    /** Plain-language summary written for this site (not the official abstract). */
    summary: z.string(),
    areas: z.array(z.string()).min(1),
    highlight: z.string().optional(),
    research: reference('research').optional(),
    engineering: z.array(reference('engineering')).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(),
    domain: z.string(),
    theme: z.string(),
    year: z.number().int(),
    status: z.enum(['published', 'presented', 'ongoing', 'proposed', 'completed']),
    statusLabel: z.string(),
    affiliation: z.string().optional(),
    collaborators: z.string().optional(),
    problem: z.string(),
    contribution: z.string(),
    outcome: z.string().optional(),
    publications: z.array(reference('publications')).default([]),
    engineering: z.array(reference('engineering')).default([]),
    figures: z.array(figure).default([]),
    keywords: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

const engineering = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/engineering' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    category: z.enum(['ai-system', 'research-infrastructure', 'mobile-application', 'full-stack-platform']),
    role: z.string(),
    status: z.enum(['production', 'research-prototype', 'research-tool', 'completed']),
    statusLabel: z.string(),
    period: z.string().optional(),
    organisation: z.string().optional(),
    platforms: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    capabilities: z.array(z.string()).default([]),
    icon: z.string().optional(),
    iconAlt: z.string().optional(),
    links: z.array(link).default([]),
    research: z.array(reference('research')).default([]),
    figures: z.array(figure).default([]),
    team: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

/** Lab records. Only real, reproducible experiments belong here. */
const experiments = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experiments' }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    question: z.string(),
    hypothesis: z.string().optional(),
    date: z.coerce.date(),
    status: z.enum(['completed', 'running', 'abandoned']),
    dataset: z.string().optional(),
    metrics: z.array(z.string()).default([]),
    code: z.string().url().optional(),
    figures: z.array(figure).default([]),
    research: reference('research').optional(),
  }),
});

export const collections = { publications, research, engineering, experiments };
