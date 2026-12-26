import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './copy';

/** English posts live in the "blog" collection, Spanish posts in "blogEs" (content/blog/es/). */
export type Post = CollectionEntry<'blog'> | CollectionEntry<'blogEs'>;

export const blogIndexPath = (lang: Lang) => (lang === 'es' ? '/es/blog/' : '/blog/');
export const postPath = (lang: Lang, slug: string) => `${blogIndexPath(lang)}${slug}/`;

const newestFirst = (a: Post, z: Post) => z.data.date.getTime() - a.data.date.getTime();

export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts: Post[] = lang === 'es' ? await getCollection('blogEs') : await getCollection('blog');
  return posts.sort(newestFirst);
}

/**
 * The same post in the other language. A Spanish post names its English original in
 * translationOf; an English post is found by the Spanish post that points at it.
 */
export async function counterpartOf(post: Post): Promise<Post | undefined> {
  if (post.data.lang === 'es') return (await getCollection('blog')).find((p) => p.id === post.data.translationOf);
  return (await getCollection('blogEs')).find((p) => p.data.translationOf === post.id);
}

/**
 * Six posts written for corporate readers, not for owners. They keep their addresses until the
 * search numbers say whether to redirect or remove them, but no page recommends them meanwhile.
 */
const NOT_RECOMMENDED = new Set([
  'agentic-workflow-governance-autonomous-enterprise-execution',
  'assortment-architecture-pruning-sku-supermarket-margins',
  'autonomous-agent-governance-verification-gates-b2b',
  'operational-capacity-architecture-decoupling-headcount-b2b-scale',
  'own-ai-sales-desk',
  'quality-architecture-eliminating-cost-poor-quality-b2b',
]);

/** Up to three posts to read next: the same topic first, then the newest. `posts` comes newest first. */
export function readNext(posts: Post[], cluster: string, except?: string): Post[] {
  return posts
    .filter((p) => p.id !== except && !NOT_RECOMMENDED.has(p.data.translationOf ?? p.id))
    .sort((a, z) => Number(z.data.cluster === cluster) - Number(a.data.cluster === cluster) || newestFirst(a, z))
    .slice(0, 3);
}

/**
 * Topic labels. Posts in both languages carry the same `cluster` key, so topics group across
 * languages. The keys are the old service names and stay in the files (both the gate and the
 * free worksheet at the end of each post read them); visitors only ever see these labels.
 */
const clusterLabels: Record<Lang, Record<string, string>> = {
  en: {
    'Corporate Strategy': 'Pricing and sales',
    'Startup Operations': 'Daily work',
    'AI and Automation': 'AI at work',
  },
  es: {
    'Corporate Strategy': 'Precios y ventas',
    'Startup Operations': 'Trabajo diario',
    'AI and Automation': 'IA en el trabajo',
  },
};
export const clusterLabel = (lang: Lang, cluster: string) => clusterLabels[lang][cluster] ?? cluster;

/** ISO date (YYYY-MM-DD) of a post date. */
export const isoDay = (date: Date) => date.toISOString().slice(0, 10);
