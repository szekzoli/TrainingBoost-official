// Heti Boost: minden vasárnap egy rövid edzés, 3 egyszerű gyakorlattal.
//
// ÚJ HETI BOOST FELVÉTELE: másold le az utolsó blokkot a lista végére, írd át a számot, a dátumot
// (vasárnap, ÉÉÉÉ-HH-NN) és a tartalmat. Az oldal mindig azt mutatja aktuálisnak, amelyiknek a dátuma
// a legutóbbi, de nem későbbi a mai napnál; a jövőbeli dátumúak nem látszanak, amíg el nem jön a napjuk.
// VIDEÓ: ha van hozzá videó, írd a blokkba: youtubeId: 'a YouTube-link vége', és/vagy instagramUrl: 'a poszt linkje'.
// ISMÉTLÉS: ha egy korábbit hozol vissza, vedd fel új számmal, és a `repeatOf` mezőbe írd a régi számát.

export type HetiBoostRow = {
  /** A gyakorlat neve a táblázatban */
  name: string;
  normal: string;
  easy: string;
};

export type HetiBoost = {
  n: number;
  /** A megjelenés napja (vasárnap), ÉÉÉÉ-HH-NN */
  date: string;
  name: string;
  /** pl. „AMRAP 12 perc”, „időre (cap 12 perc)” */
  format: string;
  /** Egy-két mondat a feladatról, ha a formátum magyarázatra szorul */
  intro?: string;
  /** A feladat sorai, ahogy ki kell írni */
  work: string[];
  /** Mit kell eredményként beküldeni */
  result: string;
  rows: HetiBoostRow[];
  repeatOf?: number;
  /** A bemutató videó YouTube-azonosítója (a link vége: youtube.com/watch?v=EZ A RÉSZ). Az oldalon lejátszható. */
  youtubeId?: string;
  /** Az Instagram-poszt vagy reel linkje, ha oda került fel a videó. Gombként jelenik meg. */
  instagramUrl?: string;
};

export const HETI_BOOST_INSTAGRAM = 'https://www.instagram.com/szekelyzoli_trainer/';
export const HETI_BOOST_HANDLE = '@szekelyzoli_trainer';

