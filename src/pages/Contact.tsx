import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  CalendarCheck,
} from "lucide-react";
import Reveal from "../components/Reveal";
import { SITE, type PageKey } from "../data/site";

interface PageProps {
  onNavigate: (page: PageKey) => void;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className}>
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.594 4.466 1.72 6.412L3.2 28.8l6.564-1.686a12.74 12.74 0 0 0 6.24 1.606h.006c7.058 0 12.798-5.74 12.798-12.8s-5.74-12.72-12.804-12.72zm0 23.36h-.004a10.6 10.6 0 0 1-5.404-1.48l-.388-.23-3.896 1 1.04-3.79-.254-.39a10.55 10.55 0 0 1-1.634-5.67c0-5.86 4.78-10.64 10.644-10.64 2.842 0 5.512 1.11 7.52 3.118a10.57 10.57 0 0 1 3.114 7.526c0 5.862-4.878 10.556-10.738 10.556zm5.83-7.95c-.32-.16-1.888-.932-2.18-1.038-.292-.108-.506-.16-.718.16-.212.32-.824 1.038-1.01 1.25-.186.214-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.586-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.374.48-.56.16-.186.212-.32.32-.532.106-.214.052-.4-.028-.56-.08-.16-.718-1.732-.984-2.372-.26-.622-.522-.538-.718-.548l-.612-.01c-.212 0-.558.08-.85.4-.292.32-1.116 1.09-1.116 2.66s1.142 3.086 1.302 3.3c.16.212 2.248 3.432 5.446 4.812.762.328 1.356.524 1.82.672.764.242 1.46.208 2.01.126.612-.09 1.888-.772 2.154-1.518.266-.746.266-1.386.186-1.518-.078-.134-.292-.214-.612-.374z" />
    </svg>
  );
}

const CONTACT_CARDS = [
  {
    icon: Phone,
    title: "Call Us",
    lines: [SITE.phoneDisplay],
    action: { label: "Call Now", href: `tel:${SITE.phoneRaw}` },
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: [SITE.email],
    action: { label: "Send Email", href: `mailto:${SITE.email}` },
  },
  {
    icon: MapPin,
    title: "Visit the Clinic",
    lines: [
      "37, Powerline Opposite CAC Lion of Judah,",
      "Okunola Road, Egbeda, Lagos, Nigeria",
    ],
    action: {
      label: "Get Directions",
      href: "https://www.google.com/maps/search/?api=1&query=Okunola+Road+Egbeda+Lagos+Nigeria",
    },
  },
];

export default function Contact({ onNavigate }: PageProps) {
  return (
    <>
      <section className="bg-soft pt-32 lg:pt-40">
        <div className="mx-auto max-w-7xl px-6 pb-16 lg:pb-20">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Contact Us
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              We&apos;re Here for You{" "}
              <span className="text-primary">&amp; Your Pet</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/65">
              Questions, emergencies, or just want to say hello? Reach us by
              phone, WhatsApp, email — or stop by the clinic in Egbeda, Lagos.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          {/* Contact cards */}
          <div className="grid gap-6 md:grid-cols-3">
            {CONTACT_CARDS.map((card, i) => (
              <Reveal key={card.title} delay={i * 100}>
                <div className="flex h-full flex-col rounded-3xl border border-ink/6 bg-soft p-8 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-xl">
                  <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-primary-soft p-3 text-primary">
                    <card.icon className="h-6.5 w-6.5" />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">
                    {card.lines.map((l) => (
                      <span key={l} className="block break-words">
                        {l}
                      </span>
                    ))}
                  </p>
                  <a
                    href={card.action.href}
                    target={
                      card.action.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                  >
                    {card.action.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Map + info */}
          <div className="mt-16 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] border border-ink/8 shadow-xl">
                <iframe
                  title="Saxons Veterinary Clinic location — Okunola Road, Egbeda, Lagos"
                  src={SITE.mapEmbed}
                  className="h-[420px] w-full lg:h-full lg:min-h-[520px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>

            <Reveal delay={140} className="space-y-6">
              {/* Hours */}
              <div className="rounded-[2rem] bg-ink p-8 text-white">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white">
                    <Clock className="h-5.5 w-5.5" />
                  </span>
                  <h3 className="text-lg font-extrabold">Opening Hours</h3>
                </div>
                <ul className="mt-6 space-y-3 text-sm">
                  {[
                    ["Monday – Friday", "8:00am – 7:00pm"],
                    ["Saturday", "8:00am – 7:00pm"],
                    ["Sunday", "12:00pm – 5:00pm"],
                  ].map(([day, time]) => (
                    <li
                      key={day}
                      className="flex items-center justify-between border-b border-white/10 pb-3"
                    >
                      <span className="text-white/70">{day}</span>
                      <span className="font-bold">{time}</span>
                    </li>
                  ))}
                  <li className="flex items-center justify-between pt-1">
                    <span className="text-white/70">Emergencies</span>
                    <span className="font-bold text-primary">
                      Call Anytime
                    </span>
                  </li>
                </ul>
              </div>

              {/* WhatsApp */}
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-[2rem] bg-[#25D366] p-7 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20">
                  <WhatsAppIcon className="h-8 w-8" />
                </span>
                <span>
                  <span className="block text-lg font-extrabold">
                    Chat with Us on WhatsApp
                  </span>
                  <span className="block text-sm text-white/85">
                    Fastest way to reach us — we reply quickly
                  </span>
                </span>
                <ArrowUpRight className="ml-auto h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              {/* Book */}
              <button
                onClick={() => onNavigate("book")}
                className="group flex w-full items-center gap-4 rounded-[2rem] bg-primary p-7 text-left text-white shadow-lg shadow-primary/30 transition hover:-translate-y-1 hover:bg-primary-dark hover:shadow-2xl"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20">
                  <CalendarCheck className="h-7 w-7" />
                </span>
                <span>
                  <span className="block text-lg font-extrabold">
                    Book an Appointment
                  </span>
                  <span className="block text-sm text-white/85">
                    Reserve a slot online in under a minute
                  </span>
                </span>
                <ArrowUpRight className="ml-auto h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>

              {/* Socials */}
              <div className="rounded-[2rem] border border-ink/8 bg-soft p-7">
                <h3 className="font-extrabold text-ink">Follow Us</h3>
                <p className="mt-1 text-sm text-ink/55">
                  Pet tips, adoption updates and clinic news.
                </p>
                <div className="mt-4 space-y-2.5 text-sm font-bold">
                  <a
                    href={SITE.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-primary hover:underline"
                  >
                    Instagram — {SITE.instagramHandle}
                  </a>
                  <a
                    href={SITE.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-primary hover:underline"
                  >
                    Facebook — {SITE.facebookName}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
