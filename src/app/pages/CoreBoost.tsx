import { useState } from 'react';
import { Activity, ArrowRight, Armchair, CircleCheck, Layers, PlayCircle, ShieldCheck, Smartphone, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { cn } from '../../lib/utils';
import {
  CORE_BASICS,
  CORE_BASICS_MOBILITY,
  CORE_GROUP_MESSAGE,
  CORE_KOSTOLO_MESSAGE,
  CORE_LEVEL_HELP,
  CORE_PILLARS,
  CORE_PRINCIPLES,
  CORE_PROGRAM_BLOCKS,
  CORE_PROGRAM_MESSAGE,
  type CoreLevel,
} from '../data/core-boost';

const ask = (msg: string) => `/contact?uzenet=${encodeURIComponent(msg)}`;

const WHY = [
  {
    icon: Armchair,
    title: 'Ülőmunka mellett',
    desc: 'A sok ülés mellett a törzs tartóizmai keveset dolgoznak, a derék és a hát pedig megérzi. Az erősebb törzs jobban bírja a hétköznapi terhelést.',
  },
  {
    icon: Activity,
    title: 'Minden mozdulat alapja',
    desc: 'A törzs viszi át az erőt a láb és a kar között. Guggolásnál, emelésnél, futásnál, cipekedésnél is ez tartja egyben a mozdulatot.',
  },
  {
    icon: ShieldCheck,
    title: 'Nem hasprés',
    desc: 'A core feladata elsősorban a megtartás: hogy a gerinc stabil maradjon, miközben a karod és a lábad dolgozik. Ezt külön kell gyakorolni.',
  },
];

const LEVELS: CoreLevel[] = [1, 2, 3];

export default function CoreBoost() {
  const [level, setLevel] = useState<CoreLevel>(1);
  const help = CORE_LEVEL_HELP[level];

  return (
    <>
      <section className="relative overflow-visible border-b border-border bg-gradient-warm">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-mesh opacity-70"></div>
        <div className="mx-auto max-w-4xl px-4 py-16 md:py-24">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Otthoni core program</p>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.2] md:text-5xl">
              Core{' '}
              <span className="bg-gradient-accent bg-clip-text pr-[0.15em] italic text-transparent">Boost</span>:
              erős törzs, stabil alap
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              Felépített törzserősítő program otthonra, eszköz nélkül, alkalmanként 10–20 percben. Kezdd az ingyenes
              alaprutinnal, és ha tetszik, folytasd a teljes programmal.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#alapok"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-7 py-3.5 text-base font-semibold text-accent-foreground shadow-[var(--shadow-elegant)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)]"
              >
                Kezdem az alaprutinnal <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#program"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-base font-semibold transition hover:bg-secondary"
              >
                A teljes program
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Miért a core?</p>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">A törzsed tart össze mindent</h2>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {WHY.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-accent text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Az edzés logikája</p>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">Négy irány, minden edzésen</h2>
            <p className="mt-4 text-muted-foreground">
              A törzsnek négy dolgot kell tudnia. A Core Boost minden alkalommal mind a négyet megdolgoztatja, így
              nem marad gyenge pont.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_PILLARS.map((p, i) => (
              <Reveal key={p.key} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="h-full rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-accent text-sm font-bold text-accent-foreground">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 max-w-3xl">
            <h2 className="font-display text-2xl font-bold md:text-3xl">Alapelvek</h2>
          </Reveal>
          <div className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-2">
            {CORE_PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={((i % 2) + 1) as 1 | 2}>
                <div className="flex gap-3">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16" id="alapok">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Ingyenes</p>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">Core alapok: 10–15 perces rutin</h2>
          <p className="mt-4 text-muted-foreground">
            Öt gyakorlat, három szinten. Heti háromszor csináld, legalább két hétig ugyanazon a szinten. Csak
            szőnyeg kell hozzá.
          </p>
        </Reveal>

        <Reveal delay={1}>
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Szint">
            {LEVELS.map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={level === l}
                onClick={() => setLevel(l)}
                className={cn(
                  'min-h-11 rounded-full border px-5 text-sm font-semibold transition',
                  level === l
                    ? 'border-transparent bg-gradient-accent text-accent-foreground shadow-[var(--shadow-soft)]'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground',
                )}
              >
                {CORE_LEVEL_HELP[l].title}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
            <strong className="text-foreground">{help.title}:</strong> {help.desc}
          </p>
        </Reveal>

        <Reveal delay={1}>
          <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-elegant)] md:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">Mobilizálás · 2 perc</h3>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              {CORE_BASICS_MOBILITY.map((m) => (
                <li key={m}>• {m}</li>
              ))}
            </ul>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-accent">A kör</h3>
            <p className="mt-2 text-sm text-muted-foreground">{help.rounds}</p>
            <ol className="mt-4 divide-y divide-border rounded-2xl border border-border">
              {CORE_BASICS.map((m, i) => (
                <li key={m.name} className="flex items-start gap-3 px-4 py-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-accent text-sm font-bold text-accent-foreground">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <span className="font-semibold">{m.name}</span>
                      <span className="text-xs text-muted-foreground">{m.pillar}</span>
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-accent">{m.levels[level - 1]}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{m.cue}</p>
                    {m.video && (
                      <a
                        href={m.video}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-accent"
                      >
                        <PlayCircle className="h-3.5 w-3.5" /> Videó
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm text-muted-foreground">
              <strong className="text-foreground">Mikor lépj szintet?</strong> Ha két hétig minden körben szépen
              megy az összes gyakorlat: a derekad nem esik be, a csípőd nem fordul ki, és nem tartod vissza a
              levegőt.
            </p>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
            A Core Boost edzésprogram, nem gyógykezelés. Ha fájdalmad, sérvesedésed vagy friss sérülésed van, előbb
            egyeztess orvossal vagy gyógytornásszal. Ami fáj, azt hagyd ki, és jelezd nekem.
          </p>
        </Reveal>
      </section>

      <section className="border-y border-border bg-secondary/40" id="program">
        <div className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">A teljes program · hamarosan</p>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">Core Boost: 8 hét, felépítve</h2>
            <p className="mt-4 text-muted-foreground">
              Heti három edzés, alkalmanként 15–20 perc. Kéthetente nehezedik, így mindig van hová lépni, és a
              végén felmérővel látod, mennyit erősödtél.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {CORE_PROGRAM_BLOCKS.map((b, i) => (
              <Reveal key={b.weeks} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="h-full rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">{b.weeks}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold">{b.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Reveal delay={1}>
              <div className="flex h-full gap-3 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
                <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <h3 className="font-semibold">Az edzésnapló appban</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Napra lebontva látod, mit kell csinálni, időmérővel a tartásokhoz, és azt is, mit teljesítettél
                    múltkor.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="flex h-full gap-3 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
                <Layers className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <h3 className="font-semibold">Minden gyakorlat több szinten</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Ha valami még nem megy, van könnyebb változata. Ha túl könnyű, van hová nehezíteni.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={3}>
              <div className="flex h-full gap-3 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
                <Users className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <h3 className="font-semibold">Kiegészíti a termi edzést</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Edzésterv, Morning Boost vagy bármilyen sport mellé is jó: rövid, és nem fáraszt le.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={1}>
            <div className="mt-8 rounded-3xl border border-border bg-card p-7 shadow-[var(--shadow-elegant)] md:flex md:items-center md:justify-between md:gap-8">
              <div className="max-w-xl">
                <h3 className="font-display text-2xl font-bold">Próbáld ki: az első 2 hét ingyen</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Kérd a kóstolót, és küldök egy személyes linket az edzésnapló apphoz az első két hét edzéseivel.
                  Nem kell hozzá fiók vagy jelszó.
                </p>
              </div>
              <div className="mt-5 flex shrink-0 flex-col gap-2 md:mt-0">
                <Link
                  to={ask(CORE_KOSTOLO_MESSAGE)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-soft)] transition hover:shadow-[var(--shadow-glow)]"
                >
                  Kérem a kóstolót <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={ask(CORE_PROGRAM_MESSAGE)}
                  className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-semibold transition hover:bg-secondary"
                >
                  Szólj, ha indul a teljes program
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16">
        <Reveal>
          <div className="rounded-3xl bg-gradient-warm p-8 shadow-[var(--shadow-soft)]">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Tervben</p>
            <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">Core fókuszú csoportos edzés</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Tervezek egy core fókuszú csoportos edzést is a Black Door Fitnessben, Vácon. Az otthoni program ennek
              a kiegészítője lesz: a teremben megtanulod a gyakorlatokat, otthon pedig ráépítesz. Ha érdekel, írd
              meg, és azt is, melyik napszak lenne jó neked.
            </p>
            <Link
              to={ask(CORE_GROUP_MESSAGE)}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-accent px-7 py-3 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-soft)] transition hover:shadow-[var(--shadow-glow)]"
            >
              Érdekel a csoportos edzés <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
