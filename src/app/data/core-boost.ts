// Core Boost: az ingyenes „Core alapok” rutin és a program felépítése.
// A szövegek itt szerkeszthetők; a videókhoz a `video` mezőbe írd a YouTube-linket.

export type CoreLevel = 1 | 2 | 3;

export type CoreMove = {
  name: string;
  /** Melyik alapelvhez tartozik */
  pillar: string;
  /** Mire figyelj */
  cue: string;
  /** A három szint: [1. szint, 2. szint, 3. szint] */
  levels: [string, string, string];
  video?: string;
};

export const CORE_PILLARS = [
  {
    key: 'tartas',
    title: 'Törzstartás',
    desc: 'A has tartja a gerincet, hogy a derék ne homorítson be terhelés alatt. Ide tartozik a plank és a dead bug.',
  },
  {
    key: 'csavarodas',
    title: 'Csavarodás elleni tartás',
    desc: 'A törzs akkor is egyenes marad, amikor a kar vagy a láb mozog. Ilyen a bird dog és a plank vállérintéssel.',
  },
  {
    key: 'oldal',
    title: 'Oldalsó tartás',
    desc: 'A törzs oldalsó izmai nem engedik, hogy oldalra dőlj vagy a csípőd lebillenjen. Ilyen a side plank és az egykezes cipelés.',
  },
  {
    key: 'csipo',
    title: 'Csípő és farizom',
    desc: 'Az erős farizom leveszi a terhet a derékról. Ide tartozik a csípőemelés és a clamshell.',
  },
] as const;

export const CORE_PRINCIPLES = [
  {
    title: 'Előbb a légzés és a feszítés',
    desc: 'Minden gyakorlat előtt lassú kilégzés, a bordák lefelé, a has körben megfeszül. Ettől lesz a mozdulat a törzsé, nem a deréké.',
  },
  {
    title: 'Előbb tartás, utána mozgás',
    desc: 'Először megtanulod megtartani a helyzetet, aztán jön a kar és a láb mozgatása, végül a terhelés.',
  },
  {
    title: 'Minőség a mennyiség előtt',
    desc: 'Addig tart a sorozat, amíg a mozdulat szép. Ha a derék beesik vagy a csípő elfordul, ott a vége.',
  },
  {
    title: 'Keveset, de rendszeresen',
    desc: 'Heti három alkalom, alkalmanként 10–20 perc többet ér, mint egy hosszú edzés kéthetente.',
  },
  {
    title: 'Mind a négy irány, minden edzésen',
    desc: 'Nem csak hasprés: minden alkalommal szerepel a törzstartás, a csavarodás elleni és az oldalsó tartás, és a csípő.',
  },
  {
    title: 'Lépésről lépésre nehezebb',
    desc: 'Hosszabb erőkar, kevesebb alátámasztás, több idő, lassabb tempó, végül súly. Egyszerre csak egyet változtatunk.',
  },
];

export const CORE_BASICS_MOBILITY = [
  'Macska–teve: 8 lassú ismétlés',
  'Csípőnyitó 90/90 ülésben: 5 átfordulás oldalanként',
  'Hasi légzés háton fekve, talpak a talajon: 5 lassú légvétel',
];

