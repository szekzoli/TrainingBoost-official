import { useMemo, useState } from 'react';
import { ArrowRight, Check, Clock, Copy, Dumbbell, RefreshCw, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Reveal } from '../components/Reveal';
import { cn } from '../../lib/utils';
import { fmtHuDate, todayIso } from '../data/heti-boost';
import {
  FOCUS_LABEL,
  LEVEL_LABEL,
  PLACE_LABEL,
  buildSurprise,
  surpriseText,
  type Focus,
  type Level,
  type Place,
} from '../data/meglepetes';

const PLACES: Place[] = ['bw', 'db', 'gym'];
const FOCUSES: Focus[] = ['full', 'upper', 'lower', 'core', 'endurance'];
const LEVELS: Level[] = ['beginner', 'advanced'];

function Choice<T extends string>({
  legend,
  options,
  labels,
  value,
  onChange,
}: {
  legend: string;
  options: T[];
  labels: Record<T, string>;
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className={cn(
              'min-h-11 rounded-full border px-4 text-sm font-medium transition',
              value === o
                ? 'border-transparent bg-gradient-accent text-accent-foreground shadow-[var(--shadow-soft)]'
                : 'border-border bg-card text-muted-foreground hover:text-foreground',
            )}
          >
            {labels[o]}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function MaiMeglepetes() {
  const [place, setPlace] = useState<Place>('bw');
  const [focus, setFocus] = useState<Focus>('full');
  const [level, setLevel] = useState<Level>('beginner');
  const [shuffle, setShuffle] = useState(0);
  const [copied, setCopied] = useState(false);

  const date = todayIso();
  const workout = useMemo(
    () => buildSurprise(date, place, focus, level, shuffle),
    [date, place, focus, level, shuffle],
  );

  // Ha a választás változik, újra a nap alapedzése jön
  const pick = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setShuffle(0);
    setCopied(false);
  };

  async function share() {
    const text = surpriseText(workout, place, fmtHuDate(date));
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'Mai meglepetés – Training Boost', text });
        return;
      } catch (e) {
        // A megosztás megszakítása nem hiba; más hibánál jöhet a másolás
        if (e instanceof DOMException && e.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Az edzés a vágólapra került.');
    } catch {
      toast.error('Nem sikerült másolni. Jelöld ki és másold ki kézzel.');
    }
  }

  return (
    <>
      <section className="relative overflow-visible border-b border-border bg-gradient-warm">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-mesh opacity-70"></div>
        <div className="mx-auto max-w-4xl px-4 py-16 md:py-20">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Nincs ötleted mára?</p>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.2] md:text-5xl">
              Mai{' '}
              <span className="bg-gradient-accent bg-clip-text pr-[0.15em] italic text-transparent">meglepetés</span>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              Válaszd ki, hol edzel, mire, és milyen szinten, és kapsz egy kész edzést mára. Nem találomra: a
              gyakorlatokat úgy válogatom össze, hogy a fő mozgásminták egyensúlyban legyenek.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12">
        <Reveal>
          <div className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] md:p-8">
            <Choice legend="Hol edzel?" options={PLACES} labels={PLACE_LABEL} value={place} onChange={pick(setPlace)} />
            <Choice legend="Mire?" options={FOCUSES} labels={FOCUS_LABEL} value={focus} onChange={pick(setFocus)} />
            <Choice legend="Szint" options={LEVELS} labels={LEVEL_LABEL} value={level} onChange={pick(setLevel)} />
          </div>
        </Reveal>

        <Reveal delay={1}>
          <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-elegant)] md:p-8" aria-live="polite">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span className="rounded-full bg-gradient-accent px-3 py-1 font-semibold text-accent-foreground">
                {fmtHuDate(date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> kb. {workout.minutes} perc
              </span>
              <span className="flex items-center gap-1.5">
                <Dumbbell className="h-4 w-4" /> {PLACE_LABEL[place]}
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold">{workout.title}</h2>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-accent">Bemelegítés · 5 perc</h3>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              {workout.warmup.map((w) => (
                <li key={w}>• {w}</li>
              ))}
            </ul>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-accent">Fő rész</h3>
            <p className="mt-2 text-sm text-muted-foreground">{workout.scheme}</p>
            <ol className="mt-4 divide-y divide-border rounded-2xl border border-border">
              {workout.items.map((it, i) => (
                <li key={it.name} className="flex items-start gap-3 px-4 py-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-accent text-sm font-bold text-accent-foreground">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <span className="font-semibold">{it.name}</span>
                      <span className="text-sm font-semibold text-accent">{it.reps}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {it.group}
                      {it.tip ? ` · ${it.tip}` : ''}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-5 text-sm text-muted-foreground">{workout.cooldown}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setShuffle((s) => s + 1);
                  setCopied(false);
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold transition hover:bg-secondary"
              >
                <RefreshCw className="h-4 w-4" /> Másikat kérek
              </button>
              <button
                type="button"
                onClick={() => void share()}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-accent px-5 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-soft)] transition hover:shadow-[var(--shadow-glow)]"
              >
                {copied ? <Check className="h-4 w-4" /> : typeof navigator !== 'undefined' && 'share' in navigator ? <Share2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Kimásolva' : 'Elküldöm magamnak'}
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
            Ez egy általános edzésötlet, nem személyre szabott terv. Ha sérülésed vagy panaszod van, előbb egyeztess
            orvossal vagy gyógytornásszal, és ami fáj, azt hagyd ki. Ugyanarra a napra ugyanaz a választás ugyanazt
            az edzést adja, holnap új jön.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-24">
        <Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-gradient-warm p-7 shadow-[var(--shadow-soft)]">
              <h2 className="font-display text-xl font-bold">Rendszert szeretnél, nem csak egy napot?</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Az edzéstervben hétről hétre épül a terhelés, és az appban követed, mit csináltál múltkor.
              </p>
              <Link
                to="/personal-training"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent"
              >
                Edzésterv és személyi edzés <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-3xl bg-gradient-warm p-7 shadow-[var(--shadow-soft)]">
              <h2 className="font-display text-xl font-bold">Erősebb törzset szeretnél?</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                A Core Boost egy felépített otthoni core program, egy ingyenes alaprutinnal kezdve.
              </p>
              <Link to="/core-boost" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                Megnézem a Core Boostot <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
