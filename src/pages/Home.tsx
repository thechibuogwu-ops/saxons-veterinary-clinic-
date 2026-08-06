import { useState } from "react";
import {
  Phone,
  ArrowRight,
  Award,
  HeartPulse,
  Wallet,
  FlaskConical,
  Siren,
  BookOpenCheck,
  Users,
  Star,
  Quote,
  ChevronDown,
  ShieldCheck,
  Clock,
  PawPrint,
} from "lucide-react";
import Reveal from "../components/Reveal";
import { SERVICES } from "../data/services";
import { IMAGES, SITE, type PageKey } from "../data/site";
import { cn } from "../utils/cn";

interface PageProps {
  onNavigate: (page: PageKey) => void;
}

const WHY_US = [
  {
    icon: Award,
    title: "Experienced Veterinarian",
    text: "Led by Dr. Solomon C. Ihedi, with years of hands-on clinical experience across small and large animals.",
  },
  {
    icon: HeartPulse,
    title: "Compassionate Care",
    text: "We treat every pet like family — with patience, gentleness and genuine love for animals.",
  },
  {
    icon: Wallet,
    title: "Affordable Services",
    text: "Premium veterinary care at honest, transparent prices every pet owner in Lagos can afford.",
  },
  {
    icon: FlaskConical,
    title: "Laboratory Testing",
    text: "On-site diagnostic tests for fast, accurate results — so treatment starts without delay.",
  },
  {
    icon: Siren,
    title: "Emergency Response",
    text: "Rapid ambulatory and emergency services when your pet needs urgent attention.",
  },
  {
    icon: BookOpenCheck,
    title: "Pet Health Education",
    text: "We empower owners with practical knowledge on nutrition, prevention and daily pet care.",
  },
  {
    icon: Users,
    title: "Trusted by Pet Owners",
    text: "Hundreds of happy pets and loyal families across Egbeda and greater Lagos trust Saxons.",
  },
];

const TESTIMONIALS = [
  {
    name: "Adaeze O.",
    role: "Dog mum — Egbeda",
    text: "Dr. Ihedi saved my German Shepherd, Rex, when he suddenly stopped eating. The diagnosis was quick, the treatment worked, and the follow-up calls showed they truly care. I won't take my dogs anywhere else.",
  },
  {
    name: "Tunde A.",
    role: "Cat owner — Ikeja",
    text: "My cat Luna is usually terrified of clinics, but the team at Saxons handled her so gently. Vaccinations were quick, prices were fair, and I even got great advice on her diet. Highly recommended.",
  },
  {
    name: "Mrs. Bello",
    role: "Pet parent — Idimu",
    text: "The home visit service is a lifesaver. The doctor came to our house, treated our two dogs, and fumigated the compound the same week. Professional, punctual and very kind. Five stars!",
  },
  {
    name: "Chinedu E.",
    role: "Dog breeder — Alimosho",
    text: "As a breeder, I rely on Saxons for lab tests, vaccinations and consultancy. Their advice has improved the health of my entire kennel. This is the most reliable vet clinic I've worked with in Lagos.",
  },
];