export const CORE_BASICS: CoreMove[] = [
  {
    name: 'Dead bug',
    pillar: 'Törzstartás',
    cue: 'A derék végig a talajon marad. Kilégzésre nyújtasz.',
    levels: [
      'Csak a láb nyújt, a kéz a plafon felé: 6 / oldal',
      'Ellentétes kar és láb nyújt: 8 / oldal',
      'Nyújtott lábbal, 3 mp-es leengedéssel: 10 / oldal',
    ],
  },
  {
    name: 'Bird dog',
    pillar: 'Csavarodás elleni tartás',
    cue: 'A csípő nem billen ki, mintha egy pohár víz állna a derekadon.',
    levels: [
      'Csak a láb nyújt hátra: 6 / oldal',
      'Ellentétes kar és láb, kint 2 mp megtartás: 8 / oldal',
      'Könyök és térd összezár a törzs alatt, majd kinyújt: 10 / oldal',
    ],
  },
  {
    name: 'Side plank',
    pillar: 'Oldalsó tartás',
    cue: 'A könyök a váll alatt, a csípő elöl és fent, a test egy vonal.',
    levels: [
      'Térdelő side plank: 15–20 mp / oldal',
      'Nyújtott lábbal: 25–30 mp / oldal',
      'Csípőemeléssel: 10 / oldal, vagy felső láb emelve 30 mp',
    ],
  },
  {
    name: 'Csípőemelés',
    pillar: 'Csípő és farizom',
    cue: 'A farizom emel, nem a derék. Fent a bordák nem nyílnak ki.',
    levels: [
      'Két lábbal, fent 2 mp megtartás: 12',
      'Fent megtartva lépegetés: 30 mp',
      'Egylábas csípőemelés: 10 / láb',
    ],
  },
  {
    name: 'Plank',
    pillar: 'Törzstartás',
    cue: 'Farizom és has feszes, a csípő nem lóg be és nem áll fel.',
    levels: [
      'Térdelve vagy padra támaszkodva: 20 mp',
      'Alkartámaszban: 30–40 mp',
      'Vállérintéssel tenyértámaszban: 8 / oldal',
    ],
  },
];

export const CORE_LEVEL_HELP: Record<CoreLevel, { title: string; desc: string; rounds: string }> = {
  1: {
    title: '1. szint',
    desc: 'Ha most kezded, régen mozogtál, vagy érzékeny a derekad.',
    rounds: '2 kör, a gyakorlatok között 20–30 mp pihenő. Kb. 10 perc.',
  },
  2: {
    title: '2. szint',
    desc: 'Ha az 1. szint minden gyakorlata szépen megy, remegés és derékfeszülés nélkül.',
    rounds: '3 kör, a gyakorlatok között 20 mp pihenő. Kb. 13 perc.',
  },
  3: {
    title: '3. szint',
    desc: 'Ha a 2. szintet két hétig stabilan csinálod, és kihívást keresel.',
    rounds: '3 kör, a gyakorlatok között 15 mp pihenő. Kb. 15 perc.',
  },
};

/** A fizetős program blokkjai (8 hét, heti 3 edzés, 15–20 perc). */
export const CORE_PROGRAM_BLOCKS = [
  {
    weeks: '1–2. hét',
    title: 'Alapok',
    desc: 'Légzés, feszítés és a négy alaptartás. Megtanulod érezni, mikor dolgozik a törzs, és mikor a derék.',
  },
  {
    weeks: '3–4. hét',
    title: 'Stabilitás mozgás közben',
    desc: 'A tartásokhoz kar- és lábmozgás jön. A törzs mozdulatlan marad, miközben a végtagok dolgoznak.',
  },
  {
    weeks: '5–6. hét',
    title: 'Terhelés',
    desc: 'Hosszabb erőkar, egy oldalon végzett gyakorlatok, lassabb tempó. Aki szeretné, kézisúlyzóval nehezít.',
  },
  {
    weeks: '7–8. hét',
    title: 'Erő és kontroll',
    desc: 'Összetett, dinamikus gyakorlatok, a végén felmérő: összeveted az első hét eredményeivel.',
  },
];

export const CORE_KOSTOLO_MESSAGE =
  'Szia Zoli! Szeretném kipróbálni a Core Boost 2 hetes ingyenes kóstolóját az appban.';
export const CORE_PROGRAM_MESSAGE =
  'Szia Zoli! Érdekel a teljes, 8 hetes Core Boost program. Kérlek, írj, amikor elindul.';
export const CORE_GROUP_MESSAGE =
  'Szia Zoli! Érdekel a core fókuszú csoportos edzés. Kérlek, írj, amikor elindul, és hogy milyen időpontban lenne.';
