import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import Reveal from "../components/Reveal";
import { SERVICES } from "../data/services";
import { SITE, type PageKey } from "../data/site";
import { cn } from "../utils/cn";

interface PageProps {
  onNavigate: (page: PageKey) => void;
}

export default function Services({ onNavigate }: PageProps) {
  return (
    <>
      {/* Header */}
      <section className="bg-soft pt-32 lg:pt-40">
        <div className="mx-auto max-w-7xl px-6 pb-16 lg:pb-20">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Our Services
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Everything Your Pet Needs,{" "}
              <span className="text-primary">Under One Roof</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/65">
              Professional veterinary services in Egbeda, Lagos — from
              examinations and laboratory testing to home visits, adoption,
              pet accessories and fumigation.
            </p>
          </Reveal>

          {/* Quick nav pills */}
          <Reveal delay={120} className="mt-9 flex flex-wrap gap-2.5">
            {SERVICES.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-ink/70 shadow-sm transition hover:-translate-y-0.5 hover:text-primary hover:shadow-md"
              >
                <s.icon className="h-4 w-4 text-primary" />
                {s.title.split(" ").slice(0, 2).join(" ")}
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Service sections */}
      {SERVICES.map((service, i) => {
        const even = i % 2 === 0;
        return (
          <section
            key={service.id}
            id={service.id}
            className={cn(
              "scroll-mt-28 py-16 lg:py-24",
              even ? "bg-white" : "bg-soft",
            )}
          >
            <div
              className={cn(
                "mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16",
              )}
            >
              <Reveal className={cn(!even && "lg:order-2")}>
                <div className="relative">
                  <div
                    className={cn(
                      "absolute -inset-3 -z-10 rounded-[2.5rem]",
                      even
                        ? "bg-soft [transform:rotate(-1.5deg)]"
                        : "bg-primary/10 [transform:rotate(1.5deg)]",
                    )}
                  />
                  <img
                    src={service.image}
                    alt={`${service.title} — Saxons Veterinary Clinic Lagos`}
                    className="aspect-[16/11] w-full rounded-[2rem] object-cover shadow-xl"
                    loading="lazy"
                  />
                  <span className="absolute -top-4 left-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/40">
                    <service.icon className="h-7 w-7" />
                  </span>
                </div>
              </Reveal>

              <Reveal delay={120} className={cn(!even && "lg:order-1")}>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
                  Service {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-[2.3rem] sm:leading-tight">
                  {service.title}
                </h2>
                <p className="mt-4 leading-relaxed text-ink/65">
                  {service.description}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm font-semibold text-ink/75"
                    >
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    onClick={() => onNavigate("book")}
                    className="group flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:bg-primary-dark"
                  >
                    {service.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <a
                    href={`tel:${SITE.phoneRaw}`}
                    className={cn(
                      "flex items-center gap-2 rounded-full border-2 px-7 py-3.5 text-sm font-bold transition hover:-translate-y-0.5",
                      "border-ink/10 bg-white text-ink hover:border-primary hover:text-primary",
                    )}
                  >
                    <Phone className="h-4 w-4" /> Ask a Question
                  </a>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* Bottom CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="rounded-[2.5rem] bg-ink px-8 py-14 text-center sm:px-16">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ready to Give Your Pet the Best Care?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/70">
                Book an appointment online in under a minute, or reach us on
                WhatsApp — we respond fast.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => onNavigate("book")}
                  className="rounded-full bg-primary px-8 py-4 text-[15px] font-bold text-white shadow-lg shadow-primary/40 transition hover:-translate-y-0.5 hover:bg-primary-dark"
                >
                  Book Appointment
                </button>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border-2 border-white/25 px-8 py-4 text-[15px] font-bold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
