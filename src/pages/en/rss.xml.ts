import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE, UI } from '../../i18n/ui';
import { getEntryUrl, getPublishedWriting } from '../../lib/writing';

export async function GET(context: APIContext) {
  const entries = await getPublishedWriting('en');
  return rss({
    title: UI.en.siteTitle,
    description: UI.en.siteDescription,
    site: context.site ?? SITE.url,
    items: entries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.pubDate,
      link: getEntryUrl(entry),
    })),
    customData: '<language>en-us</language>',
  });
}
