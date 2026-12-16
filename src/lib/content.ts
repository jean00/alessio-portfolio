import { createReader, type Entry } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';

export type Settings = Entry<typeof keystaticConfig.singletons.siteSettings>;
export type Landing = Entry<typeof keystaticConfig.singletons.landingPage>;
export type Pillar = Entry<typeof keystaticConfig.collections.pillars>;
export type Showcase = Entry<typeof keystaticConfig.collections.showcase>;

/** Keystatic stores image paths relative to the site root, without the deployment base. */
export function imageUrl(path: string) {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + path;
}

/** Give entries with equal positions a stable order across filesystems. */
function ordered<T extends { order: number }>(items: { slug: string; entry: T }[]) {
  return items
    .sort((a, b) => a.entry.order - b.entry.order || a.slug.localeCompare(b.slug))
    .map(({ entry }) => entry);
}

/** Read once per render so local edits are visible on the next request. */
export async function readContent() {
  const reader = createReader(process.cwd(), keystaticConfig);
  const [settings, landing, pillars, showcase] = await Promise.all([
    reader.singletons.siteSettings.readOrThrow(),
    reader.singletons.landingPage.readOrThrow(),
    reader.collections.pillars.all(),
    reader.collections.showcase.all(),
  ]);
  return { settings, landing, pillars: ordered(pillars), showcase: ordered(showcase) };
}
