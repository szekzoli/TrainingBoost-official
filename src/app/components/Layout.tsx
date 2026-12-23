import { Menu, X, Instagram, Mail, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { openConsentSettings } from '../../lib/consent';
import { CookieBanner } from './CookieBanner';
import { isLive, PAGE_META } from '../data/page-meta';

const nav = [
  { to: "/", label: "Főoldal" },
  { to: "/morning-boost", label: "Morning Boost" },
  { to: "/personal-training", label: "Személyi edzés" },
  { to: "/heti-boost", label: "Heti Boost" },
  { to: "/core-boost", label: "Core Boost" },
  { to: "/contact", label: "Kapcsolat" },
].filter((n) => isLive(n.to));

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // A végén álló „/” nélkül (a tárhely az aloldalakat „/heti-boost/” alakban is kiszolgálhatja)
  const pathname = location.pathname.length > 1 ? location.pathname.replace(/\/+$/, '') : location.pathname;
  const isActive = (path: string) => pathname === path;

  useEffect(() => {
    const meta = PAGE_META[pathname];
    document.title = meta?.title ?? 'Az oldal nem található — Training Boost';
    // A leírást a keresők és a megosztások használják; az alapértéket az index.html adja.
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta?.description ?? PAGE_META['/'].description);
  }, [pathname]);

  useEffect(() => {
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if (target) {
      target.scrollIntoView({ behavior: 'auto' });
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  return (
    // overflow-x-clip: a díszítő háttérfoltok ne tegyék oldalra görgethetővé az oldalt (a sticky fejlécet nem zavarja)
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4">
          <Link to="/" className="shrink-0 font-display text-lg font-bold tracking-tight">
            Training <span className="bg-gradient-accent bg-clip-text text-transparent">Boost</span> — Székely Zoli
          </Link>
          <nav className="hidden items-center gap-5 whitespace-nowrap xl:flex">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={cn(
                  "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                  isActive(n.to) && "text-foreground"
                )}
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/morning-boost#apply"
              className="rounded-full bg-gradient-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-soft)] transition hover:shadow-[var(--shadow-glow)]"
            >
              Jelentkezem
            </Link>
          </nav>
          <button
            className="xl:hidden"
            aria-label="Menü"
            aria-expanded={open}
            aria-controls="mobil-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        <div
          className={cn(
            "border-t border-border bg-background xl:hidden",
            open ? "block" : "hidden",
          )}
        >
          <nav id="mobil-menu" className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-md px-2 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground",
                  isActive(n.to) && "text-foreground bg-secondary"
                )}
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/morning-boost#apply"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-gradient-accent px-4 py-2.5 text-center text-sm font-semibold text-accent-foreground shadow-[var(--shadow-soft)]"
            >
              Jelentkezem
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border bg-secondary/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
          <div>
            <div className="font-display text-lg font-bold">
              Training <span className="bg-gradient-accent bg-clip-text text-transparent">Boost</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Székely Zoli, személyi edző<br />
              Erő, mobilitás, stabilitás.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Oldalak</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/morning-boost" className="hover:text-foreground">Morning Boost</Link></li>
              <li><Link to="/personal-training" className="hover:text-foreground">Személyi edzés</Link></li>
              {isLive('/heti-boost') && <li><Link to="/heti-boost" className="hover:text-foreground">Heti Boost</Link></li>}
              {isLive('/core-boost') && <li><Link to="/core-boost" className="hover:text-foreground">Core Boost</Link></li>}
              {isLive('/mai-meglepetes') && <li><Link to="/mai-meglepetes" className="hover:text-foreground">Mai meglepetés</Link></li>}
              {isLive('/otthoni-edzesek') && <li><Link to="/otthoni-edzesek" className="hover:text-foreground">Otthoni edzések</Link></li>}
              <li><Link to="/outdoor-training" className="hover:text-foreground">Kültéri edzés</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Kapcsolat</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Kapcsolat</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+36305630283" className="hover:text-foreground">
                  +36 30 563 0283
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:szekely.zoltan92@gmail.com" className="hover:text-foreground">
                  szekely.zoltan92@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="h-4 w-4" />
                <a
                  href="https://www.instagram.com/szekelyzoli_trainer/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground"
                >
                  @szekelyzoli_trainer
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Székely Zoltán. Minden jog fenntartva.</p>
          <p className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1">
            <Link to="/adatkezeles" className="hover:text-foreground">
              Adatkezelési tájékoztató
            </Link>
            <Link to="/adatkezeles#impresszum" className="hover:text-foreground">
              Impresszum
            </Link>
            <button type="button" onClick={openConsentSettings} className="hover:text-foreground">
              Süti-beállítások
            </button>
          </p>
        </div>
      </footer>
      <CookieBanner />
    </div>
  );
}