export const HETI_BOOSTS: HetiBoost[] = [
  {
    n: 1,
    date: '2026-11-29',
    name: 'Az alap',
    format: 'AMRAP 12 perc',
    work: ['10 wall ball', '10 cal evezés (Concept2)', '10 deadlift + állig húzás'],
    result: 'Teljes körök + a maradék ismétlés (pl. 4 kör + 12).',
    rows: [
      { name: 'Wall ball', normal: '6–9 kg', easy: '3–4 kg, guggolás csak boxig' },
      { name: 'Evezés', normal: '10 cal', easy: '8 cal' },
      { name: 'Deadlift + állig húzás', normal: 'Kettlebell 16–24 kg', easy: 'Kettlebell 8–12 kg' },
    ],
  },
  {
    n: 2,
    date: '2026-12-06',
    name: '21-15-9',
    format: 'időre (cap 12 perc)',
    intro: '21, aztán 15, aztán 9 ismétlés mindhárom gyakorlatból.',
    work: ['Thruster', 'Fekvőtámasz', 'Kettlebell swing'],
    result: 'Az időd. Ha lejár a 12 perc: „CAP” és hány ismétlés maradt.',
    rows: [
      { name: 'Thruster', normal: '2 kézisúlyzó, egyenként 7,5–12,5 kg', easy: '2 × 4–5 kg, vagy 15-12-9 ismétlés' },
      { name: 'Fekvőtámasz', normal: 'teljes', easy: 'boxra támaszkodva' },
      { name: 'Kettlebell swing', normal: '12–20 kg', easy: '8 kg, vagy kettlebell deadlift' },
    ],
  },
  {
    n: 3,
    date: '2026-12-13',
    name: 'Forgó EMOM',
    format: 'EMOM 15 perc',
    intro: 'Minden perc elején kezdesz, a perc maradéka pihenő. Percenként váltás, összesen 5 kör.',
    work: ['1. perc: 12 cal evezés', '2. perc: 10 burpee', '3. perc: 15 kettlebell swing'],
    result: 'Hány percet teljesítettél végig a 15-ből.',
    rows: [
      { name: 'Evezés', normal: '12 cal', easy: '9 cal' },
      { name: 'Burpee', normal: 'teljes, ugrással', easy: 'lépve hátra-előre, ugrás nélkül, 6–8 db' },
      { name: 'Kettlebell swing', normal: '12–20 kg', easy: '8 kg, 12 db' },
    ],
  },
  {
    n: 4,
    date: '2026-12-20',
    name: 'Párban 240',
    format: 'páros, időre (cap 15 perc)',
    intro: 'A pár együtt teljesíti, szabadon osztjátok el. Egyszerre egy ember dolgozik.',
    work: ['100 wall ball', '80 cal evezés', '60 dobozra lépés'],
    result: 'A pár közös ideje.',
    rows: [
      { name: 'Ismétlések', normal: '100 / 80 / 60', easy: '70 / 50 / 40' },
      { name: 'Wall ball', normal: '6–9 kg', easy: '3–4 kg' },
      { name: 'Dobozra lépés', normal: '2 kézisúlyzóval (egyenként 6–10 kg)', easy: 'súly nélkül, alacsonyabb box' },
    ],
  },
  {
    n: 5,
    date: '2026-12-27',
    name: '45/15',
    format: '3 forduló, 9 perc',
    intro: '45 mp munka, 15 mp átállás. A három gyakorlat egy forduló, összesen 3 forduló.',
    work: ['Ball slam', 'Battle rope', 'Goblet guggolás'],
    result: 'A ball slamek és a guggolások összes ismétlése.',
    rows: [
      { name: 'Ball slam', normal: '6–9 kg', easy: '4 kg, vagy térdelő ball slam' },
      { name: 'Battle rope', normal: 'váltott, végig guggolásban', easy: 'váltott, állva, kisebb hullám' },
      { name: 'Goblet guggolás', normal: 'Kettlebell 12–20 kg', easy: 'Kettlebell 8 kg, vagy boxra ülés' },
    ],
  },
  {
    n: 6,
    date: '2027-01-03',
    name: 'Szánkó',
    format: '4 kör időre (cap 14 perc)',
    work: ['2 hossz Matrix futópad tolás', '12 dobozra lépés (6 / láb)', '9 fekvőtámasz'],
    result: 'Az időd.',
    rows: [
      { name: 'Matrix tolás', normal: 'közepes / nehéz fokozat', easy: 'könnyű fokozat' },
      { name: 'Dobozra lépés', normal: '2 kézisúlyzóval', easy: 'súly nélkül' },
      { name: 'Fekvőtámasz', normal: 'teljes', easy: 'boxra támaszkodva' },
    ],
  },
  {
    n: 7,
    date: '2027-01-10',
    name: 'Létra',
    format: 'AMRAP 12 perc',
    intro: '2-4-6-8-10-12… ismétlés mindhárom gyakorlatból, minden körben kettővel több.',
    work: ['Kettlebell deadlift', 'Fekvőtámasz', 'Box jump'],
    result: 'Az utolsó teljes kör ismétlésszáma + a maradék (pl. 12-es kör + 7).',
    rows: [
      { name: 'Kettlebell deadlift', normal: '16–24 kg', easy: '12 kg' },
      { name: 'Fekvőtámasz', normal: 'teljes', easy: 'boxra támaszkodva' },
      { name: 'Box jump', normal: 'ugrás fel, lelépés', easy: 'dobozra lépés váltott lábbal' },
    ],
  },
  {
    n: 8,
    date: '2027-01-17',
    name: 'Evezős ötös',
    format: '5 kör időre (cap 15 perc)',
    work: ['250 m evezés', '10 kettlebell swing', '10 TRX evezés'],
    result: 'Az időd.',
    rows: [
      { name: 'Evezés', normal: '250 m', easy: '200 m' },
      { name: 'Kettlebell swing', normal: '12–20 kg', easy: '8 kg' },
      { name: 'TRX evezés', normal: 'lábak előrébb, majdnem vízszintes test', easy: 'lábak hátrébb, függőlegesebb test' },
    ],
  },
  {
    n: 9,
    date: '2027-01-24',
    name: 'Kerék',
    format: 'AMRAP 10 perc',
    work: ['5 gumikerék forgatás', '10 ball slam', '15 guggolás saját testsúllyal'],
    result: 'Teljes körök + a maradék ismétlés.',
    rows: [
      { name: 'Gumikerék', normal: '5 forgatás', easy: 'helyette 10 kettlebell deadlift (16 kg)' },
      { name: 'Ball slam', normal: '6–9 kg', easy: '4 kg' },
      { name: 'Guggolás', normal: 'teljes mélység, vagy 15 guggolásból felugrás', easy: 'boxra ülés' },
    ],
  },
  {
    n: 10,
    date: '2027-01-31',
    name: '30-20-10',
    format: 'időre (cap 12 perc)',
    intro: 'Előbb a 30-asok: 30 cal evezés, 30 wall ball, 30 kitörés. Aztán a 20-asok, végül a 10-esek.',
    work: ['30-20-10 cal evezés', '30-20-10 wall ball', '30-20-10 kitörés séta (összes lépés)'],
    result: 'Az időd.',
    rows: [
      { name: 'Evezés', normal: '30-20-10 cal', easy: '20-15-10 cal' },
      { name: 'Wall ball', normal: '6–9 kg', easy: '3–4 kg, 20-15-10' },
      { name: 'Kitörés séta', normal: '2 kézisúlyzóval', easy: 'súly nélkül' },
    ],
  },
];

/** A helyi mai nap ÉÉÉÉ-HH-NN alakban. */
export function todayIso(now = new Date()): string {
  const p = (x: number) => String(x).padStart(2, '0');
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

/**
 * Az aktuális Heti Boost és az archívum. Ha még egyik sem jelent meg, az első látszik „hamarosan”
 * jelöléssel, hogy az oldal ne legyen üres.
 */
export function splitHetiBoosts(today = todayIso()): {
  current: HetiBoost;
  upcoming: boolean;
  archive: HetiBoost[];
} {
  const sorted = [...HETI_BOOSTS].sort((a, b) => a.date.localeCompare(b.date));
  const published = sorted.filter((b) => b.date <= today);
  if (published.length === 0) return { current: sorted[0], upcoming: true, archive: [] };
  return {
    current: published[published.length - 1],
    upcoming: false,
    archive: published.slice(0, -1).reverse(),
  };
}

export function fmtHuDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
  return `${y}. ${months[m - 1]} ${d}.`;
}
