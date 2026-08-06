import {
  HeartPulse,
  ShieldCheck,
  Sparkles,
  HandHeart,
  Target,
  Eye,
  ArrowRight,
  BadgeCheck,
  Phone,
} from "lucide-react";
import Reveal from "../components/Reveal";
import { IMAGES, SITE, type PageKey } from "../data/site";

interface PageProps {
  onNavigate: (page: PageKey) => void;
}

const VALUES = [
  {
    icon: HeartPulse,
    title: "Compassion First",
    text: "Every animal that walks, hops or flies through our doors is treated with patience, gentleness and love.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity & Honesty",
    text: "We recommend only what your pet truly needs — with transparent pricing and honest advice, always.",
  },
  {
    icon: Sparkles,
    title: "Clinical Excellence",
    text: "We hold ourselves to the highest medical standards, continually learning and improving our practice.",
  },
  {
    icon: HandHeart,
    title: "Community Care",
    text: "From adoption to owner education, we're committed to healthier, happier pets across Lagos.",
  },
];

const TRUST_POINTS = [
  "Licensed, experienced veterinary doctor on every case",
  "Clear communication — we explain every diagnosis and option",
  "Honest, affordable pricing with no hidden charges",
  "On-site laboratory for fast, accurate diagnosis",
  "Home visits and emergency ambulatory response",
  "Genuine follow-up care after every treatment",
];

export default function About({ onNavigate }: PageProps) {
  return (
    <>
      {/* Header */}
      <section className="bg-soft pt-32 lg:pt-40">
        <div className="mx-auto max-w-7xl px-6 pb-16 lg:pb-20">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              About Us
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Caring for Lagos&apos; Pets,{" "}
              <span className="text-primary">One Family at a Time</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/65">
              Saxons Veterinary Clinic &amp; Pet Stores is a full-service
              veterinary practice and pet store in Egbeda, Lagos — built on
              compassion, clinical excellence and the belief that every pet
              deserves world-class care.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Our Story
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Born from a Love for Animals
            </h2>
            <p className="mt-5 leading-relaxed text-ink/65">
              Saxons Veterinary Clinic began with a simple observation: pet
              owners in Lagos deserved a clinic where professional medicine
              meets genuine warmth. Too many families had to choose between
              quality care and affordability — Dr. Solomon C. Ihedi set out to
              offer both.
            </p>
            <p className="mt-4 leading-relaxed text-ink/65">
              From our home on Okunola Road in Egbeda, we've grown into a
              trusted destination for examinations and treatment, laboratory
              testing, ambulatory home visits, pet adoption, quality pet
              accessories and professional fumigation. Today, hundreds of
              families across Lagos trust Saxons with the health of their
              beloved companions.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-soft p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white">
                  <Target className="h-5.5 w-5.5" />
                </span>
                <h3 className="mt-4 font-extrabold text-ink">Our Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  To deliver compassionate, affordable and professional
                  veterinary care that keeps pets healthy and families happy.
                </p>
              </div>
              <div className="rounded-3xl bg-soft p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white">
                  <Eye className="h-5.5 w-5.5" />
                </span>
                <h3 className="mt-4 font-extrabold text-ink">Our Vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  To be the most trusted veterinary practice in Lagos — the
                  standard for pet healthcare in Nigeria.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120} className="grid gap-5">
            <img
              src={IMAGES.dogVetCheck}
              alt="Veterinarian checking a dog with a stethoscope at a pet hospital in Lagos"
              className="aspect-[16/10] w-full rounded-3xl object-cover shadow-xl"
              loading="lazy"
            />
            <div className="grid grid-cols-2 gap-5">
              <img
                src={IMAGES.kittenCare}
                alt="Kitten receiving veterinary care at a cat clinic in Lagos"
                className="aspect-square w-full rounded-3xl object-cover shadow-lg"
                loading="lazy"
              />
              <img
                src={IMAGES.parrot}
                alt="Pet bird — we care for birds at our veterinary clinic in Egbeda"
                className="aspect-square w-full rounded-3xl object-cover shadow-lg"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Meet Dr Solomon */}
      <section className="bg-soft py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="relative">
            <div className="absolute -inset-3 -z-10 rounded-[2.5rem] bg-primary/10 [transform:rotate(2deg)]" />
            <img
              src={IMAGES.doctor}
              alt="Dr. Solomon C. Ihedi, lead veterinarian at Saxons Veterinary Clinic Lagos"
              className="aspect-[4/4.5] w-full rounded-[2rem] object-cover shadow-2xl"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Meet Your Veterinarian
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Dr. Solomon C. Ihedi
            </h2>
            <p className="mt-2 font-bold text-primary">
              Founder &amp; Lead Veterinarian, DVM
            </p>
            <p className="mt-5 leading-relaxed text-ink/65">
              Dr. Ihedi has dedicated his career to animal health and welfare.
              A Doctor of Veterinary Medicine with more than a decade of
              hands-on clinical experience, he has treated everything from
              tiny kittens and parrots to large-breed dogs and farm livestock
              across Lagos State.
            </p>
            <p className="mt-4 leading-relaxed text-ink/65">
              Known for his calm manner and clear explanations, Dr. Ihedi
              believes an informed owner is a pet's best medicine. He takes
              time with every consultation, answering questions and equipping
              families with the knowledge to keep their animals thriving
              between visits.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {[
                "Small Animal Medicine",
                "Avian Care",
                "Surgery & Treatment",
                "Preventive Medicine",
                "Livestock Consultancy",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white px-4 py-2 text-xs font-bold text-ink/70 shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
            <button
              onClick={() => onNavigate("book")}
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:bg-primary-dark"
            >
              Book a Visit with Dr. Ihedi
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Our Values
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              The Principles Behind Our Practice
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={(i % 4) * 90}>
                <div className="h-full rounded-3xl border border-ink/6 bg-soft p-7 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-xl">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-extrabold text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why owners trust us */}
      <section className="bg-soft py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <Reveal>
            <img
              src={IMAGES.happyOwner}
              alt="Happy pet owner with dogs — trusted veterinary services Nigeria"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-2xl"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Why Pet Owners Trust Us
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Trust Is Earned, Visit After Visit
            </h2>
            <ul className="mt-7 space-y-4">
              {TRUST_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-soft">
                    <BadgeCheck className="h-4 w-4 text-primary" />
                  </span>
                  <span className="font-semibold text-ink/75">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate("book")}
                className="rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:bg-primary-dark"
              >
                Book Appointment
              </button>
              <a
                href={`tel:${SITE.phoneRaw}`}
                className="flex items-center gap-2 rounded-full border-2 border-ink/10 bg-white px-7 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
