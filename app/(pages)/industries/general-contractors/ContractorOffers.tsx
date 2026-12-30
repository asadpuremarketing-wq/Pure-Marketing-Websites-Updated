"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle, Phone } from "lucide-react";
import FAQSection from "@/components/sections/FAQSection";
import BrandMark from "@/components/ui/BrandMark";
import { HoneypotField, spamFields, useFormStartedAt } from "@/components/ui/SpamGuard";
import { trackLead } from "@/lib/analytics";
import { CONTRACTOR_FAQS, OFFERS, QUALIFICATION_CRITERIA, TARGET_DISCLAIMER } from "./offers-data";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

const H2 = "text-[36px] md:text-[50px] font-bold leading-[1.02]";
const INPUT =
  "w-full bg-white border border-[#ddd] rounded-xl px-4 py-3.5 text-base text-[#080808] focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all";
const LABEL = "text-sm text-[#333] font-medium block mb-2";

type OfferKey = keyof typeof OFFERS;

const TRADES = [
  "General contracting / renovations",
  "Roofing",
  "Exterior & siding",
  "Windows & doors",
  "Kitchens & bathrooms",
  "Basements",
  "Decks, fences & landscaping",
  "HVAC",
  "Plumbing",
  "Electrical",
  "Painting",
  "Other",
];

function scrollToForm(offer: OfferKey) {
  document.getElementById(`inquiry-${OFFERS[offer].id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ------------------------------------------------------------------ offers */

function OffersSection() {
  const a = OFFERS.appointments;
  const m = OFFERS.monthly;
  return (
    <section id="offers" className="bg-[#f4f3f1] py-24 md:py-28 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-14">
          <motion.div {...fadeUp(0)}>
            <p className="eyebrow mb-4">Two ways to work with us</p>
            <h2 className={`${H2} text-[#0d0d0d]`}>
              Qualified in-home estimates.
              <br />
              <span className="text-[#E62222]">Pick how you pay.</span>
            </h2>
          </motion.div>
          <motion.p {...fadeUp(0.1)} className="text-[16px] text-[#555] leading-relaxed max-w-[440px] md:pb-2">
            Both programs put qualified homeowners on your calendar. Pay per attended appointment with no monthly fee, or
            invest a fixed amount each month in a full acquisition program you own.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Offer 1 */}
          <motion.article {...fadeUp(0)} className="bg-white border border-[#dedede] rounded-xl p-7 sm:p-9 flex flex-col">
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#E62222] mb-3">Offer 1 · Pay for results</p>
            <h3 className="text-[26px] font-bold text-[#0d0d0d] leading-tight">{a.name}</h3>
            <div className="mt-6 flex items-baseline gap-3 flex-wrap">
              <span className="font-display text-[56px] leading-none font-bold text-[#0d0d0d]">{a.price}</span>
              <span className="text-[15px] text-[#555] max-w-[220px] leading-snug">{a.priceUnit}</span>
            </div>
            <p className="mt-5 text-[15px] text-[#555] leading-relaxed">{a.summary}</p>

            <p className="mt-7 text-[12px] font-bold uppercase tracking-[0.14em] text-[#999]">Includes</p>
            <ul className="mt-3 space-y-2.5">
              {a.includes.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] text-[#222]">
                  <Check className="w-4 h-4 mt-1 text-[#E62222] flex-shrink-0" /> {t}
                </li>
              ))}
            </ul>

            <p className="mt-7 text-[12px] font-bold uppercase tracking-[0.14em] text-[#999]">Terms</p>
            <ul className="mt-3 space-y-2.5 mb-8">
              {a.terms.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] text-[#222]">
                  <CheckCircle className="w-4 h-4 mt-1 text-[#0d0d0d] flex-shrink-0" /> {t}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => scrollToForm("appointments")}
              className="mt-auto inline-flex items-center justify-center gap-2 bg-[#E62222] text-white rounded-md px-6 py-4 font-semibold text-[15px] hover:bg-[#C41C1C] transition-colors"
            >
              {a.cta} <ArrowRight className="w-4 h-4" />
            </button>
          </motion.article>

          {/* Offer 2 */}
          <motion.article {...fadeUp(0.08)} className="relative overflow-hidden bg-[#0b0b0b] text-white rounded-xl p-7 sm:p-9 flex flex-col">
            <BrandMark className="absolute -right-16 -top-20 w-[260px] text-white/[0.04] pointer-events-none" />
            <p className="relative text-[12px] font-bold uppercase tracking-[0.16em] text-[#E62222] mb-3">Offer 2 · Predictable monthly program</p>
            <h3 className="relative text-[26px] font-bold leading-tight text-white">{m.name}</h3>
            <div className="relative mt-6 flex items-baseline gap-3 flex-wrap">
              <span className="font-display text-[56px] leading-none font-bold">{m.price}</span>
              <span className="text-[15px] text-white/65 max-w-[220px] leading-snug">{m.priceUnit}</span>
            </div>
            <ul className="relative mt-4 flex flex-col sm:flex-row gap-x-5 gap-y-1 text-[14px] text-white/70">
              {m.breakdown.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className="relative mt-5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-[15px] font-semibold">
              {m.target}
              <span className="block mt-1 text-[12.5px] font-normal text-white/55">Performance objective, not a guarantee.</span>
            </p>
            <p className="relative mt-5 text-[15px] text-white/65 leading-relaxed">{m.summary}</p>

            <p className="relative mt-7 text-[12px] font-bold uppercase tracking-[0.14em] text-white/45">Includes</p>
            <ul className="relative mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {m.includes.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] text-white/90">
                  <Check className="w-4 h-4 mt-1 text-[#E62222] flex-shrink-0" /> {t}
                </li>
              ))}
            </ul>
            <p className="relative mt-6 mb-8 text-[14px] text-white/70 border-l-2 border-[#E62222] pl-3">{m.ownership}</p>

            <button
              type="button"
              onClick={() => scrollToForm("monthly")}
              className="relative mt-auto inline-flex items-center justify-center gap-2 bg-white text-[#0d0d0d] rounded-md px-6 py-4 font-semibold text-[15px] hover:bg-white/90 transition-colors"
            >
              {m.cta} <ArrowRight className="w-4 h-4" />
            </button>
          </motion.article>
        </div>

        <p className="mt-6 text-[13px] text-[#777]">All prices in Canadian dollars. {TARGET_DISCLAIMER}</p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- comparison */

