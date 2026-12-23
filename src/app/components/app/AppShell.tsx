import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation, useMatch } from 'react-router-dom';
import './install-prompt';
import { useMilestoneToasts } from './MilestoneList';
import { CalendarDays, ChevronRight, CircleHelp, ClipboardList, Clock, Settings, TrendingUp, CloudOff } from 'lucide-react';
import ConsentScreen from './ConsentScreen';
import { PrefsProvider, usePrefs } from './prefs';
import { RestTimerProvider, useRestTimer } from './RestTimer';
import { SessionProvider, useSession } from './session';
import { todayIso } from './dates';
import { closeDemoTab, DEMO_CODE } from '../../../lib/demo';
import { isInProgress, lastSetAt } from './workout-time';

// 2. Az /app oldalak: noindex + no-referrer (az index.html korán beteszi, itt SPA-navigációra is biztosítjuk).
function useAppHead() {
  useEffect(() => {
    const created: HTMLMetaElement[] = [];
    const ensure = (name: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.name = name;
        document.head.appendChild(el);
        created.push(el);
      }
      el.content = content;
    };
    ensure('robots', 'noindex, nofollow');
    ensure('referrer', 'no-referrer');
    const prevTitle = document.title;
    document.title = 'Edzésnapló — TrainingBoost';
    return () => {
      created.forEach((el) => el.remove());
      document.title = prevTitle;
    };
  }, []);
}

function Message({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[14px] border border-app-line p-6 text-center">
      <h1 className="text-xl font-bold text-app-navy">{title}</h1>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-app-navy/80">{children}</div>
    </div>
  );
}

// bare: a nyomtatási nézet teljes szélességű, ezért csak a hiba/állapot üzenetek kapnak keskeny keretet
function Gate({ bare = false }: { bare?: boolean }) {
  const { status, errorKind, reload, consentOpen } = useSession();

  let body: React.ReactNode;
  switch (status) {
    case 'ready':
      body = <Outlet />;
      break;
    case 'loading':
      body = <p className="py-16 text-center text-sm text-app-navy/60">Betöltés…</p>;
      break;
    case 'invalid':
      body = (
        <Message title="Ez a link nem érvényes">
          <p>Lehet, hogy elgépelődött, vagy a hozzáférést visszavonták.</p>
          <p>
            Ellenőrizd a Zolitól kapott linket, vagy{' '}
            <Link to="/contact" className="font-semibold text-app-teal underline">
              írj Zolinak
            </Link>
            .
          </p>
        </Message>
      );
      break;
    case 'deleted':
      body = (
        <Message title="Az adataidat töröltük">
          <p>A naplóadataid és a hozzáférésed megszűnt. Köszönjük, hogy edzettél velünk!</p>
        </Message>
      );
      break;
    case 'error':
      body = (
        <Message
          title={
            errorKind === 'not_configured'
              ? 'Az edzésnapló még nincs beállítva'
              : errorKind === 'network'
                ? 'Nem érjük el a szervert'
                : 'Nem sikerült betölteni'
          }
        >
          {errorKind === 'not_configured' ? (
            <p>Az oldal beállítása hiányos (adatbázis-kapcsolat). Ez nem a te hibád: szólj Zolinak.</p>
          ) : errorKind === 'network' ? (
            <>
              <p>Ellenőrizd az internetkapcsolatot, és próbáld újra.</p>
              <p className="text-xs text-app-navy/60">
                Ha van internet, és pár perc múlva sem megy, a szerver éppen indul vagy karbantartás alatt van. Ha tartósan így
                marad, írj Zolinak.
              </p>
            </>
          ) : (
            <p>Váratlan hiba történt. Próbáld újra; ha nem megy, írj Zolinak.</p>
          )}
          <button
            type="button"
            onClick={reload}
            className="h-11 rounded-lg bg-app-navy px-6 font-semibold text-white"
          >
            Újrapróbálom
          </button>
        </Message>
      );
      break;
    default:
      body = (
        <Message title="Nyisd meg a linkedet">
          <p>Az edzéstervedhez a Zolitól kapott személyes linkkel férhetsz hozzá.</p>
        </Message>
      );
  }

  return (
    <>
      {bare && status !== 'ready' ? <div className="mx-auto max-w-md px-4 py-6">{body}</div> : body}
      {consentOpen && <ConsentScreen />}
    </>
  );
}

