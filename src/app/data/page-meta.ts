// Az oldalak címe és leírása (keresők, megosztás). A szövegek a page-meta.json fájlban vannak,
// mert a build végén a scripts/static-meta.mjs is ebből készíti el az aloldalak saját HTML-fejlécét.
import meta from './page-meta.json';
import hidden from './rejtett-oldalak.json';

export type PageMeta = { title: string; description: string };

/**
 * Kész, de még nem nyilvános oldalak: rejtett-oldalak.json. Ami a listában van, az nem látszik a menüben,
 * a láblécben, a főoldalon és a keresőknek szánt listában, a címe pedig „nem található” oldalt ad.
 * Bekapcsolás: töröld a sorát a listából.
 */
export const isLive = (path: string) => !hidden.includes(path);

export const PAGE_META: Record<string, PageMeta> = Object.fromEntries(Object.entries(meta).filter(([path]) => isLive(path)));
