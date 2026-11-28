// „Mai meglepetés”: szabály alapú edzésösszeállító a weboldalra.
// A gép nem találomra válogat: minden fókuszhoz megvan, melyik mozgásmintából hány gyakorlat kell
// (pl. teljes test = felsőtest toló + húzó, térd- és csípődomináns alsótest, core).
// ÚJ GYAKORLAT: vegyél fel egy sort a POOL listába. A `places` mondja meg, hol végezhető:
//   bw = otthon, eszköz nélkül · db = otthon, kézisúlyzóval · gym = Black Door (teremben).

export type Place = 'bw' | 'db' | 'gym';
export type Focus = 'upper' | 'lower' | 'full' | 'core' | 'endurance';
export type Level = 'beginner' | 'advanced';

type Pattern =
  | 'push' // felsőtest toló
  | 'pull' // felsőtest húzó
  | 'knee' // alsótest, térddomináns
  | 'hip' // alsótest, csípődomináns
  | 'glute' // farizom / csípő oldalsó stabilizálók
  | 'antiext' // core: nem engedi a homorítást
  | 'antirot' // core: nem engedi a csavarodást
  | 'lateral' // core: nem engedi az oldalra dőlést
  | 'cond'; // keringésfokozó

type PoolItem = {
  name: string;
  pattern: Pattern;
  places: Place[];
  /** Kinek való: b = kezdőnek is, a = csak haladónak. Alapból mindkettő. */
  only?: 'b' | 'a';
  /** Ismétlés vagy idő: [kezdő, haladó] */
  reps: [string, string];
  tip?: string;
};

export const PLACE_LABEL: Record<Place, string> = {
  bw: 'Otthon, eszköz nélkül',
  db: 'Otthon, kézisúlyzóval',
  gym: 'Black Door (teremben)',
};

export const FOCUS_LABEL: Record<Focus, string> = {
  upper: 'Felsőtest',
  lower: 'Alsótest',
  full: 'Teljes test',
  core: 'Core',
  endurance: 'Erő-állóképesség',
};

export const LEVEL_LABEL: Record<Level, string> = {
  beginner: 'Kezdő',
  advanced: 'Haladó',
};

const ALL: Place[] = ['bw', 'db', 'gym'];
const DB: Place[] = ['db', 'gym'];
const GYM: Place[] = ['gym'];