// Telepíthető app: a manifest a saját linkkel indul (start_url), így a kezdőképernyőről megnyitva is
// a saját tervét látja. Csak az /app oldalakon van jelen, a nyilvános oldalt nem érinti.
function useInstallMeta(code: string | null) {
  useEffect(() => {
    const origin = window.location.origin;
    const manifest = {
      name: 'TrainingBoost edzésnapló',
      short_name: 'Edzésnapló',
      start_url: code ? `${origin}/app/t/${code}` : `${origin}/app`,
      scope: `${origin}/app`,
      display: 'standalone',
      background_color: '#ffffff',
      theme_color: '#0f2a47',
      icons: [
        { src: `${origin}/app-icon-192.png`, sizes: '192x192', type: 'image/png' },
        { src: `${origin}/app-icon-512.png`, sizes: '512x512', type: 'image/png' },
      ],
    };
    const added: HTMLElement[] = [];
    const add = (tag: 'link' | 'meta', attrs: Record<string, string>) => {
      const el = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      document.head.appendChild(el);
      added.push(el);
    };
    // A manifest csak akkor kerül az oldalra, ha már ismerjük a kódot. Az iPhone az elsőként látott manifestet
    // jegyzi meg: ha betöltés közben (kód nélkül) bekerülne, a „Főképernyőhöz adás” a kód nélküli /app címet
    // mentené el, és az ikonról nem a saját terv nyílna meg.
    if (code) add('link', { rel: 'manifest', href: `data:application/manifest+json,${encodeURIComponent(JSON.stringify(manifest))}` });
    add('link', { rel: 'apple-touch-icon', href: '/app-apple-touch-icon.png' });
    add('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
    add('meta', { name: 'mobile-web-app-capable', content: 'yes' });
    add('meta', { name: 'apple-mobile-web-app-title', content: 'Edzésnapló' });
    add('meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' });
    return () => added.forEach((el) => el.remove());
  }, [code]);
}

function HeaderLink({ to, label, children }: { to: string; label: string; children: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      aria-label={label}
      title={label}
      className={({ isActive }) =>
        `flex size-10 items-center justify-center rounded-[10px] ${isActive ? 'bg-app-mint text-app-ink' : 'text-app-navy/70'}`
      }
    >
      {children}
    </NavLink>
  );
}

/** Net nélküli állapot jelzése: a rögzítés így is megy, a kapcsolat visszatérésekor elküldjük. */
function OfflineBar() {
  const { offline, pending, syncNow, status } = useSession();
  if (status !== 'ready' || (!offline && pending === 0)) return null;
  return (
    <div role="status" className="border-b border-app-navy/15 bg-app-mint/60 text-app-ink">
      <div className="mx-auto flex max-w-md items-center gap-2 px-4 py-2 text-sm">
        <CloudOff className="size-4 shrink-0" aria-hidden />
        <span className="flex-1">
          {offline ? 'Nincs kapcsolat. ' : ''}
          {pending > 0
            ? `${pending} módosítás a telefonon vár, a net visszatérésekor elküldöm.`
            : 'A legutóbbi mentett állapotot látod, a rögzítés így is működik.'}
        </span>
        {pending > 0 && (
          <button type="button" onClick={syncNow} className="rounded-[8px] px-2 py-1 font-semibold underline">
            Küldés
          </button>
        )}
      </div>
    </div>
  );
}

/** A mintaterv jelzése: mi ez, hová kerül az adat, és hogyan kérhet saját tervet. */
function DemoBar() {
  const { code } = useSession();
  if (code !== DEMO_CODE) return null;
  return (
    <div data-demo-bar className="border-b border-app-navy/15 bg-app-mint text-app-ink">
      <div className="mx-auto flex max-w-md items-center gap-3 px-4 py-2 text-xs">
        <span className="flex-1">
          <span className="block font-semibold">Ez egy mintaterv</span>
          Amit beírsz, csak ezen a telefonon marad.
        </span>
        <Link to="/edzesterv#apply" className="rounded-[8px] bg-app-ink px-3 py-2 font-semibold text-white" onClick={closeDemoTab}>
          Sajátot kérek
        </Link>
      </div>
    </div>
  );
}

/**
 * „Edzés folyamatban” sáv: ha van elkezdett, le nem zárt mai edzés, és nem annak az oldalán vagyunk,
 * alul egy keskeny sáv visz vissza. Amíg számláló fut, az ő sávja látszik (az is visszavisz).
 */