const FAQS = [
  {
    q: "Do I need an appointment or can I walk in?",
    a: "Walk-ins are welcome, but booking an appointment guarantees you a slot and reduces waiting time. You can book online, call us, or message us on WhatsApp.",
  },
  {
    q: "What animals do you treat?",
    a: "We care for dogs, cats, birds, rabbits and other small companion animals. We also offer consultancy and ambulatory services for livestock and poultry.",
  },
  {
    q: "Do you offer home visits?",
    a: "Yes. Our ambulatory veterinary service covers Egbeda and surrounding areas of Lagos. We come to your home for examinations, vaccinations and emergency care.",
  },
  {
    q: "How much does a consultation cost?",
    a: "Our consultations are very affordable and transparently priced. Contact us by phone or WhatsApp for current rates — no hidden charges, ever.",
  },
  {
    q: "Do you sell pet food and accessories?",
    a: "Yes. Our pet store stocks quality food, treats, collars, leashes, grooming supplies, cages and toys — all vet-approved.",
  },
  {
    q: "Can I adopt a pet from your clinic?",
    a: "Absolutely. We regularly rehome healthy, vaccinated puppies, kittens and adult pets. Visit us or follow our Instagram to see pets currently available for adoption.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/8 bg-white transition-shadow hover:shadow-md">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-bold text-ink">{q}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-primary transition-transform duration-300",
            open && "rotate-180",
          )}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-300",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-5 text-[15px] leading-relaxed text-ink/65">
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Home({ onNavigate }: PageProps) {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-soft pt-28 lg:pt-36">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 lg:grid-cols-2 lg:pb-24">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary">
              <PawPrint className="h-3.5 w-3.5" />
              Veterinary Clinic in Egbeda, Lagos
            </div>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl xl:text-6xl">
              Your Pet&apos;s Health Is{" "}
              <span className="relative text-primary">
                Our Priority
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 9"
                  fill="none"
                >
                  <path
                    d="M2 7C60 2 140 2 198 7"
                    stroke="#D62828"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.35"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/65">
              Professional veterinary care, pet treatment, laboratory services,
              pet accessories, adoption, and more in Lagos.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate("book")}
                className="group flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-[15px] font-bold text-white shadow-xl shadow-primary/30 transition hover:-translate-y-0.5 hover:bg-primary-dark"
              >
                Book Appointment
                <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href={`tel:${SITE.phoneRaw}`}
                className="flex items-center gap-2 rounded-full border-2 border-ink/10 bg-white px-7 py-4 text-[15px] font-bold text-ink transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                <Phone className="h-4.5 w-4.5" />
                Call Now
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-semibold text-ink/60">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" /> Licensed
                Veterinarian
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" /> Open 7 Days a Week
              </span>
              <span className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" /> 5.0
                Rated by Pet Owners
              </span>
            </div>
          </Reveal>

          <Reveal delay={150} className="relative">
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-primary/10 blur-none [transform:rotate(2deg)]" />
              <img
                src={IMAGES.hero}
                alt="Veterinarian examining a dog at Saxons Veterinary Clinic Lagos"
                className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-2xl"
                loading="eager"
              />
              {/* Floating card */}
              <div className="animate-float-slow absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-xl sm:-left-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <HeartPulse className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-ink">
                    Compassionate Care
                  </p>
                  <p className="text-xs text-ink/55">
                    Every pet treated like family
                  </p>
                </div>
              </div>
              <div className="absolute -top-5 right-6 rounded-2xl bg-white px-5 py-3 shadow-xl">
                <p className="text-xl font-extrabold text-primary">1,500+</p>
                <p className="text-xs font-semibold text-ink/55">
                  Happy Pets Treated
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ STATS BAR ============ */}
      <section className="bg-ink">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 text-center sm:grid-cols-4">
          {[
            ["10+", "Years of Experience"],
            ["1,500+", "Pets Treated"],
            ["7", "Core Services"],
            ["24/7", "Emergency Support"],
          ].map(([value, label], i) => (
            <Reveal key={label} delay={i * 80}>
              <p className="text-3xl font-extrabold text-white sm:text-4xl">
                {value}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-white/50">
                {label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ SERVICES PREVIEW ============ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              What We Do
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Complete Care for Your Companion
            </h2>
            <p className="mt-4 text-ink/60">
              From routine check-ups to emergency care, laboratory testing and
              pet supplies — everything your pet needs, all in one place.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SERVICES.map((service, i) => (
              <Reveal key={service.id} delay={(i % 4) * 90}>
                <button
                  onClick={() => onNavigate("services")}
                  className="group flex h-full w-full flex-col rounded-3xl border border-ink/6 bg-soft p-7 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/20 hover:bg-white hover:shadow-[0_20px_50px_rgba(214,40,40,0.12)]"
                >
                  <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-white p-3 text-primary shadow-sm transition group-hover:bg-primary group-hover:text-white">
                    <service.icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold leading-snug text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/60">
                    {service.short}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              </Reveal>
            ))}
            {/* CTA tile */}
            <Reveal delay={270}>
              <button
                onClick={() => onNavigate("book")}
                className="group flex h-full w-full flex-col justify-center rounded-3xl bg-primary p-7 text-left text-white shadow-xl shadow-primary/25 transition-all duration-300 hover:-translate-y-1.5 hover:bg-primary-dark"
              >
                <PawPrint className="h-9 w-9 opacity-80" />
                <h3 className="mt-5 text-xl font-extrabold leading-snug">
                  Not sure what your pet needs?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  Book a consultation and let Dr. Ihedi guide you.
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold">
                  Book Appointment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="bg-soft py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.4fr]">
            <Reveal className="lg:sticky lg:top-32">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
                Why Choose Us
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Care You Can Trust, Prices You Can Afford
              </h2>
              <p className="mt-4 leading-relaxed text-ink/60">
                Pet owners across Lagos choose Saxons because we combine
                professional medical expertise with genuine compassion — and we
                never compromise on either.
              </p>
              <img
                src={IMAGES.catCheckup}
                alt="Veterinarian weighing a kitten during a check-up in Lagos cat clinic"
                className="mt-8 hidden aspect-[4/3] w-full rounded-3xl object-cover shadow-lg lg:block"
                loading="lazy"
              />
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2">
              {WHY_US.map((item, i) => (
                <Reveal key={item.title} delay={(i % 2) * 100}>
                  <div className="h-full rounded-3xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                      <item.icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-extrabold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/60">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ MEET THE VET ============ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <Reveal className="relative order-2 lg:order-1">
            <div className="absolute -inset-3 -z-10 rounded-[2.5rem] bg-soft [transform:rotate(-2deg)]" />
            <img
              src={IMAGES.doctor}
              alt="Dr. Solomon C. Ihedi — veterinarian in Egbeda, Lagos"
              className="aspect-[4/4.3] w-full rounded-[2rem] object-cover shadow-2xl"
              loading="lazy"
            />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 px-6 py-4 shadow-xl backdrop-blur">
              <p className="font-extrabold text-ink">Dr. Solomon C. Ihedi</p>
              <p className="text-sm text-primary">
                Lead Veterinarian, DVM
              </p>
            </div>
          </Reveal>
          <Reveal delay={120} className="order-1 lg:order-2">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Meet the Vet
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              A Doctor Your Pet Will Love
            </h2>
            <p className="mt-5 leading-relaxed text-ink/65">
              Dr. Solomon C. Ihedi is the founder and lead veterinarian of
              Saxons Veterinary Clinic &amp; Pet Stores. With over a decade of
              clinical experience treating dogs, cats, birds and exotic pets
              across Lagos, he is known for his calm, gentle approach — and for
              taking the time to explain every diagnosis clearly.
            </p>
            <p className="mt-4 leading-relaxed text-ink/65">
              His philosophy is simple: every animal deserves the same quality
              of care we would want for our own family. That belief shapes
              everything we do at Saxons, from the first hello at reception to
              follow-up calls after treatment.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Doctor of Veterinary Medicine (DVM)",
                "10+ years of clinical experience",
                "Small animal, avian & livestock expertise",
                "Passionate about pet owner education",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[15px] font-semibold text-ink/75"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-soft">
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <button
              onClick={() => onNavigate("about")}
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-primary"
            >
              More About Us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="bg-soft py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Testimonials
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Loved by Pets, Trusted by Owners
            </h2>
            <p className="mt-4 text-ink/60">
              Don&apos;t just take our word for it — here&apos;s what pet
              parents across Lagos say about Saxons.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={(i % 4) * 90}>
                <figure className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <Quote className="h-8 w-8 text-primary/25" />
                  <div className="mt-3 flex gap-1">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink/70">
                    “{t.text}”
                  </blockquote>
                  <figcaption className="mt-5 border-t border-ink/8 pt-4">
                    <p className="font-extrabold text-ink">{t.name}</p>
                    <p className="text-xs font-semibold text-ink/50">
                      {t.role}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-ink/60">
              Answers to the questions pet owners ask us most.
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-12 space-y-4">
            {FAQS.map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="bg-white pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-primary px-8 py-16 text-center shadow-2xl shadow-primary/30 sm:px-16">
              <PawPrint className="absolute -left-8 -top-8 h-40 w-40 text-white/10 [transform:rotate(-15deg)]" />
              <PawPrint className="absolute -bottom-10 -right-8 h-48 w-48 text-white/10 [transform:rotate(20deg)]" />
              <h2 className="relative text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Need a Vet Today?
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/85">
                Book an appointment now — or call us and speak directly with
                the clinic. Your pet deserves the best care in Lagos.
              </p>
              <div className="relative mt-8 flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => onNavigate("book")}
                  className="rounded-full bg-white px-8 py-4 text-[15px] font-bold text-primary shadow-lg transition hover:-translate-y-0.5 hover:bg-ink hover:text-white"
                >
                  Book an Appointment
                </button>
                <a
                  href={`tel:${SITE.phoneRaw}`}
                  className="flex items-center gap-2 rounded-full border-2 border-white/40 px-8 py-4 text-[15px] font-bold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
                >
                  <Phone className="h-4.5 w-4.5" />
                  {SITE.phoneDisplay}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
