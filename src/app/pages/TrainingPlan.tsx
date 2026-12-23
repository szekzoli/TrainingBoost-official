import { ArrowRight, Calendar, Dumbbell, Link2, PlayCircle, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { ApplyForm } from '../components/ApplyForm';
import { DEMO_PATH } from '../../lib/demo';
import dayImage from '../../assets/img/app-edzes.webp';
import homeImage from '../../assets/img/app-kezdolap.webp';
import progressImage from '../../assets/img/app-haladas.webp';

// Edzésterv oldal: ide visz a Black Doorban kint lévő plakát QR-kódja (/personal-training#edzesterv → /edzesterv).

const FEATURES = [
  { icon: Calendar, title: 'Személyre szabott edzésterv', desc: 'Többhetes program a célodhoz, a Black Door eszközeire szabva.' },
  { icon: Dumbbell, title: 'Edzés közben vezet', desc: 'Sorozatok, súlyok, pihenőidő, és mellette látod, mit csináltál múltkor.' },
  { icon: PlayCircle, title: 'Videó és leírás', desc: 'A gyakorlatokhoz, hogy tudd, mire figyelj.' },
  { icon: TrendingUp, title: 'Látod a fejlődésed', desc: 'Rekordok, grafikonok, mérföldkövek.' },
  { icon: Link2, title: 'Egy linkkel indul', desc: 'Nincs letöltés, nincs regisztráció, és a teremben net nélkül is megy.' },
];

const STEPS = [
  { t: 'Konzultáció', d: 'Átbeszéljük a célodat, az eddigi edzéseidet és azt, mennyi időd van.' },
  { t: 'Elkészül a terved', d: 'Kiválasztott gyakorlatok hetekre bontva, sorozatokkal, ismétlésekkel és súlyokkal.' },
  { t: 'Közös átvétel', d: 'Egy személyes alkalmon végigmegyünk a gyakorlatokon.' },
  { t: 'Követés és frissítés', d: 'Rögzíted, mit csináltál, és ez alapján időszakonként frissítjük a tervet.' },
];

const SCREENS = [
  { src: homeImage, alt: 'Az app kezdőlapja: haladás és a következő edzés' },
  { src: dayImage, alt: 'Edzés közben: sorozatok, súlyok és a múltkori eredmény' },
  { src: progressImage, alt: 'Haladás: mérföldkövek és grafikonok' },
];

const primary =
  'inline-flex items-center justify-center gap-2 rounded-full bg-gradient-accent px-8 py-3.5 text-base font-semibold text-accent-foreground shadow-[var(--shadow-elegant)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)]';
const secondary =
  'inline-flex items-center justify-center rounded-full border border-border bg-card px-8 py-3.5 text-base font-semibold transition hover:bg-secondary';

export default function TrainingPlan() {
  return (
    <>
      <section className="border-b border-border bg-gradient-warm">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-20">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Edzésterv neked</p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">Az edzésterved a zsebedben</h1>
            <p className="mt-5 text-lg text-muted-foreground">
              A célodhoz készítek edzéstervet, a Black Door eszközeire szabva. A telefonodon nyílik meg, edzés közben
              vezet, és megjegyzi, mit csináltál.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to={DEMO_PATH} className={primary}>
                Kipróbálom a mintatervet
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a href="#apply" className={secondary}>
                Saját tervet kérek
              </a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Ingyenes, regisztráció nélkül. Saját példányt kapsz: amit beírsz, csak a te telefonodon marad.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <h2 className="font-display text-3xl font-bold md:text-4xl">Így néz ki</h2>
        </Reveal>
        <div className="-mx-4 mt-8 flex snap-x gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:justify-center md:gap-8 md:px-0">
          {SCREENS.map((s) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              width={780}
              height={1560}
              loading="lazy"
              className="h-auto w-60 shrink-0 snap-center rounded-[1.75rem] border-4 border-foreground/90 shadow-[var(--shadow-soft)] md:w-64"
            />
          ))}
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <li key={f.title} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-accent text-accent-foreground">
                <f.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-display text-lg font-semibold">{f.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{f.desc}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <Reveal>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Hogyan lesz saját terved?</h2>
          </Reveal>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.t} className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
                <span className="font-display text-3xl font-bold text-accent/70">{i + 1}</span>
                <h3 className="mt-1 font-display text-lg font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted-foreground">
            <strong className="text-foreground">Ár:</strong> egyeztetés alapján, a terv hosszától és a közös alkalmak
            számától függ.
          </p>
        </div>
      </section>

      <section id="apply" className="scroll-mt-16 border-t border-border">
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">Saját tervet kérek</h2>
          <p className="mt-2 text-center text-muted-foreground">Írd meg, mi a célod, és hamarosan jelentkezem.</p>
          <div className="mt-10">
            <ApplyForm
              type="personal-training"
              submitLabel="Elküldöm"
              defaultMessage="Edzéstervet szeretnék. "
              messagePlaceholder="Mi a célod, heti hányszor tudsz edzeni…"
            />
          </div>
        </div>
      </section>
    </>
  );
}