const POOL: PoolItem[] = [
  // Felsőtest toló
  { name: 'Fekvőtámasz', pattern: 'push', places: ALL, reps: ['6–8 (térdelve vagy padra támaszkodva)', '10–15'] },
  { name: 'Hindu fekvőtámasz', pattern: 'push', places: ALL, only: 'a', reps: ['6', '8–10'] },
  { name: 'Hátsó tolódzkodás széken', pattern: 'push', places: ALL, reps: ['8', '12–15'], tip: 'Stabil székről, a váll ne essen előre.' },
  { name: 'Pike fekvőtámasz (csípő fent)', pattern: 'push', places: ALL, reps: ['5–6', '8–10'] },
  { name: 'Plank-fekvőtámasz (alkarról tenyérre)', pattern: 'push', places: ALL, reps: ['6', '10–12'] },
  { name: 'Vállból nyomás kézisúlyzóval', pattern: 'push', places: DB, reps: ['8–10', '10–12'] },
  { name: 'Fekvenyomás kézisúlyzóval (padon vagy talajon)', pattern: 'push', places: DB, reps: ['8–10', '10–12'] },
  { name: 'Váll oldalemelés kézisúlyzóval', pattern: 'push', places: DB, reps: ['10–12', '12–15'] },
  { name: 'Vállból nyomás térdelőállásban', pattern: 'push', places: DB, reps: ['8 / oldal', '10 / oldal'] },
  { name: 'Landmine press', pattern: 'push', places: GYM, reps: ['8 / oldal', '10 / oldal'] },
  { name: 'Mellnyomó gép', pattern: 'push', places: GYM, only: 'b', reps: ['10–12', '10–12'] },
  { name: 'Tricepsz letolás kötéllel', pattern: 'push', places: GYM, reps: ['12', '12–15'] },
  { name: 'Tolódzkodás', pattern: 'push', places: GYM, only: 'a', reps: ['6', '8–12'] },

  // Felsőtest húzó
  { name: 'Hason fekvő Y–T–W emelés', pattern: 'pull', places: ALL, reps: ['6 / betű', '8–10 / betű'], tip: 'Lassan, a lapockák húznak, a nyak laza.' },
  { name: 'Superman lehúzás (hason, karral)', pattern: 'pull', places: ALL, reps: ['10', '12–15'] },
  { name: 'Fordított hóangyal hason', pattern: 'pull', places: ALL, reps: ['8', '10–12'] },
  { name: 'Döntött törzsű evezés kézisúlyzóval', pattern: 'pull', places: DB, reps: ['10', '10–12'] },
  { name: 'Egykezes evezés kézisúlyzóval', pattern: 'pull', places: DB, reps: ['8–10 / oldal', '10–12 / oldal'] },
  { name: 'Hátsó delta kézisúlyzóval', pattern: 'pull', places: DB, reps: ['10–12', '12–15'] },
  { name: 'Kalapács bicepsz kézisúlyzóval', pattern: 'pull', places: DB, reps: ['10', '12'] },
  { name: 'Renegade row (fekvőtámasz evezés)', pattern: 'pull', places: DB, only: 'a', reps: ['5 / oldal', '8 / oldal'] },
  { name: 'TRX evezés', pattern: 'pull', places: GYM, reps: ['8–10', '12–15'] },
  { name: 'Lehúzás gépen széles fogással', pattern: 'pull', places: GYM, reps: ['10–12', '10–12'] },
  { name: 'Evezés ülve kábeles gépen', pattern: 'pull', places: GYM, reps: ['10–12', '10–12'] },
  { name: 'Face pull kötéllel', pattern: 'pull', places: GYM, reps: ['12', '15'] },
  { name: 'Inverz evezés rúdon', pattern: 'pull', places: GYM, only: 'a', reps: ['6', '8–12'] },
  { name: 'Húzódzkodás', pattern: 'pull', places: GYM, only: 'a', reps: ['3–5', '6–10'] },

  // Alsótest, térddomináns
  { name: 'Guggolás saját testsúllyal', pattern: 'knee', places: ALL, only: 'b', reps: ['12–15', '15–20'] },
  { name: 'Kitörés hátra', pattern: 'knee', places: ALL, reps: ['8 / láb', '10–12 / láb'] },
  { name: 'Split squat', pattern: 'knee', places: ALL, reps: ['8 / láb', '10–12 / láb'] },
  { name: 'Wall sit (falnál ülés)', pattern: 'knee', places: ALL, reps: ['30 mp', '45–60 mp'] },
  { name: 'Lengyel box (székre leülés egy lábról)', pattern: 'knee', places: ALL, only: 'a', reps: ['5 / láb', '6–8 / láb'] },
  { name: 'Cossack guggolás', pattern: 'knee', places: ALL, reps: ['6 / oldal', '8–10 / oldal'] },
  { name: 'Goblet guggolás', pattern: 'knee', places: DB, reps: ['10–12', '12–15'] },
  { name: 'Bolgár guggolás', pattern: 'knee', places: DB, only: 'a', reps: ['6 / láb', '8–10 / láb'] },
  { name: 'Dobozra (székre) lépés kézisúlyzóval', pattern: 'knee', places: DB, reps: ['8 / láb', '10 / láb'] },
  { name: 'Kitörés séta kézisúlyzóval', pattern: 'knee', places: DB, reps: ['16 lépés', '20–24 lépés'] },
  { name: 'Lábtoló gép', pattern: 'knee', places: GYM, only: 'b', reps: ['12', '12'] },
  { name: 'Landmine guggolás + nyomás', pattern: 'knee', places: GYM, reps: ['8–10', '10–12'] },

  // Alsótest, csípődomináns
  { name: 'Csípőemelés talajon', pattern: 'hip', places: ALL, only: 'b', reps: ['12–15', '15–20'] },
  { name: 'Egylábas csípőemelés', pattern: 'hip', places: ALL, reps: ['8 / láb', '12 / láb'] },
  { name: 'Egylábas román felhúzás súly nélkül', pattern: 'hip', places: ALL, reps: ['8 / láb', '10–12 / láb'], tip: 'Egyenes hát, a csípő tolódik hátra.' },
  { name: 'Good morning saját testsúllyal', pattern: 'hip', places: ALL, only: 'b', reps: ['12', '15'] },
  { name: 'Hip airplane', pattern: 'hip', places: ALL, only: 'a', reps: ['5 / láb', '6–8 / láb'] },
  { name: 'Román felhúzás (RDL) kézisúlyzóval', pattern: 'hip', places: DB, reps: ['10', '10–12'] },
  { name: 'Egylábas RDL kézisúlyzóval', pattern: 'hip', places: DB, only: 'a', reps: ['6 / láb', '8–10 / láb'] },
  { name: 'Csípőemelés kézisúlyzóval', pattern: 'hip', places: DB, reps: ['12', '12–15'] },
  { name: 'Kettlebell deadlift', pattern: 'hip', places: GYM, reps: ['10', '10–12'] },
  { name: 'Kettlebell swing', pattern: 'hip', places: GYM, reps: ['12', '15–20'] },
  { name: 'Csípőemelés fitballon', pattern: 'hip', places: GYM, reps: ['10', '12–15'] },
  { name: 'Hip thrust gépen', pattern: 'hip', places: GYM, reps: ['10–12', '10–12'] },

  // Farizom / csípő stabilizálók
  { name: 'Side plank clamshell', pattern: 'glute', places: ALL, reps: ['8 / oldal', '12 / oldal'] },
  { name: 'Oldalfekvő lábemelés', pattern: 'glute', places: ALL, only: 'b', reps: ['12 / oldal', '15 / oldal'] },
  { name: 'Side plank lábemelés', pattern: 'glute', places: ALL, only: 'a', reps: ['6 / oldal', '8–10 / oldal'] },
  { name: 'Csípőemelés megtartás + lépegetés', pattern: 'glute', places: ALL, reps: ['30 mp', '45 mp'] },
  { name: 'Side walk minibanddel', pattern: 'glute', places: GYM, reps: ['10 lépés / irány', '15 lépés / irány'] },

  // Core: nem engedi a homorítást
  { name: 'Plank', pattern: 'antiext', places: ALL, reps: ['20–30 mp', '45–60 mp'] },
  { name: 'Dead bug', pattern: 'antiext', places: ALL, reps: ['6 / oldal', '10 / oldal'], tip: 'A derék végig a talajon marad.' },
  { name: 'Hollow body tartás', pattern: 'antiext', places: ALL, only: 'a', reps: ['15 mp', '25–35 mp'] },
  { name: 'Mountain climbers lassan', pattern: 'antiext', places: ALL, reps: ['10 / láb', '15 / láb'] },
  { name: 'Plank előre-hátra ringatás', pattern: 'antiext', places: ALL, reps: ['8', '12–15'] },
  { name: 'Haskerék', pattern: 'antiext', places: GYM, only: 'a', reps: ['5', '8–10'] },
  { name: 'Fitball plank kigördülés', pattern: 'antiext', places: GYM, reps: ['8', '10–12'] },

  // Core: nem engedi a csavarodást
  { name: 'Bird dog', pattern: 'antirot', places: ALL, reps: ['6 / oldal', '10 / oldal'], tip: 'A csípő nem billen, a mozgás lassú.' },
  { name: 'Plank vállérintéssel', pattern: 'antirot', places: ALL, reps: ['6 / oldal', '10–12 / oldal'] },
  { name: 'Tigris tartás vállérintéssel', pattern: 'antirot', places: ALL, only: 'a', reps: ['6 / oldal', '10 / oldal'] },
  { name: 'Plank áthúzás kézisúlyzóval', pattern: 'antirot', places: DB, reps: ['6 / oldal', '8–10 / oldal'] },
  { name: 'Pallof press', pattern: 'antirot', places: GYM, reps: ['8 / oldal', '10–12 / oldal'] },
  { name: 'Landmine rotáció', pattern: 'antirot', places: GYM, only: 'a', reps: ['6 / oldal', '8–10 / oldal'] },

  // Core: nem engedi az oldalra dőlést
  { name: 'Side plank', pattern: 'lateral', places: ALL, reps: ['15–20 mp / oldal (térdelve is jó)', '30–45 mp / oldal'] },
  { name: 'Side plank csípőemelés', pattern: 'lateral', places: ALL, reps: ['6 / oldal', '10–12 / oldal'] },
  { name: 'Koppenhágai side plank', pattern: 'lateral', places: ALL, only: 'a', reps: ['10 mp / oldal', '20–30 mp / oldal'], tip: 'A felső láb széken vagy padon.' },
  { name: 'Suitcase carry (egykezes cipelés)', pattern: 'lateral', places: DB, reps: ['20 m / oldal', '30–40 m / oldal'] },
  { name: 'Farmer carry', pattern: 'lateral', places: GYM, reps: ['30 m', '40–60 m'] },

  // Keringésfokozó
  { name: 'Jumping jacks', pattern: 'cond', places: ALL, reps: ['20', '40'] },
  { name: 'Burpee', pattern: 'cond', places: ALL, reps: ['5 (lépve, ugrás nélkül)', '8–10'] },
  { name: 'Magas térdemelés helyben', pattern: 'cond', places: ALL, reps: ['20 mp', '30 mp'] },
  { name: 'Split squat jump', pattern: 'cond', places: ALL, only: 'a', reps: ['6 / láb', '8–10 / láb'] },
  { name: 'Korcsolyázó szökdelés', pattern: 'cond', places: ALL, reps: ['8 / oldal', '12 / oldal'] },
  { name: 'Thruster kézisúlyzóval', pattern: 'cond', places: DB, reps: ['8', '10–12'] },
  { name: 'Egykezes snatch kézisúlyzóval', pattern: 'cond', places: DB, only: 'a', reps: ['6 / oldal', '8 / oldal'] },
  { name: 'Concept2 evezés', pattern: 'cond', places: GYM, reps: ['8 cal', '12–15 cal'] },
  { name: 'Ball slam', pattern: 'cond', places: GYM, reps: ['8', '12'] },
  { name: 'Battle rope', pattern: 'cond', places: GYM, reps: ['20 mp', '30 mp'] },
  { name: 'Wall ball', pattern: 'cond', places: GYM, reps: ['8', '12–15'] },
  { name: 'Futópad tolás (Matrix)', pattern: 'cond', places: GYM, reps: ['1 hossz', '2 hossz'] },
];

