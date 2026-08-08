import { PawPrint, Phone, Mail, MapPin, Clock } from "lucide-react";
import { NAV_LINKS, SITE, type PageKey } from "../data/site";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

interface FooterProps {
  onNavigate: (page: PageKey) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
              <PawPrint className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="font-extrabold">Saxons Veterinary</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                Clinic &amp; Pet Stores
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Compassionate, professional veterinary care and pet supplies in
            Egbeda, Lagos. Your pet&apos;s health is our priority — every visit,
            every time.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-primary"
            >
              <InstagramIcon className="h-4.5 w-4.5" />
            </a>
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-primary"
            >
              <FacebookIcon className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-white/50">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.key}>
                <button
                  onClick={() => onNavigate(link.key)}
                  className="text-sm text-white/75 transition hover:text-primary"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-white/50">
            Contact
          </h4>
          <ul className="mt-4 space-y-3.5 text-sm text-white/75">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{SITE.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a href={`tel:${SITE.phoneRaw}`} className="hover:text-primary">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a
                href={`mailto:${SITE.email}`}
                className="break-all hover:text-primary"
              >
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-white/50">
            Opening Hours
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            <li className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-primary" />
              Mon – Sat: 8:00am – 7:00pm
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-primary" />
              Sunday: 12:00pm – 5:00pm
            </li>
            <li className="mt-3 rounded-xl bg-white/5 px-4 py-3 text-xs leading-relaxed text-white/60">
              Emergency &amp; ambulatory services available — call us anytime
              your pet needs urgent help.
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Saxons Veterinary Clinic &amp; Pet
            Stores. All rights reserved. Website Developed By {""}
            <a
            href="https://wa.me/2348139537470"
            target="-blank"
            rel="noopener noreferrer"
            className="text-red-400 font-semibold hover:text-white hover:underline transition-colors"
            >
              Faith Chibuogwu
            </a>
          </p>
          <p>
            Veterinary Clinic in Lagos · Egbeda · Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