const COMPARE: { label: string; a: string; m: string }[] = [
  { label: "How you pay", a: "$250 CAD per qualified, attended in-home estimate", m: "$1,200 CAD per month, all-in" },
  { label: "Management fee", a: "None", m: "$500 CAD per month" },
  { label: "Advertising budget", a: "None, advertising is included", m: "$700 CAD per month" },
  { label: "Appointment volume", a: "Pay for each qualified appointment that's attended", m: "Target of 5–6 qualified, attended estimates per month" },
  { label: "No-shows", a: "Never charged", m: "Don't count toward the target" },
  { label: "Also included", a: "Qualification, scheduling, confirmations and reminders", m: "Ad creative, follow-ups, CRM, booking calendar, revenue tracking" },
  { label: "A good fit if", a: "You want zero fixed costs and to pay only for results", m: "You want a steady monthly pipeline and marketing you own" },
];

function ComparisonSection() {
  return (
    <section className="bg-white py-24 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div {...fadeUp(0)} className="mb-12 max-w-[680px]">
          <p className="eyebrow mb-4">Side by side</p>
          <h2 className={`${H2} text-[#0d0d0d]`}>Which program fits your business?</h2>
        </motion.div>

        {/* Desktop table */}
        <motion.div {...fadeUp(0.05)} className="hidden md:block border-t-2 border-[#0d0d0d]">
          <div className="grid grid-cols-[0.8fr_1.1fr_1.1fr] gap-x-8 py-4 border-b border-[#dedede]">
            <span />
            <span className="text-[17px] font-bold text-[#0d0d0d]">{OFFERS.appointments.name}</span>
            <span className="text-[17px] font-bold text-[#0d0d0d]">{OFFERS.monthly.name}</span>
          </div>
          {COMPARE.map((r) => (
            <div key={r.label} className="grid grid-cols-[0.8fr_1.1fr_1.1fr] gap-x-8 py-4 border-b border-[#dedede] text-[15px]">
              <span className="font-semibold text-[#0d0d0d]">{r.label}</span>
              <span className="text-[#444]">{r.a}</span>
              <span className="text-[#444]">{r.m}</span>
            </div>
          ))}
        </motion.div>

        {/* Mobile: stacked */}
        <div className="md:hidden border-t-2 border-[#0d0d0d]">
          {COMPARE.map((r) => (
            <div key={r.label} className="py-4 border-b border-[#dedede]">
              <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#999] mb-2">{r.label}</p>
              <p className="text-[15px] text-[#222]"><span className="font-semibold">Pay per appointment:</span> {r.a}</p>
              <p className="text-[15px] text-[#222] mt-1"><span className="font-semibold">Monthly:</span> {r.m}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- qualification */

function QualificationSection() {
  return (
    <section className="bg-[#0b0b0b] text-white py-24 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-14">
          <motion.div {...fadeUp(0)}>
            <p className="eyebrow mb-4">Our standard</p>
            <h2 className={`${H2} text-white`}>What counts as a qualified appointment.</h2>
          </motion.div>
          <motion.p {...fadeUp(0.1)} className="text-[16px] text-white/60 leading-relaxed max-w-[440px] md:pb-2">
            Every appointment must meet all six criteria. This is what you pay for on the per-appointment program, and what
            counts toward the monthly target.
          </motion.p>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
          {QUALIFICATION_CRITERIA.map((c, i) => (
            <motion.li key={c.title} {...fadeUp((i % 3) * 0.06)} className="border-t border-white/15 pt-6 pb-8">
              <span className="block font-display text-[15px] font-bold text-[#E62222] tabular-nums mb-3">0{i + 1}</span>
              <h3 className="text-[20px] font-bold text-white mb-2">{c.title}</h3>
              <p className="text-[15px] text-white/60 leading-relaxed">{c.desc}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- forms */

function OfferInquiryForm({ offer }: { offer: OfferKey }) {
  const o = OFFERS[offer];
  const startedAt = useFormStartedAt();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const idp = `${o.id}-`;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");
    const form = e.currentTarget;
    const v = (name: string) => ((form.elements.namedItem(name) as HTMLInputElement | null)?.value ?? "").trim();
    const details = [
      `Program: ${o.name}`,
      v("company") && `Company: ${v("company")}`,
      `Service area: ${v("area")}`,
      v("services") && `Services they want appointments for: ${v("services")}`,
      offer === "appointments" && v("capacity") && `Appointments they can handle per month: ${v("capacity")}`,
      offer === "monthly" && v("start") && `Wants to start: ${v("start")}`,
      v("notes") && `Notes: ${v("notes")}`,
    ]
      .filter(Boolean)
      .join("\n");
    const data = {
      name: v("name"),
      email: v("email"),
      phone: v("phone"),
      industry: v("trade"),
      service: o.formValue,
      message: details,
      strategyCall: true,
      ...spamFields(form, startedAt.current),
    };
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) {
        trackLead(`contractors_${o.id}`, o.formValue);
        setStatus("success");
        form.reset();
      } else {
        const body = await res.json().catch(() => ({}));
        setError(body.error || "Something went wrong. Please call us at 647-951-2786.");
        setStatus("error");
      }
    } catch {
      setError("Something went wrong. Please call us at 647-951-2786.");
      setStatus("error");
    }
  }

  return (
    <motion.div
      {...fadeUp(offer === "monthly" ? 0.08 : 0)}
      id={`inquiry-${o.id}`}
      className="scroll-mt-24 bg-white border border-[#dedede] rounded-xl p-6 sm:p-8 relative overflow-hidden"
    >
      <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#E62222] mb-2">
        {offer === "appointments" ? `${o.price} per qualified appointment` : `${o.price} CAD / month`}
      </p>
      <h3 className="text-[24px] font-bold text-[#0d0d0d] mb-6">{o.name}</h3>

      {status === "success" ? (
        <div className="py-10 text-center">
          <div className="w-14 h-14 mx-auto bg-accent-primary rounded-full flex items-center justify-center mb-4">
            <Check className="w-7 h-7 text-white" />
          </div>
          <p className="text-[20px] font-bold text-[#0d0d0d]">Thanks, we&apos;ve got it.</p>
          <p className="mt-2 text-[15px] text-[#555]">We&apos;ll reach out to confirm your service area and next steps.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <HoneypotField />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${idp}name`} className={LABEL}>Your name</label>
              <input id={`${idp}name`} name="name" required autoComplete="name" className={INPUT} />
            </div>
            <div>
              <label htmlFor={`${idp}company`} className={LABEL}>Company name</label>
              <input id={`${idp}company`} name="company" autoComplete="organization" className={INPUT} />
            </div>
            <div>
              <label htmlFor={`${idp}phone`} className={LABEL}>Phone</label>
              <input id={`${idp}phone`} name="phone" type="tel" required autoComplete="tel" className={INPUT} />
            </div>
            <div>
              <label htmlFor={`${idp}email`} className={LABEL}>Email</label>
              <input id={`${idp}email`} name="email" type="email" required autoComplete="email" className={INPUT} />
            </div>
            <div>
              <label htmlFor={`${idp}trade`} className={LABEL}>Your trade</label>
              <select id={`${idp}trade`} name="trade" required defaultValue="" className={`${INPUT} appearance-none`}>
                <option value="" disabled>Select your trade</option>
                {TRADES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${idp}area`} className={LABEL}>Service area</label>
              <input id={`${idp}area`} name="area" required placeholder="e.g. Hamilton, Burlington, Oakville" className={INPUT} />
            </div>
          </div>
          <div>
            <label htmlFor={`${idp}services`} className={LABEL}>Services you want appointments for</label>
            <input id={`${idp}services`} name="services" placeholder="e.g. Kitchen renovations, basement finishing" className={INPUT} />
          </div>
          {offer === "appointments" ? (
            <div>
              <label htmlFor={`${idp}capacity`} className={LABEL}>How many estimates can you take per month?</label>
              <select id={`${idp}capacity`} name="capacity" defaultValue="" className={`${INPUT} appearance-none`}>
                <option value="">Select</option>
                <option>1–4</option>
                <option>5–9</option>
                <option>10–19</option>
                <option>20+</option>
              </select>
            </div>
          ) : (
            <div>
              <label htmlFor={`${idp}start`} className={LABEL}>When would you like to start?</label>
              <select id={`${idp}start`} name="start" defaultValue="" className={`${INPUT} appearance-none`}>
                <option value="">Select</option>
                <option>As soon as possible</option>
                <option>Within a month</option>
                <option>In 1–3 months</option>
                <option>Just exploring</option>
              </select>
            </div>
          )}
          <div>
            <label htmlFor={`${idp}notes`} className={LABEL}>Anything else? (optional)</label>
            <textarea id={`${idp}notes`} name="notes" rows={3} className={`${INPUT} resize-none`} placeholder="Typical project size, budget range you want, current marketing…" />
          </div>
          {status === "error" && <p className="text-sm text-red-700">{error}</p>}
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full inline-flex items-center justify-center gap-2 bg-accent-primary text-white rounded-md px-6 py-4 font-semibold text-base hover:bg-accent-hover transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {status === "submitting" ? "Sending…" : o.cta} {status !== "submitting" && <ArrowRight className="w-4 h-4" />}
          </button>
          <p className="text-xs text-[#999] text-center">No obligation. We&apos;ll confirm your service area and fit before anything starts.</p>
        </form>
      )}
    </motion.div>
  );
}

function InquirySection() {
  return (
    <section id="inquiry" className="bg-[#f4f3f1] py-24 md:py-28 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-12">
          <motion.div {...fadeUp(0)}>
            <p className="eyebrow mb-4">Get started</p>
            <h2 className={`${H2} text-[#0d0d0d]`}>Tell us about your business.</h2>
          </motion.div>
          <motion.div {...fadeUp(0.1)} className="text-[16px] text-[#555] leading-relaxed max-w-[440px] md:pb-2">
            <p>Choose the program you&apos;re interested in. We&apos;ll confirm your service area and fit, then walk you through next steps.</p>
            <a href="tel:+16479512786" className="mt-3 inline-flex items-center gap-2 font-semibold text-[#0d0d0d] hover:text-[#E62222]">
              <Phone className="w-4 h-4" /> Prefer to talk? 647-951-2786
            </a>
          </motion.div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <OfferInquiryForm offer="appointments" />
          <OfferInquiryForm offer="monthly" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ export */

export default function ContractorOffers() {
  return (
    <>
      <OffersSection />
      <ComparisonSection />
      <QualificationSection />
      <InquirySection />
      <FAQSection faqs={CONTRACTOR_FAQS} label="Contractor programs" heading="Questions about the two programs" />
    </>
  );
}