/** Köredzésbe (időre, gyors váltással) nem való: gépek és nehéz saját testsúlyos gyakorlatok. */
const NOT_FOR_CIRCUIT = new Set([
  'Mellnyomó gép',
  'Lábtoló gép',
  'Lehúzás gépen széles fogással',
  'Evezés ülve kábeles gépen',
  'Hip thrust gépen',
  'Tricepsz letolás kötéllel',
  'Face pull kötéllel',
  'Húzódzkodás',
  'Tolódzkodás',
  'Wall sit (falnál ülés)',
]);

/** Melyik fókuszhoz melyik mintából kell gyakorlat, sorrendben. */
const RULES: Record<Focus, Pattern[]> = {
  upper: ['push', 'pull', 'push', 'pull', 'antiext'],
  lower: ['knee', 'hip', 'knee', 'hip', 'glute'],
  full: ['knee', 'push', 'hip', 'pull', 'antirot'],
  core: ['antiext', 'antirot', 'lateral', 'glute', 'antiext'],
  endurance: ['knee', 'push', 'cond', 'hip', 'pull', 'cond'],
};

const PATTERN_LABEL: Record<Pattern, string> = {
  push: 'Felsőtest – toló',
  pull: 'Felsőtest – húzó',
  knee: 'Alsótest – térd',
  hip: 'Alsótest – csípő',
  glute: 'Farizom',
  antiext: 'Core – törzstartás',
  antirot: 'Core – csavarodás ellen',
  lateral: 'Core – oldalsó',
  cond: 'Keringésfokozó',
};