function InProgressBar() {
  const { plan, logs, status } = useSession();
  const { active } = useRestTimer();
  const { pathname } = useLocation();
  if (status !== 'ready' || !plan || active) return null;
  const today = todayIso();
  const running = logs
    .filter((l) => isInProgress(l, today))
    .sort((a, b) => {
      const t = (l: typeof a) => Math.max(l.started_at ? Date.parse(l.started_at) : 0, lastSetAt(l)?.getTime() ?? 0);
      return t(b) - t(a);
    })[0];
  if (!running) return null;
  const day = plan.days.find((d) => d.id === running.plan_day_id);
  if (!day) return null;
  const href = `/app/d/${day.week}/${day.day}`;
  if (pathname === href) return null;
  // A legutóbb rögzített gyakorlathoz görgessen vissza
  const lastRow = [...running.sets].sort((a, b) => a.logged_at.localeCompare(b.logged_at)).at(-1)?.day_exercise_id;
  return (
    <Link
      to={lastRow ? `${href}?sor=${lastRow}` : href}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-app-teal/40 bg-app-mint/95 px-4 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 text-app-ink backdrop-blur print:hidden"
    >
      <span className="mx-auto flex max-w-md items-center gap-3">
        <Clock className="size-5 shrink-0" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs">Edzés folyamatban</span>
          <span className="block truncate font-semibold">{day.title ?? `${day.week}. hét, ${day.day}. edzés`}</span>
        </span>
        <span className="inline-flex items-center text-sm font-semibold">
          Vissza <ChevronRight className="size-4" />
        </span>
      </span>
    </Link>
  );
}

function Frame() {
  const { dark } = usePrefs();
  const { status, code } = useSession();
  const { pathname } = useLocation();
  useInstallMeta(code);
  useMilestoneToasts();
  // Új oldalra lépve a lap tetejéről induljunk (különben pl. a hosszú edzésnapról a részletekre lépve
  // az új oldal is legörgetve nyílna meg).
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  // /app/print/:week: fejléc és keskeny oszlop nélkül, hogy a nyomtatás A4-es oldalakat adjon.
  // A nyomtatás mindig világos (papírra készül).
  const printView = useMatch('/app/print/:week') !== null;
  if (printView) {
    return (
      <div className="min-h-screen bg-white text-app-navy">
        <Gate bare />
      </div>
    );
  }
  return (
    <div className={`min-h-screen bg-white text-app-navy ${dark ? 'app-dark dark' : ''}`}>
      <RestTimerProvider>
        <header className="sticky top-0 z-30 border-b border-app-navy/15 bg-white/95 backdrop-blur">
          <div className="mx-auto flex h-14 max-w-md items-center justify-between px-4">
            <Link to="/app" className="text-base font-bold tracking-tight">
              Training<span className="text-app-teal">Boost</span>
            </Link>
            <nav className="flex items-center gap-1" aria-label="Fő menü">
              {status === 'ready' && (
                <>
                  <HeaderLink to="/app/program" label="Program áttekintése">
                    <ClipboardList className="size-5" />
                  </HeaderLink>
                  <HeaderLink to="/app/naptar" label="Naptár">
                    <CalendarDays className="size-5" />
                  </HeaderLink>
                  <HeaderLink to="/app/haladas" label="Haladás">
                    <TrendingUp className="size-5" />
                  </HeaderLink>
                  <HeaderLink to="/app/sugo" label="Hogyan használd">
                    <CircleHelp className="size-5" />
                  </HeaderLink>
                </>
              )}
              <HeaderLink to="/app/settings" label="Beállítások">
                <Settings className="size-5" />
              </HeaderLink>
            </nav>
          </div>
          <OfflineBar />
          <DemoBar />
        </header>
        <main className="mx-auto max-w-md px-4 pb-28 pt-6">
          <Gate />
        </main>
        <InProgressBar />
      </RestTimerProvider>
    </div>
  );
}

/**
 * Net nélküli működés: a service worker eltárolja az app fájljait (csak éles buildben).
 * Ha egy új kiadás után a régi lapon egy képernyő fájlja már nem létezik, egyszer újratöltjük az oldalt.
 */
function useOfflineSupport() {
  useEffect(() => {
    if (import.meta.env.PROD && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/app-sw.js', { scope: '/app' }).catch(() => {
        /* nem baj: net nélkül ilyenkor nem nyílik meg, de minden más működik */
      });
    }
    const onPreloadError = (e: Event) => {
      try {
        if (sessionStorage.getItem('tb_reloaded_for_update')) return;
        sessionStorage.setItem('tb_reloaded_for_update', '1');
      } catch {
        return;
      }
      e.preventDefault();
      window.location.reload();
    };
    window.addEventListener('vite:preloadError', onPreloadError);
    const clear = window.setTimeout(() => {
      try {
        sessionStorage.removeItem('tb_reloaded_for_update');
      } catch {
        /* nincs tároló */
      }
    }, 10_000);
    return () => {
      window.removeEventListener('vite:preloadError', onPreloadError);
      window.clearTimeout(clear);
    };
  }, []);
}

export default function AppShell() {
  useAppHead();
  useOfflineSupport();
  return (
    <SessionProvider>
      <PrefsProvider>
        <Frame />
      </PrefsProvider>
    </SessionProvider>
  );
}
