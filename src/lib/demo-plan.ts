// A nyilvános mintaterv tartalma (/app/t/minta). Itt szerkeszthető: gyakorlatok, sorozat, ismétlés, pihenő,
// technikai leírás, videó. A „video” mezőbe YouTube-link kerülhet, ugyanúgy, mint az adminban.
// Fontos: a gyakorlatok sorrendjét és számát élesítés után ritkán módosítsd, mert a látogatók telefonon
// mentett mintanaplója a sorszámokhoz kötődik.
import type { PlanData, PlanDay } from './app-api';

type DemoExercise = {
  name: string;
  equipment: string;
  /** Szám: a heti beosztás szerinti sorozat és ismétlés; szöveg: minden héten ez az ismétlés. */
  reps?: string;
  /** Egyoldalas gyakorlat: „10-10” formában írjuk ki. */
  perSide?: boolean;
  rest: number;
  technique: string;
  video?: string;
};

const TITLE = 'Mintaterv: teljes test, heti 3 edzés';
const DESCRIPTION =
  'Négyhetes minta kezdő, középhaladó szintre, a Black Door eszközeivel. Olyan súlyt válassz, amivel a sorozat végén 2–3 szabályos ismétlés még maradna benned. A saját terved a te célodhoz készül.';

/** Heti beosztás: sorozat és ismétlés. */
const WEEKS = [
  { sets: 2, reps: 12 },
  { sets: 3, reps: 10 },
  { sets: 3, reps: 10 },
  { sets: 3, reps: 8 },
];

const DAYS: { title: string; exercises: DemoExercise[] }[] = [
  {
    title: 'A nap – teljes test',
    exercises: [
      { name: 'Lábtoló gép', equipment: 'Gép', rest: 90, technique: 'Talp vállszélesen, a derék végig a támlán. Addig engedd le, amíg a medencéd nem billen el, a térd a lábfej irányába mozog.', video: 'https://youtube.com/shorts/lg97TlowYUY' },
      { name: 'Mellnyomó gép (chest press)', equipment: 'Gép', rest: 90, technique: 'Az ülést úgy állítsd be, hogy a fogantyú mellközép magasságban legyen. Lapockák hátrahúzva, a váll nem jön előre.', video: 'https://youtube.com/shorts/KWVVhEHVunk' },
      { name: 'Evezés ülve kábeles gépen', equipment: 'Kábel / csiga', rest: 90, technique: 'Egyenes hát, stabil törzs. Könyökkel húzz hátra, a végén zárd össze a lapockákat, majd lassan engedd vissza.', video: 'https://youtube.com/shorts/5S3aVRt25E0' },
      { name: 'Deadlift rúddal', equipment: 'Rúd', reps: '8', rest: 120, technique: 'A rúd a lábfej közepe fölött, közel a sípcsonthoz. Egyenes hát, feszes törzs: a talajt told el magadtól, a rúd végig a lábad mentén halad.', video: 'https://youtube.com/shorts/0qKkFkJYkYE' },
      { name: 'Fitball kigördülés', equipment: 'Saját testsúly', reps: '10', rest: 60, technique: 'Térdelésből, alkarral a labdán gördülj előre. Has és farizom feszes, csak addig menj, amíg a derekad nem esik be.', video: 'https://youtube.com/shorts/Ne0MnpC4o3Y' },
    ],
  },
  {
    title: 'B nap – teljes test',
    exercises: [
      { name: 'Goblet guggolás', equipment: 'Kézisúlyzó', rest: 90, technique: 'A súlyt tartsd a mellkasodnál. Sarok a talajon, a térd a lábfej irányába mozog, a törzs maradjon magas.' },
      { name: 'Lehúzás gépen széles fogással', equipment: 'Gép', rest: 90, technique: 'A rudat a mell felső részéhez húzd, ne a tarkó mögé. Előbb a lapocka indul lefelé, utána a könyök.' },
      { name: 'Vállból nyomás kézisúlyzóval ülve', equipment: 'Kézisúlyzó', rest: 90, technique: 'Alkar függőleges, a derék ne homorítson el a támlától. Fent ne feszítsd ki keményen a könyököd.' },
      { name: 'Combhajlító gép', equipment: 'Gép', rest: 60, technique: 'A gép forgástengelye a térdeddel legyen egy vonalban. Húzd be, tartsd meg egy pillanatra, és lassan engedd vissza.' },
      { name: 'Side plank', equipment: 'Saját testsúly', reps: '20-20 mp', rest: 60, technique: 'Könyök a váll alatt, a csípő emelve, a test egy vonalban. Könnyítés: hajlított térddel, térden támaszkodva.' },
    ],
  },
  {
    title: 'C nap – teljes test',
    exercises: [
      { name: 'Kitörés hátra', equipment: 'Kézisúlyzó', perSide: true, rest: 90, technique: 'Lépj hátra, és egyenesen lefelé engedd a térded. A testsúly nagyobb része az elöl lévő lábon marad.' },
      { name: 'Fekvenyomás kézisúlyzóval', equipment: 'Kézisúlyzó', rest: 90, technique: 'Lapockák hátra és le, talp a talajon. A könyök kb. 45 fokban a törzstől, ne teljesen oldalra.' },
      { name: 'Egykezes evezés kézisúlyzóval padon', equipment: 'Kézisúlyzó', perSide: true, rest: 60, technique: 'Egyenes hát, a törzs nem fordul el. A könyököt a csípő felé húzd, ne a vállad felé.' },
      { name: 'Hip thrust gépen', equipment: 'Gép', rest: 90, technique: 'Áll enyhén behúzva, bordák lent. Fent szorítsd meg a farizmot, ne a derekadból emelj.' },
      { name: 'Dead bug', equipment: 'Saját testsúly', reps: '8-8', rest: 60, technique: 'A derék végig a talajon. Ellentétes kar és láb nyúlik ki lassan, kilégzésre.' },
    ],
  },
];

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const days: PlanDay[] = WEEKS.flatMap((w, wi) =>
  DAYS.map((d, di) => ({
    id: `minta-${wi + 1}-${di + 1}`,
    week: wi + 1,
    day: di + 1,
    title: d.title,
    exercises: d.exercises.map((e, ei) => ({
      id: `minta-${wi + 1}-${di + 1}-${ei + 1}`,
      position: ei + 1,
      section: 'Fő rész',
      group_label: null,
      sets: w.sets,
      reps: e.reps ?? (e.perSide ? `${w.reps}-${w.reps}` : String(w.reps)),
      resistance: null,
      rest_seconds: e.rest,
      note: null,
      exercise: {
        id: `minta-${slug(e.name)}`,
        name: e.name,
        video_url: e.video ?? null,
        image_url: null,
        technique_note: e.technique,
        equipment: e.equipment,
        track_hr: false,
      },
    })),
  })),
);

export const DEMO_PLAN: PlanData = {
  plan: { id: 'minta', slug: 'minta', title: TITLE, description: DESCRIPTION, started_on: null },
  days,
};