const WARMUP: Record<Focus, string[]> = {
  upper: ['Karkörzés előre-hátra, 10–10', 'Macska–teve, 8', 'Lapockazárás fekvőtámasz-helyzetben, 8', 'Inchworm (kisétálás plankba), 5'],
  lower: ['Csípőkörzés, 8 / irány', 'Mély guggolásban ülés és ringatás, 30 mp', 'Csípőemelés talajon, 12', 'Kitörés törzsfordítással, 5 / oldal'],
  full: ['Jumping jacks vagy helyben járás, 45 mp', 'Macska–teve, 8', 'Mély guggolásban ülés, 30 mp', 'Inchworm (kisétálás plankba), 5'],
  core: ['Macska–teve, 8', 'Hasi légzés háton fekve, 6 lassú légvétel', 'Csípőemelés talajon, 10', 'Bird dog lassan, 5 / oldal'],
  endurance: ['Helyben futás vagy ugrókötelezés, 60 mp', 'Karkörzés, 10–10', 'Guggolás saját testsúllyal, 10', 'Inchworm (kisétálás plankba), 5'],
};

export type SurpriseItem = { name: string; group: string; reps: string; tip?: string };

export type Surprise = {
  title: string;
  /** Hogyan kell végezni a fő részt */
  scheme: string;
  minutes: number;
  warmup: string[];
  items: SurpriseItem[];
  cooldown: string;
};

