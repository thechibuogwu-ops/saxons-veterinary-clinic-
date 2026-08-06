import { useEffect, useState } from "react";
import { Menu, X, Phone, PawPrint } from "lucide-react";
import { NAV_LINKS, SITE, type PageKey } from "../data/site";
import { cn } from "../utils/cn";

interface NavbarProps {
  page: PageKey;
  onNavigate: (page: PageKey) => void;
}

export default function Navbar({ page, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (key: PageKey) => {
    setOpen(false);
    onNavigate(key);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 shadow-[0_4px_24px_rgba(34,34,34,0.08)] backdrop-blur"
          : "bg-white/80 backdrop-blur",
      )}
    >
      {/* Top strip */}
      <div className="hidden bg-ink text-white lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs">
          <p className="text-white/80">
            37, Powerline, Okunola Road, Egbeda, Lagos, Nigeria
          </p>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${SITE.email}`}
              className="text-white/80 transition hover:text-white"
            >
              {SITE.email}
            </a>
            <a
              href={`tel:${SITE.phoneRaw}`}
              className="font-semibold text-white transition hover:text-primary"
            >
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:py-4">
        <button
          onClick={() => go("home")}
          className="flex items-center gap-2.5 text-left"
          aria-label="Saxons Veterinary Clinic home"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
            <PawPrint className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-[17px] font-extrabold tracking-tight text-ink">
              Saxons Veterinary
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              Clinic &amp; Pet Stores
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.key}
              onClick={() => go(link.key)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition",
                page === link.key
                  ? "bg-primary-soft text-primary"
                  : "text-ink/70 hover:bg-soft hover:text-ink",
              )}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${SITE.phoneRaw}`}
            className="flex items-center gap-2 rounded-full border border-ink/10 px-4 py-2.5 text-sm font-bold text-ink transition hover:border-primary hover:text-primary"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <button
            onClick={() => go("book")}
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:bg-primary-dark"
          >
            Book Appointment
          </button>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-soft text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden border-t border-ink/5 bg-white transition-all duration-300 lg:hidden",
          open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-4">
          {NAV_LINKS.map((link) => (
            <button
              key={link.key}
              onClick={() => go(link.key)}
              className={cn(
                "rounded-xl px-4 py-3 text-left text-[15px] font-semibold transition",
                page === link.key
                  ? "bg-primary-soft text-primary"
                  : "text-ink/75 hover:bg-soft",
              )}
            >
              {link.label}
            </button>
          ))}
          <a
            href={`tel:${SITE.phoneRaw}`}
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3 text-[15px] font-bold text-white"
          >
            <Phone className="h-4 w-4" /> Call {SITE.phoneDisplay}
          </a>
        </nav>
      </div>
    </header>
  );
}
