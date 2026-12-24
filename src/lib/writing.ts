import { getCollection, type CollectionEntry } from 'astro:content';
import { ROUTES, type Lang } from '../i18n/ui';

export type WritingEntry = CollectionEntry<'writing'>;

export function getEntrySlug(entry: WritingEntry): string {
  return entry.id.replace(/^(es|en)\//, '');
}

export function getEntryUrl(entry: WritingEntry): string {
  const base = ROUTES[entry.data.lang].writing;
  return `${base}${getEntrySlug(entry)}/`;
}

export async function getPublishedWriting(lang: Lang, kind?: 'essay' | 'guide'): Promise<WritingEntry[]> {
  const entries = await getCollection('writing', ({ data }) => {
    if (data.draft) return false;
    if (data.lang !== lang) return false;
    if (kind && data.kind !== kind) return false;
    return true;
  });

  return entries.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getTranslationUrl(entry: WritingEntry): Promise<string> {
  const targetLang: Lang = entry.data.lang === 'es' ? 'en' : 'es';
  const matches = await getCollection(
    'writing',
    ({ data }) => !data.draft && data.lang === targetLang && data.translationKey === entry.data.translationKey,
  );
  if (matches.length > 0) {
    return getEntryUrl(matches[0]);
  }
  return ROUTES[targetLang].writing;
}
