import { useState } from 'react';
import { ArrowRight, CalendarDays, ChevronDown, Instagram, MessageCircle, Play, Timer, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import {
  HETI_BOOST_HANDLE,
  HETI_BOOST_INSTAGRAM,
  fmtHuDate,
  splitHetiBoosts,
  type HetiBoost as Boost,
} from '../data/heti-boost';

const FORMATS = [
  {
    title: 'AMRAP X perc',
    desc: 'X perc alatt minél több kör a megadott feladatból. Az eredmény a teljes körök száma és a maradék ismétlés.',
    example: '4 kör + 12',
  },
  {
    title: 'Időre (cap Y perc)',
    desc: 'A megadott munkát minél gyorsabban, de legfeljebb Y percig. Az eredmény az időd; ha lejár az idő, „CAP” és hány ismétlés maradt.',
    example: '11:42 vagy CAP, −8',
  },
  {
    title: 'EMOM',
    desc: 'Minden perc elején kezded a feladatot, a perc maradéka pihenő. Az eredmény az, hány percet teljesítettél végig.',
    example: '13 perc a 15-ből',
  },
];

const SEND = [
  {
    icon: Instagram,
    title: 'Instagram sztori',
    desc: `Fotó az óráról, az evezőgép kijelzőjéről vagy rólad edzés után. Jelölj meg (${HETI_BOOST_HANDLE}), és írd rá: #HetiBoost.`,
  },
  {
    icon: MessageCircle,
    title: 'Komment vagy üzenet',
    desc: 'Írd meg kommentben az aktuális poszt alatt, vagy ha nem szeretnéd nyilvánosan, privát üzenetben.',
  },
  {
    icon: Users,
    title: 'A teremben',
    desc: 'A Morning Boost csapata közösen is megcsinálja. Ha ott vagy, az eredményed megy a közösbe.',
  },
];

// A YouTube-lejátszó csak kattintásra töltődik be, a sütiket nem használó címről.
function BoostVideo({ b }: { b: Boost }) {
  const [playing, setPlaying] = useState(false);
  if (!b.youtubeId && !b.instagramUrl) return null;
  return (
    <div className="mb-6">
      {b.youtubeId && (
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-gradient-warm">
          {playing ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.youtubeId)}?autoplay=1&rel=0`}
              title={`Heti Boost #${b.n} – ${b.name}`}
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 flex flex-col items-center justify-center gap-3 text-center"
              aria-label={`Videó lejátszása: Heti Boost #${b.n}`}
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-accent text-accent-foreground shadow-[var(--shadow-elegant)] transition group-hover:scale-105">
                <Play className="h-7 w-7 translate-x-0.5" />
              </span>
              <span className="text-sm font-semibold">Így néz ki a három gyakorlat</span>
              <span className="text-xs text-muted-foreground">A videó a YouTube-ról töltődik be</span>
            </button>
          )}
        </div>
      )}
      {b.instagramUrl && (
        <a
          href={b.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-2 text-sm font-semibold text-accent ${b.youtubeId ? 'mt-3' : ''}`}
        >
          <Instagram className="h-4 w-4" /> Nézd meg a videót Instagramon
        </a>
      )}
    </div>
  );
}

function Workout({ b, big = false }: { b: Boost; big?: boolean }) {
  return (
    <div>
      <BoostVideo b={b} />
      {b.intro && <p className="text-muted-foreground">{b.intro}</p>}
      <ol className={`${b.intro ? 'mt-4' : ''} space-y-2`}>
        {b.work.map((w, i) => (
          <li key={w} className="flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-accent text-sm font-bold text-accent-foreground">
              {i + 1}
            </span>
            <span className={big ? 'text-lg font-semibold' : 'font-semibold'}>{w}</span>
          </li>
        ))}
      </ol>

      {/* Telefonon egymás alatt, hogy ne kelljen oldalra görgetni */}
      <ul className="mt-6 divide-y divide-border rounded-xl border border-border text-sm sm:hidden">
        {b.rows.map((r) => (
          <li key={r.name} className="px-4 py-3">
            <p className="font-semibold">{r.name}</p>
            <p className="mt-1 text-muted-foreground">
              <span className="font-semibold text-foreground">Normál:</span> {r.normal}
            </p>
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">Könnyített:</span> {r.easy}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-6 hidden overflow-hidden rounded-xl border border-border sm:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-secondary/60 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-2.5 font-semibold"></th>
              <th className="px-4 py-2.5 font-semibold">Normál</th>
              <th className="px-4 py-2.5 font-semibold">Könnyített</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {b.rows.map((r) => (
              <tr key={r.name}>
                <th scope="row" className="px-4 py-2.5 font-semibold">{r.name}</th>
                <td className="px-4 py-2.5 text-muted-foreground">{r.normal}</td>
                <td className="px-4 py-2.5 text-muted-foreground">{r.easy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Ahol súlytartomány szerepel, válassz olyat, amivel végig szép marad a mozdulat.
      </p>

      <p className="mt-4 rounded-xl border border-dashed border-accent/40 bg-accent/5 px-4 py-3 text-sm">
        <strong>Eredmény:</strong> <span className="text-muted-foreground">{b.result}</span>
      </p>
    </div>
  );
}

export default function HetiBoost() {
  const { current, upcoming, archive } = splitHetiBoosts();

  return (
    <>
      <section className="relative overflow-visible border-b border-border bg-gradient-warm">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-mesh opacity-70"></div>
        <div className="mx-auto max-w-4xl px-4 py-16 md:py-20">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Minden vasárnap új</p>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.2] md:text-5xl">
              Heti{' '}
              <span className="bg-gradient-accent bg-clip-text pr-[0.15em] italic text-transparent">Boost</span>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              Hetente egy rövid edzés: <strong className="text-foreground">3 egyszerű gyakorlat, 10–15 perc</strong>.
              Megcsinálhatod a teremben egyedül vagy egy haverral, normál vagy könnyített változatban. Nem az
              számít, ki a leggyorsabb, hanem hogy megcsinálod, és pár hét múlva jobb leszel önmagadnál.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14" id="aktualis">
        <Reveal>
          <div className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-elegant)] md:p-8">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <span className="rounded-full bg-gradient-accent px-3 py-1 font-semibold text-accent-foreground">
                {upcoming ? 'Hamarosan indul' : 'A hét edzése'}
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <CalendarDays className="h-4 w-4" /> {fmtHuDate(current.date)}
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Timer className="h-4 w-4" /> {current.format}
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
              #{current.n} „{current.name}”
            </h2>
            {current.repeatOf && (
              <p className="mt-2 text-sm text-muted-foreground">
                Visszatérő edzés: ez volt a #{current.repeatOf}. Nézd meg, mennyit fejlődtél azóta!
              </p>
            )}
            <div className="mt-6">
              <Workout b={current} big />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={HETI_BOOST_INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-soft)] transition hover:shadow-[var(--shadow-glow)]"
              >
                <Instagram className="h-4 w-4" /> Küldd el az eredményed
              </a>
              <a
                href="#eredmeny"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition hover:bg-secondary"
              >
                Hogyan küldjem?
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-14">
        <Reveal>
          <h2 className="font-display text-2xl font-bold md:text-3xl">Normál vagy könnyített?</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <h3 className="font-display text-lg font-semibold">Normál</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Ha bírod a teljes súlyt és ismétlésszámot úgy, hogy a mozdulat végig szép marad.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <h3 className="font-display text-lg font-semibold">Könnyített</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Kisebb súly vagy egyszerűbb gyakorlat: kezdőknek, visszatérőknek, vagy ha épp nem a te heted van.
                Ugyanúgy számít.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <h2 className="mt-12 font-display text-2xl font-bold md:text-3xl">A formátumok röviden</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {FORMATS.map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
                <h3 className="font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                <p className="mt-3 text-xs text-muted-foreground">
                  Példa: <span className="font-semibold text-foreground">{f.example}</span>
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="border-y border-border bg-secondary/40" id="eredmeny">
        <div className="mx-auto max-w-4xl scroll-mt-20 px-4 py-14">
          <Reveal>
            <h2 className="font-display text-2xl font-bold md:text-3xl">Csináld meg, és küldd el az eredményed</h2>
            <p className="mt-3 text-muted-foreground">
              Bárhol küldöd, ebben a formában írd:{' '}
              <strong className="text-foreground">név – eredmény – N vagy K – egy mondat, milyen volt</strong>. Az N a
              normál, a K a könnyített változat. Például: <em>Kata – 4 kör + 12 – K – a wall ball a végén nagyon égett.</em>
            </p>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {SEND.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-accent text-accent-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={1}>
            <p className="mt-6 text-sm text-muted-foreground">
              Hétfőnként sztoriban összesítem az eredményeket. Nem csak a legjobbat emelem ki, hanem az első
              teljesítést és a legnagyobb fejlődést is. Pár hetente visszajön egy korábbi edzés, hogy lásd, mennyit
              léptél előre.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14" id="archivum">
        <Reveal>
          <h2 className="font-display text-2xl font-bold md:text-3xl">Korábbi Heti Boostok</h2>
        </Reveal>
        {archive.length === 0 ? (
          <Reveal delay={1}>
            <p className="mt-4 text-muted-foreground">
              Itt gyűlnek majd a korábbi hetek edzései, hogy bármikor újra megcsinálhasd őket.
            </p>
          </Reveal>
        ) : (
          <Reveal
            delay={1}
            className="mt-6 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]"
          >
            {archive.map((b) => (
              <details key={b.n} id={`hb-${b.n}`} className="group scroll-mt-20">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="font-semibold">
                      #{b.n} „{b.name}”
                    </span>
                    <span className="ml-2 text-sm text-muted-foreground">
                      {b.format} · {fmtHuDate(b.date)}
                    </span>
                  </span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-5 pb-6">
                  <Workout b={b} />
                </div>
              </details>
            ))}
          </Reveal>
        )}
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-24">
        <Reveal>
          <div className="rounded-3xl bg-gradient-warm p-8 text-center shadow-[var(--shadow-soft)]">
            <h2 className="font-display text-2xl font-bold md:text-3xl">Csinálnád csapatban?</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              A Morning Boost reggeli csoportos edzésein hasonló gyakorlatokkal dolgozunk, kis létszámban, a Black
              Door Fitnessben, Vácon.
            </p>
            <Link
              to="/morning-boost"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-accent px-7 py-3 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-soft)] transition hover:shadow-[var(--shadow-glow)]"
            >
              Megnézem a Morning Boostot <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
