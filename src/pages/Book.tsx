import { useState, type FormEvent } from "react";
import {
  CalendarCheck,
  Phone,
  Clock,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Send,
} from "lucide-react";
import Reveal from "../components/Reveal";
import { SITE } from "../data/site";

const PET_TYPES = [
  "Dog",
  "Cat",
  "Bird",
  "Rabbit",
  "Livestock / Poultry",
  "Other",
];

const TIMES = [
  "8:00 AM – 10:00 AM",
  "10:00 AM – 12:00 PM",
  "12:00 PM – 2:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 7:00 PM",
];

const REASONS = [
  "General Check-up / Examination",
  "Vaccination",
  "Illness / Treatment",
  "Laboratory Test",
  "Home Visit (Ambulatory)",
  "Consultancy / Advice",
  "Pet Adoption Enquiry",
  "Fumigation Service",
  "Other",
];

const inputCls =
  "w-full rounded-xl border border-ink/12 bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-ink/35 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10";

const labelCls = "mb-1.5 block text-sm font-bold text-ink";

export default function Book() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    owner: "",
    phone: "",
    email: "",
    petName: "",
    petType: "Dog",
    breed: "",
    date: "",
    time: TIMES[0],
    reason: REASONS[0],
    notes: "",
  });

  const update =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      "🐾 *New Appointment Request — Saxons Veterinary Clinic*",
      "",
      `*Owner:* ${form.owner}`,
      `*Phone:* ${form.phone}`,
      `*Email:* ${form.email || "—"}`,
      `*Pet Name:* ${form.petName}`,
      `*Pet Type:* ${form.petType}`,
      `*Breed:* ${form.breed || "—"}`,
      `*Preferred Date:* ${form.date}`,
      `*Preferred Time:* ${form.time}`,
      `*Reason:* ${form.reason}`,
      form.notes ? `*Notes:* ${form.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/2348165033275?text=${encodeURIComponent(message)}`,
      "_blank",
    );
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <section className="bg-soft pt-32 lg:pt-40">
        <div className="mx-auto max-w-7xl px-6 pb-16 lg:pb-20">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Book Appointment
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Schedule a Visit for{" "}
              <span className="text-primary">Your Pet</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/65">
              Fill in the form below and we&apos;ll confirm your appointment
              promptly via phone or WhatsApp. For emergencies, please call us
              directly.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.5fr_1fr]">
          {/* Form */}
          <Reveal>
            {submitted ? (
              <div className="rounded-[2rem] border border-ink/8 bg-soft p-10 text-center shadow-sm sm:p-14">
                <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle2 className="h-10 w-10 text-green-600" />
                </span>
                <h2 className="mt-6 text-2xl font-extrabold text-ink sm:text-3xl">
                  Request Sent Successfully!
                </h2>
                <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink/60">
                  Thank you, {form.owner.split(" ")[0] || "friend"}! Your
                  appointment request has been prepared on WhatsApp. We&apos;ll
                  confirm your slot shortly. Need urgent help? Call us now.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <a
                    href={`tel:${SITE.phoneRaw}`}
                    className="flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark"
                  >
                    <Phone className="h-4 w-4" /> {SITE.phoneDisplay}
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="rounded-full border-2 border-ink/10 px-7 py-3.5 text-sm font-bold text-ink transition hover:border-primary hover:text-primary"
                  >
                    Book Another Appointment
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-[2rem] border border-ink/8 bg-white p-7 shadow-[0_10px_50px_rgba(34,34,34,0.07)] sm:p-10"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                    <CalendarCheck className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 className="text-xl font-extrabold text-ink">
                      Appointment Details
                    </h2>
                    <p className="text-sm text-ink/50">
                      All fields marked * are required
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelCls} htmlFor="owner">
                      Owner Name *
                    </label>
                    <input
                      id="owner"
                      required
                      value={form.owner}
                      onChange={update("owner")}
                      placeholder="e.g. Adaeze Okafor"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="phone">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      required
                      type="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      placeholder="e.g. 0816 000 0000"
                      className={inputCls}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls} htmlFor="email">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={update("email")}
                      placeholder="you@example.com"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="petName">
                      Pet Name *
                    </label>
                    <input
                      id="petName"
                      required
                      value={form.petName}
                      onChange={update("petName")}
                      placeholder="e.g. Rex"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="petType">
                      Pet Type *
                    </label>
                    <select
                      id="petType"
                      value={form.petType}
                      onChange={update("petType")}
                      className={inputCls}
                    >
                      {PET_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="breed">
                      Breed
                    </label>
                    <input
                      id="breed"
                      value={form.breed}
                      onChange={update("breed")}
                      placeholder="e.g. German Shepherd"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="date">
                      Preferred Date *
                    </label>
                    <input
                      id="date"
                      required
                      type="date"
                      value={form.date}
                      onChange={update("date")}
                      min={new Date().toISOString().split("T")[0]}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="time">
                      Preferred Time *
                    </label>
                    <select
                      id="time"
                      value={form.time}
                      onChange={update("time")}
                      className={inputCls}
                    >
                      {TIMES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="reason">
                      Reason for Visit *
                    </label>
                    <select
                      id="reason"
                      value={form.reason}
                      onChange={update("reason")}
                      className={inputCls}
                    >
                      {REASONS.map((r) => (
                        <option key={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls} htmlFor="notes">
                      Additional Notes
                    </label>
                    <textarea
                      id="notes"
                      rows={4}
                      value={form.notes}
                      onChange={update("notes")}
                      placeholder="Tell us anything else we should know about your pet's condition…"
                      className={inputCls}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="group mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-[15px] font-bold text-white shadow-xl shadow-primary/30 transition hover:-translate-y-0.5 hover:bg-primary-dark sm:w-auto"
                >
                  <Send className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
                  Submit Appointment Request
                </button>
                <p className="mt-4 text-xs leading-relaxed text-ink/45">
                  Submitting opens WhatsApp with your request pre-filled — just
                  press send and we&apos;ll confirm your appointment quickly.
                </p>
              </form>
            )}
          </Reveal>

          {/* Sidebar */}
          <Reveal delay={140} className="space-y-6">
            <div className="rounded-[2rem] bg-ink p-8 text-white">
              <h3 className="text-lg font-extrabold">Clinic Information</h3>
              <ul className="mt-5 space-y-4 text-sm text-white/75">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary" />
                  {SITE.address}
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary" />
                  <a href={`tel:${SITE.phoneRaw}`} className="hover:text-white">
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary" />
                  <span>
                    Mon – Sat: 8:00am – 7:00pm
                    <br />
                    Sunday: 12:00pm – 5:00pm
                  </span>
                </li>
              </ul>
              <a
                href={`tel:${SITE.phoneRaw}`}
                className="mt-6 flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-primary-dark"
              >
                <Phone className="h-4 w-4" /> Call the Clinic
              </a>
            </div>

            <div className="rounded-[2rem] border border-ink/8 bg-soft p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-ink">
                What Happens Next?
              </h3>
              <ol className="mt-4 space-y-3.5 text-sm leading-relaxed text-ink/65">
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-white">
                    1
                  </span>
                  Submit your request — it takes less than a minute.
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-white">
                    2
                  </span>
                  We confirm your slot by phone or WhatsApp.
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-white">
                    3
                  </span>
                  Bring your pet in — or we come to you for home visits.
                </li>
              </ol>
            </div>

            <div className="rounded-[2rem] bg-primary-soft p-8">
              <h3 className="text-lg font-extrabold text-ink">
                🚨 Pet Emergency?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">
                Don&apos;t wait for a form. Call us immediately on{" "}
                <a
                  href={`tel:${SITE.phoneRaw}`}
                  className="font-bold text-primary underline"
                >
                  {SITE.phoneDisplay}
                </a>{" "}
                — our emergency and ambulatory team is ready to help.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
