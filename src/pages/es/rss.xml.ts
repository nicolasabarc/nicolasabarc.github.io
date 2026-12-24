import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE, UI } from '../../i18n/ui';
import { getEntryUrl, getPublishedWriting } from '../../lib/writing';

export async function GET(context: APIContext) {
  const entries = await getPublishedWriting('es');
  return rss({
    title: UI.es.siteTitle,
    description: UI.es.siteDescription,
    site: context.site ?? SITE.url,
    items: entries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.pubDate,
      link: getEntryUrl(entry),
    })),
    customData: '<language>es-cl</language>',
  });
}