// Kiszámítható „véletlen”: ugyanaz a nap és ugyanaz a választás ugyanazt az edzést adja.
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function allowed(item: PoolItem, place: Place, level: Level): boolean {
  if (!item.places.includes(place)) return false;
  if (item.only === 'a' && level === 'beginner') return false;
  if (item.only === 'b' && level === 'advanced') return false;
  return true;
}

/**
 * @param date ÉÉÉÉ-HH-NN (a „mai” nap)
 * @param shuffle hányadik „Másikat kérek” (0 = a nap alapedzése)
 */
export function buildSurprise(date: string, place: Place, focus: Focus, level: Level, shuffle = 0): Surprise {
  const rand = rng(hash(`${date}|${place}|${focus}|${level}|${shuffle}`));
  const used = new Set<string>();
  const items: SurpriseItem[] = [];
  const li = level === 'beginner' ? 0 : 1;

  for (const pattern of RULES[focus]) {
    // Eszközös választásnál előnyben az eszközös gyakorlat, hogy ne csak saját testsúlyos jöjjön ki
    let options = POOL.filter(
      (p) =>
        p.pattern === pattern &&
        allowed(p, place, level) &&
        !used.has(p.name) &&
        !(focus === 'endurance' && NOT_FOR_CIRCUIT.has(p.name)),
    );
    if (place !== 'bw') {
      const withGear = options.filter((p) => !p.places.includes('bw'));
      if (withGear.length > 0 && rand() < 0.7) options = withGear;
    }
    if (options.length === 0) continue;
    const pick = options[Math.floor(rand() * options.length)];
    used.add(pick.name);
    items.push({ name: pick.name, group: PATTERN_LABEL[pick.pattern], reps: pick.reps[li], tip: pick.tip });
  }

  const beginner = level === 'beginner';
  let scheme: string;
  let minutes: number;
  if (focus === 'endurance') {
    scheme = beginner
      ? 'Köredzés: 30 mp munka, 30 mp pihenő állomásonként. 3 kör, a körök között 1 perc pihenő.'
      : 'Köredzés: 40 mp munka, 20 mp pihenő állomásonként. 4 kör, a körök között 1 perc pihenő.';
    minutes = beginner ? 28 : 35;
  } else if (focus === 'core') {
    scheme = beginner
      ? 'Sorban egymás után, gyakorlatok között 20–30 mp pihenő. 2 kör.'
      : 'Sorban egymás után, gyakorlatok között 15–20 mp pihenő. 3 kör.';
    minutes = beginner ? 15 : 20;
  } else {
    scheme = beginner
      ? 'Gyakorlatonként 2–3 sorozat, sorozatok között 60 mp pihenő. Az utolsó 2 ismétlés legyen nehéz, de szép.'
      : 'Gyakorlatonként 3–4 sorozat, sorozatok között 60–90 mp pihenő. Az utolsó 2 ismétlés legyen nehéz, de szép.';
    minutes = beginner ? 30 : 40;
  }

  return {
    title: `${FOCUS_LABEL[focus]} · ${LEVEL_LABEL[level].toLowerCase()}`,
    scheme,
    minutes,
    warmup: WARMUP[focus],
    items: focus === 'endurance' ? items.map((i) => ({ ...i, reps: beginner ? '30 mp' : '40 mp' })) : items,
    cooldown: 'Levezetés: 3–5 perc nyújtás arra, amit megdolgoztattál, és néhány lassú, mély légvétel.',
  };
}

/** Az edzés szövegként, megosztáshoz. */
export function surpriseText(s: Surprise, place: Place, date: string): string {
  const lines = [
    `Mai meglepetés – ${s.title} (${PLACE_LABEL[place]}, kb. ${s.minutes} perc)`,
    date,
    '',
    'Bemelegítés:',
    ...s.warmup.map((w) => `• ${w}`),
    '',
    `Fő rész – ${s.scheme}`,
    ...s.items.map((i, n) => `${n + 1}. ${i.name} – ${i.reps}`),
    '',
    s.cooldown,
    '',
    'trainingboost.hu/mai-meglepetes',
  ];
  return lines.join('\n');
}
