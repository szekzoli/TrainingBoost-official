  import { Sparkles, ArrowRight, Instagram, Dumbbell, Target, Activity, Footprints, ArrowUpRight, Flame, ShieldCheck, Shuffle, PlayCircle } from 'lucide-react';
  import { Link } from 'react-router-dom';
  import { Reveal } from '../components/Reveal';
  import { isLive } from '../data/page-meta';
import { ServiceChooser } from '../components/ServiceChooser';
  import heroImage from '../../assets/img/zoli-hero.webp';
  import morningBoostImage from '../../assets/img/mb-kartya.webp';
  import personalTrainingImage from '../../assets/img/szemelyi-kartya.webp';

// „Edzenél még ma?”: csak a nyilvános oldalak (lásd data/rejtett-oldalak.json)
const TODAY = [
  { to: '/heti-boost', icon: Flame, title: 'Heti Boost', desc: 'Minden vasárnap egy új, 10–15 perces edzés 3 gyakorlattal.' },
  { to: '/core-boost', icon: ShieldCheck, title: 'Core Boost', desc: 'Otthoni törzserősítő program, ingyenes alaprutinnal.' },
  { to: '/mai-meglepetes', icon: Shuffle, title: 'Mai meglepetés', desc: 'Válaszd ki, hol és mire edzel, és kapsz egy kész edzést.' },
  { to: '/otthoni-edzesek', icon: PlayCircle, title: 'Otthoni edzések', desc: 'Végigcsinálható edzések videóval, kevés eszközzel.' },
].filter((t) => isLive(t.to));

  export default function HomePage() {
    return (
      <>
        <section className="relative overflow-visible border-b border-border bg-gradient-warm">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-mesh opacity-80"></div>
          <div className="pointer-events-none absolute -top-32 -right-24 -z-10 h-96 w-96 rounded-full bg-accent/30 blur-[120px] animate-pulse-glow"></div>
          <div className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-96 w-96 rounded-full bg-tertiary/30 blur-[120px] animate-pulse-glow"></div>

          <div className="mx-auto grid max-w-6xl items-end gap-6 px-4 pt-6 md:gap-10 md:pt-12 md:grid-cols-2 md:pb-0">
            <div className="md:pb-20">
              <Reveal>
                <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
                  <Sparkles className="h-3.5 w-3.5" />
                  Csoportos edzés · Vác
                </p>
              </Reveal>

              <Reveal delay={1}>
                <h1 className="mt-3 font-display text-3xl font-bold leading-snug tracking-tight md:mt-4 md:text-6xl">
                  Erősebb test.<br />
                  <span className="bg-gradient-accent bg-clip-text text-transparent italic pr-[0.15em]">Stabilabb alap.</span>
                </h1>
              </Reveal>

              <Reveal delay={2}>
                <p className="mt-3 max-w-lg text-base md:mt-5 md:text-lg text-muted-foreground">
                  Csoportos és személyi edzésekkel, vagy egy neked szabott edzéstervvel, amit a telefonodon követsz, segítelek erő-állóképességet, core erőt és mobilitást fejleszteni a hosszú távú egészségért.
                </p>
              </Reveal>

              <Reveal delay={3}>
                <div className="mt-5 flex flex-wrap items-center gap-3 md:mt-8">
                  <Link to="/morning-boost" className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-6 py-3 text-sm md:px-8 md:py-3.5 md:text-base font-semibold text-accent-foreground shadow-[var(--shadow-elegant)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)]">
                    Morning Boost — jelentkezem
                    <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
                  </Link>
                  <Link
                    to="/personal-training#edzesterv"
                    className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-background/60 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent md:px-7 md:py-3.5 md:text-base"
                  >
                    Edzéstervet kérek
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={2} className="relative flex items-end justify-center self-end">
              <div className="absolute inset-6 -z-10 rounded-[3rem] bg-gradient-accent opacity-25 blur-3xl animate-pulse-glow"></div>
              <img
                src={heroImage}
                alt="Székely Zoltán személyi edző"
                loading="eager"
                fetchPriority="high"
                width={800}
                height={1094}
                className="block h-auto w-full max-w-[280px] md:max-w-md object-contain drop-shadow-2xl"
              />
            </Reveal>
          </div>
        </section>

        <section className="relative overflow-hidden border-y border-border bg-secondary/50">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-mesh opacity-60"></div>
          <div className="mx-auto max-w-6xl px-4 py-24">
            <div className="mx-auto max-w-3xl">
              <Reveal className="text-center">
                <p className="text-sm font-semibold uppercase tracking-wider text-accent">Rólam</p>
                <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
                  Amit a sport adott — és amit továbbadok
                </h2>
              </Reveal>

<Reveal delay={1}>
  <div className="mt-6 space-y-6 text-lg text-muted-foreground">
    <p>
      Székely Zoli vagyok, személyi edző. A sport gyerekkorom óta az életem része: versenyszerűen judoztam, ahol nemcsak technikát tanultam, hanem erőt, állóképességet, kitartást és azt a mentális hozzáállást, ami a fejlődéshez kell. Ez az alap a mai napig meghatározza az edzésfilozófiámat.
    </p>

    <p>
      Ezt a szemléletet később szakmai tudással egészítettem ki. Edzőként folyamatosan képzem magam, mert hiszek abban, hogy a valódi eredmények mögött érthető, jól felépített rendszer áll. Kifejezetten érdekel az edzés tudományos háttere, az izmok működése és az, hogyan lehet a testet hosszú távon egészségesen és hatékonyan fejleszteni.
    </p>

    <p>
      A mai ülő életmód rengeteg problémát hoz magával, miközben sokan kizárólag az izomépítésre fókuszálnak. Én komplexen gondolkodom: az erő, az erő-állóképesség, a mobilitás és a core stabilitás együtt adják azt az alapot, amire valóban lehet építeni. Nem csak rövid távú változást, hanem tartós, fenntartható fejlődést.
    </p>

    <p>
      Hiszek a kemény, de okosan felépített edzésben. Szeretek motiválni, kihívást adni, és kihozni az emberekből a maximumot úgy, hogy közben végig biztonságosan és tudatosan haladunk. Számomra a siker nem csak a látványos eredményekben mérhető, hanem abban, amikor valaki erősebbé, magabiztosabbá és energikusabbá válik a mindennapokban.
    </p>
  </div>
</Reveal>
            </div>

            <div className="mt-16">
              <Reveal className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-accent">Alapelvek</p>
                <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
                  Négy pillér, amire az edzések épülnek
                </h2>
              </Reveal>

              <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
                <Reveal delay={1}>
                  <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)] h-full lg:rounded-2xl lg:p-6">
                    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-accent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"></div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-accent text-accent-foreground shadow-[var(--shadow-soft)] lg:h-12 lg:w-12 lg:rounded-xl">
                      <Dumbbell className="h-4 w-4 lg:h-5 lg:w-5" />
                    </div>
                    <h3 className="mt-3 font-display text-base font-semibold lg:mt-4 lg:text-lg">Erő-állóképesség</h3>
                    <p className="mt-1 text-xs text-muted-foreground lg:text-sm">
                      Kitartó erő, jobb keringés, nagyobb terhelhetőség.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={2}>
                  <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)] h-full lg:rounded-2xl lg:p-6">
                    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-accent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"></div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-accent text-accent-foreground shadow-[var(--shadow-soft)] lg:h-12 lg:w-12 lg:rounded-xl">
                      <Target className="h-4 w-4 lg:h-5 lg:w-5" />
                    </div>
                    <h3 className="mt-3 font-display text-base font-semibold lg:mt-4 lg:text-lg">Core erő</h3>
                    <p className="mt-1 text-xs text-muted-foreground lg:text-sm">
                      A stabil törzs minden mozgás alapja.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={3}>
                  <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)] h-full lg:rounded-2xl lg:p-6">
                    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-accent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"></div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-accent text-accent-foreground shadow-[var(--shadow-soft)] lg:h-12 lg:w-12 lg:rounded-xl">
                      <Activity className="h-4 w-4 lg:h-5 lg:w-5" />
                    </div>
                    <h3 className="mt-3 font-display text-base font-semibold lg:mt-4 lg:text-lg">Mobilitás</h3>
                    <p className="mt-1 text-xs text-muted-foreground lg:text-sm">
                      Szabad, fájdalommentes mozgástartomány.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={4}>
                  <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)] h-full lg:rounded-2xl lg:p-6">
                    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-accent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"></div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-accent text-accent-foreground shadow-[var(--shadow-soft)] lg:h-12 lg:w-12 lg:rounded-xl">
                      <Footprints className="h-4 w-4 lg:h-5 lg:w-5" />
                    </div>
                    <h3 className="mt-3 font-display text-base font-semibold lg:mt-4 lg:text-lg">Egylábas erő</h3>
                    <p className="mt-1 text-xs text-muted-foreground lg:text-sm">
                      Jobb egyensúly, stabilabb mozgás, kisebb sérüléskockázat.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-24">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Szolgáltatások</p>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
              Válassz a számodra megfelelő formát
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Reveal delay={1}>
              <Link to="/morning-boost" className="group block h-full overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]">
                <div className="relative aspect-[4/3] overflow-hidden md:aspect-[16/10]">
                  <img
                    src={morningBoostImage}
                    alt="Morning Boost"
                    width={800}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80"></div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold">Morning Boost</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Csoportos funkcionális edzés a nap energikus indításához.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent transition group-hover:gap-2">
                    Részletek
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={2}>
              <Link to="/personal-training" className="group block h-full overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]">
                <div className="relative aspect-[4/3] overflow-hidden md:aspect-[16/10]">
                  <img
                    src={personalTrainingImage}
                    alt="Személyi edzés"
                    width={800}
                    height={1196}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[center_15%] transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80"></div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold">Személyi edzés</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Izomépítés, fittség- és core fejlesztés személyre szabva.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent transition group-hover:gap-2">
                    Részletek
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>

          </div>
        </section>

        <ServiceChooser />

        {TODAY.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 pt-20">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">Ingyenes, bármikor</p>
              <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">Edzenél még ma?</h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                Nem kell hozzá jelentkezés: válassz egyet, és kezdd el.
              </p>
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TODAY.map(({ to, icon: Icon, title, desc }, i) => (
                <Reveal key={to} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <Link
                    to={to}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-elegant)]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-accent text-accent-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground">{desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                      Megnézem <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <section className="mx-auto max-w-6xl px-4 py-20">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">Instagram</p>
              <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
                Kövess a közösségi oldalon
              </h2>
              <p className="mt-2 max-w-xl text-muted-foreground">
                A legfrissebb edzéstartalmak, motiváció és tippek a{' '}
                <a
                  href="https://www.instagram.com/szekelyzoli_trainer/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  @szekelyzoli_trainer
                </a>{' '}
                profilon.
              </p>
            </div>
            <a
              href="https://www.instagram.com/szekelyzoli_trainer/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              <Instagram className="h-4 w-4" />
              Profil megnyitása
            </a>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-soft)]">
            <iframe
              src="https://www.instagram.com/szekelyzoli_trainer/embed"
              title="Instagram – @szekelyzoli_trainer"
              className="block h-[720px] w-full bg-card"
              frameBorder="0"
              scrolling="no"
              allow="encrypted-media"
            />
          </div>

          <a
            href="https://www.instagram.com/szekelyzoli_trainer/"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            Tovább a profilra
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </section>
      </>
    );
  }
