import { getCollection, getEntry } from 'astro:content';
import type { Lang } from '../data/site';

export function splitId(id: string) {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, slug: rest.join('/') };
}

export async function getProjects(lang: Lang) {
  const all = await getCollection('projects', (p) => splitId(p.id).lang === lang && !p.data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

export async function getAbout(lang: Lang) {
  return (await getEntry('about', lang)) ?? (await getEntry('about', 'en'));
}
