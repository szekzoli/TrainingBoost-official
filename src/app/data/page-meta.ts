// Az oldalak címe és leírása (keresők, megosztás). A szövegek a page-meta.json fájlban vannak,
// mert a build végén a scripts/static-meta.mjs is ebből készíti el az aloldalak saját HTML-fejlécét.
import meta from './page-meta.json';

export type PageMeta = { title: string; description: string };

export const PAGE_META: Record<string, PageMeta> = meta;
