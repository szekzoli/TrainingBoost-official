import { useState } from 'react';
import { ArrowRight, Clock, Dumbbell, Play, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { cn } from '../../lib/utils';
import { HOME_VIDEOS, YOUTUBE_CHANNEL_URL, type HomeVideo } from '../data/otthoni-edzesek';

const ALL = 'Mind';

// A YouTube-lejátszó csak kattintásra töltődik be (addig a YouTube semmit nem kap a látogatóról),
// és akkor is a sütiket nem használó címről.
function VideoCard({ v }: { v: HomeVideo }) {
  const [playing, setPlaying] = useState(false);
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]">
      <div className="relative aspect-video bg-gradient-warm">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtubeId)}?autoplay=1&rel=0`}
            title={v.title}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center"
            aria-label={`Lejátszás: ${v.title}`}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-accent text-accent-foreground shadow-[var(--shadow-elegant)] transition group-hover:scale-105">
              <Play className="h-7 w-7 translate-x-0.5" />
            </span>
            <span className="text-xs text-muted-foreground">A videó a YouTube-ról töltődik be</span>
          </button>
        )}
      </div>
      <div className="p-5">
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-accent/10 px-2.5 py-1 text-accent">{v.focus}</span>
          <span className="rounded-full bg-secondary px-2.5 py-1 text-muted-foreground">{v.level}</span>
        </div>
        <h3 className="mt-3 font-display text-lg font-semibold">{v.title}</h3>
        {v.desc && <p className="mt-1 text-sm text-muted-foreground">{v.desc}</p>}
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {v.minutes} perc
          </span>
          <span className="flex items-center gap-1">
            <Dumbbell className="h-3.5 w-3.5" /> {v.equipment}
          </span>
        </p>
      </div>
    </article>
  );
}

export default function OtthoniEdzesek() {
  const [focus, setFocus] = useState<string>(ALL);
  const focuses = [ALL, ...Array.from(new Set(HOME_VIDEOS.map((v) => v.focus)))];
  const shown = focus === ALL ? HOME_VIDEOS : HOME_VIDEOS.filter((v) => v.focus === focus);

  return (
    <>
      <section className="relative overflow-visible border-b border-border bg-gradient-warm">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-mesh opacity-70"></div>
        <div className="mx-auto max-w-4xl px-4 py-16 md:py-20">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Videóval, otthonra</p>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.2] md:text-5xl">
              Otthoni{' '}
              <span className="bg-gradient-accent bg-clip-text pr-[0.15em] italic text-transparent">edzések</span>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              Rövid, végigcsinálható edzések kevés eszközzel vagy eszköz nélkül. Indítsd el a videót, és csináld
              velem együtt.
            </p>
          </Reveal>
          {YOUTUBE_CHANNEL_URL && (
            <Reveal delay={3}>
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-soft)] transition hover:shadow-[var(--shadow-glow)]"
              >
                <Youtube className="h-4 w-4" /> Feliratkozom a csatornára
              </a>
            </Reveal>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        {HOME_VIDEOS.length === 0 ? (
          <Reveal>
            <div className="mx-auto max-w-2xl rounded-3xl border border-dashed border-accent/40 bg-accent/5 p-8 text-center">
              <h2 className="font-display text-2xl font-bold">Hamarosan érkeznek az első videók</h2>
              <p className="mt-3 text-muted-foreground">
                Addig is van mivel elindulnod: az ingyenes Core alapok rutin 10–15 perc, a Mai meglepetés pedig
                minden napra ad egy kész edzést.
              </p>
            </div>
          </Reveal>
        ) : (
          <>
            {focuses.length > 2 && (
              <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Szűrés fókusz szerint">
                {focuses.map((f) => (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={focus === f}
                    onClick={() => setFocus(f)}
                    className={cn(
                      'min-h-11 rounded-full border px-4 text-sm font-medium transition',
                      focus === f
                        ? 'border-transparent bg-gradient-accent text-accent-foreground shadow-[var(--shadow-soft)]'
                        : 'border-border bg-card text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
            )}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((v) => (
                <VideoCard key={v.youtubeId} v={v} />
              ))}
            </div>
          </>
        )}
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-24">
        <Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-gradient-warm p-7 shadow-[var(--shadow-soft)]">
              <h2 className="font-display text-xl font-bold">Core Boost</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Felépített otthoni törzserősítő program, ingyenes alaprutinnal.
              </p>
              <Link to="/core-boost" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                Megnézem <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-3xl bg-gradient-warm p-7 shadow-[var(--shadow-soft)]">
              <h2 className="font-display text-xl font-bold">Mai meglepetés</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Válaszd ki, hol és mire edzel, és kapsz egy kész edzést mára.
              </p>
              <Link to="/mai-meglepetes" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                Kérek egyet <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
