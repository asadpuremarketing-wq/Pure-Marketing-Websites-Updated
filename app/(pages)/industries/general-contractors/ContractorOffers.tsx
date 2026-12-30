"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle, Phone } from "lucide-react";
import FAQSection from "@/components/sections/FAQSection";
import BrandMark from "@/components/ui/BrandMark";
import { HoneypotField, spamFields, useFormStartedAt } from "@/components/ui/SpamGuard";
import { trackLead } from "@/lib/analytics";
import {
  CONTRACTOR_FAQS,
  OFFERS,
  OFFER_ORDER,
  QUALIFICATION_CRITERIA,
  TARGET_DISCLAIMER,
  type Offer,
  type OfferKey,
} from "./offers-data";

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
const SELECT_EVENT = "contractor-offer-select";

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

/** Selects the package in the inquiry section, then scrolls to the form. */
function chooseOffer(offer: OfferKey) {
  window.dispatchEvent(new CustomEvent<OfferKey>(SELECT_EVENT, { detail: offer }));
  document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ------------------------------------------------------------------ offers */

function GroupLabel({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="border-t-2 border-[#0d0d0d] pt-3 mb-5 lg:min-h-[78px]">
      <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#0d0d0d]">{title}</p>
      <p className="mt-1 text-[14px] text-[#666] leading-snug">{desc}</p>
    </div>
  );
}

function OfferCard({ offer, delay = 0 }: { offer: Offer; delay?: number }) {
  const dark = Boolean(offer.highlight);
  const muted = dark ? "text-white/65" : "text-[#555]";
  const heading = dark ? "text-white" : "text-[#0d0d0d]";
  const listText = dark ? "text-white/90" : "text-[#222]";
  const sub = dark ? "text-white/45" : "text-[#999]";
  const line = dark ? "border-white/15" : "border-[#e6e6e6]";

  return (
    <motion.article
      {...fadeUp(delay)}
      className={`relative overflow-hidden rounded-xl p-7 sm:p-8 flex flex-col flex-1 ${
        dark ? "bg-[#0b0b0b] text-white" : "bg-white border border-[#dedede]"
      }`}
    >
      {dark && <BrandMark className="absolute -right-16 -top-20 w-[240px] text-white/[0.04] pointer-events-none" />}

      <div className="relative flex items-start justify-between gap-3 mb-3">
        <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#E62222]">
          {offer.option}
        </p>
        {offer.highlight && (
          <span className="flex-shrink-0 rounded-full bg-[#E62222] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
            {offer.highlight}
          </span>
        )}
      </div>
      <h3 className={`relative text-[24px] font-bold leading-tight ${heading}`}>{offer.name}</h3>

      <div className="relative mt-5 flex items-baseline gap-3 flex-wrap">
        <span className={`font-display text-[52px] leading-none font-bold ${heading}`}>{offer.price}</span>
        <span className={`text-[14px] max-w-[200px] leading-snug ${muted}`}>{offer.priceUnit}</span>
      </div>

      {offer.breakdown && (
        <dl className={`relative mt-5 border-y ${line} divide-y ${dark ? "divide-white/15" : "divide-[#e6e6e6]"}`}>
          {offer.breakdown.map((b) => (
            <div key={b.label} className="flex items-baseline justify-between gap-4 py-2.5 text-[14px]">
              <dt className={muted}>{b.label}</dt>
              <dd className={`font-semibold text-right ${heading}`}>{b.amount}</dd>
            </div>
          ))}
        </dl>
      )}

      {offer.target && (
        <p
          className={`relative mt-5 rounded-lg border px-4 py-3 text-[14.5px] font-semibold leading-snug ${
            dark ? "border-white/15 bg-white/[0.04] text-white" : "border-[#dedede] bg-[#f7f6f4] text-[#0d0d0d]"
          }`}
        >
          {offer.target}
          <span className={`block mt-1 text-[12.5px] font-normal ${dark ? "text-white/55" : "text-[#777]"}`}>
            Performance objective, not a guarantee.
          </span>
        </p>
      )}

      <p className={`relative mt-5 text-[15px] leading-relaxed ${muted}`}>{offer.summary}</p>

      <p className={`relative mt-6 text-[12px] font-bold uppercase tracking-[0.14em] ${sub}`}>Includes</p>
      {offer.includesIntro && <p className={`relative mt-2 text-[14.5px] font-semibold ${heading}`}>{offer.includesIntro}</p>}
      <ul className="relative mt-3 space-y-2.5">
        {offer.includes.map((t) => (
          <li key={t} className={`flex gap-3 text-[15px] ${listText}`}>
            <Check className="w-4 h-4 mt-1 text-[#E62222] flex-shrink-0" /> {t}
          </li>
        ))}
      </ul>

      {offer.terms && (
        <>
          <p className={`relative mt-6 text-[12px] font-bold uppercase tracking-[0.14em] ${sub}`}>Terms</p>
          <ul className="relative mt-3 space-y-2.5">
            {offer.terms.map((t) => (
              <li key={t} className={`flex gap-3 text-[15px] ${listText}`}>
                <CheckCircle className={`w-4 h-4 mt-1 flex-shrink-0 ${heading}`} /> {t}
              </li>
            ))}
          </ul>
        </>
      )}

      {offer.note && (
        <p className={`relative mt-6 text-[14px] border-l-2 border-[#E62222] pl-3 ${dark ? "text-white/70" : "text-[#555]"}`}>
          {offer.note}
        </p>
      )}

      <div className="relative mt-auto pt-8">
      <button
        type="button"
        onClick={() => chooseOffer(offer.key)}
        className={`w-full inline-flex items-center justify-center gap-2 rounded-md px-6 py-4 font-semibold text-[15px] transition-colors ${
          dark ? "bg-white text-[#0d0d0d] hover:bg-white/90" : "bg-[#E62222] text-white hover:bg-[#C41C1C]"
        }`}
      >
        {offer.cta} <ArrowRight className="w-4 h-4" />
      </button>
      </div>
    </motion.article>
  );
}

function OffersSection() {
  return (
    <section id="offers" className="bg-[#f4f3f1] py-24 md:py-28 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-14">
          <motion.div {...fadeUp(0)}>
            <p className="eyebrow mb-4">Three ways to work with us</p>
            <h2 className={`${H2} text-[#0d0d0d]`}>
              Qualified in-home estimates.
              <br />
              <span className="text-[#E62222]">Pick how you pay.</span>
            </h2>
          </motion.div>
          <motion.p {...fadeUp(0.1)} className="text-[16px] text-[#555] leading-relaxed max-w-[440px] md:pb-2">
            Pay only for attended, qualified appointments with no monthly fee, or invest a fixed amount each month in an
            acquisition program you own. The two monthly programs share the same advertising budget and differ in how much
            campaign management is included.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-6 gap-y-12 items-stretch">
          <div className="flex flex-col">
            <GroupLabel title="Pay per result" desc="No monthly fee. Advertising is included in the per-appointment price." />
            <OfferCard offer={OFFERS.appointments} />
          </div>
          <div className="lg:col-span-2 flex flex-col">
            <GroupLabel
              title="Monthly programs"
              desc="A fixed monthly management fee plus a separate $700 CAD/month advertising budget, run on accounts you own."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
              <div className="flex flex-col">
                <OfferCard offer={OFFERS.monthly} delay={0.06} />
              </div>
              <div className="flex flex-col">
                <OfferCard offer={OFFERS.premium} delay={0.12} />
              </div>
            </div>
          </div>
        </div>

        <p className="mt-8 text-[13px] text-[#777]">All prices in Canadian dollars. {TARGET_DISCLAIMER}</p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- comparison */

const COMPARE: { label: string; values: Record<OfferKey, string> }[] = [
  { label: "Program type", values: { appointments: "Pay per result", monthly: "Monthly program", premium: "Monthly program" } },
  {
    label: "How you pay",
    values: {
      appointments: "$250 CAD per qualified, attended in-home estimate",
      monthly: "$1,200 CAD per month total",
      premium: "$1,700 CAD per month total",
    },
  },
  { label: "Management fee", values: { appointments: "None", monthly: "$500 CAD per month", premium: "$1,000 CAD per month" } },
  {
    label: "Advertising budget",
    values: { appointments: "None, advertising is included", monthly: "$700 CAD per month", premium: "$700 CAD per month" },
  },
  {
    label: "Appointment volume",
    values: {
      appointments: "Pay for each qualified appointment that's attended",
      monthly: "Target of 5–6 qualified, attended estimates per month",
      premium: "Customized monthly target, agreed with you",
    },
  },
  {
    label: "No-shows",
    values: { appointments: "Never charged", monthly: "Don't count toward the target", premium: "Don't count toward the target" },
  },
  {
    label: "Campaign management",
    values: {
      appointments: "Advertising, qualification, scheduling, confirmations and reminders",
      monthly: "Strategy, ad creative, optimization, follow-ups, CRM and booking calendar",
      premium: "More comprehensive management, creative testing and optimization",
    },
  },
  {
    label: "Services & areas",
    values: {
      appointments: "The services and area you agree on with us",
      monthly: "The services and area you agree on with us",
      premium: "Support for multiple services or service areas where appropriate",
    },
  },
  {
    label: "Reporting",
    values: {
      appointments: "Attended appointments on your calendar",
      monthly: "Performance and revenue tracking",
      premium: "More detailed performance monitoring and reporting",
    },
  },
  {
    label: "A good fit if",
    values: {
      appointments: "You want zero fixed costs and to pay only for results",
      monthly: "You want a steady monthly pipeline and marketing you own",
      premium: "You need more extensive campaigns, or cover several services or areas",
    },
  },
];

function ComparisonSection() {
  return (
    <section className="bg-white py-24 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div {...fadeUp(0)} className="mb-12 max-w-[680px]">
          <p className="eyebrow mb-4">Side by side</p>
          <h2 className={`${H2} text-[#0d0d0d]`}>Which option fits your business?</h2>
        </motion.div>

        {/* Desktop table */}
        <motion.div {...fadeUp(0.05)} className="hidden lg:block border-t-2 border-[#0d0d0d]">
          <div className="grid grid-cols-[0.7fr_1fr_1fr_1fr] gap-x-8 py-4 border-b border-[#dedede]">
            <span />
            {OFFER_ORDER.map((k) => (
              <span key={k}>
                <span className="block text-[12px] font-bold uppercase tracking-[0.14em] text-[#E62222]">{OFFERS[k].option}</span>
                <span className="block text-[17px] font-bold text-[#0d0d0d] leading-snug">{OFFERS[k].name}</span>
              </span>
            ))}
          </div>
          {COMPARE.map((r) => (
            <div key={r.label} className="grid grid-cols-[0.7fr_1fr_1fr_1fr] gap-x-8 py-4 border-b border-[#dedede] text-[15px]">
              <span className="font-semibold text-[#0d0d0d]">{r.label}</span>
              {OFFER_ORDER.map((k) => (
                <span key={k} className="text-[#444]">{r.values[k]}</span>
              ))}
            </div>
          ))}
        </motion.div>

        {/* Mobile and tablet: stacked */}
        <div className="lg:hidden border-t-2 border-[#0d0d0d]">
          {COMPARE.map((r) => (
            <div key={r.label} className="py-4 border-b border-[#dedede]">
              <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#999] mb-2">{r.label}</p>
              {OFFER_ORDER.map((k, i) => (
                <p key={k} className={`text-[15px] text-[#222] ${i ? "mt-1" : ""}`}>
                  <span className="font-semibold">{OFFERS[k].shortName}:</span> {r.values[k]}
                </p>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-6 text-[13px] text-[#777]">All prices in Canadian dollars. {TARGET_DISCLAIMER}</p>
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
            Every appointment must meet all six criteria. This is what you pay for on the per-appointment option, and what
            counts toward the target on both monthly programs.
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

function SelectField({ id, name, label, options }: { id: string; name: string; label: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={id} className={LABEL}>{label}</label>
      <select id={id} name={name} defaultValue="" className={`${INPUT} appearance-none`}>
        <option value="">Select</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

const START_OPTIONS = ["As soon as possible", "Within a month", "In 1–3 months", "Just exploring"];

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
      `Package: ${o.name}`,
      `Pricing: ${o.priceLine}`,
      v("company") && `Company: ${v("company")}`,
      `Service area: ${v("area")}`,
      v("services") && `Services they want appointments for: ${v("services")}`,
      v("capacity") && `Appointments they can handle per month: ${v("capacity")}`,
      v("coverage") && `Services / service areas to cover: ${v("coverage")}`,
      v("start") && `Wants to start: ${v("start")}`,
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
    <div id={`inquiry-${o.id}`} className="bg-white border border-[#dedede] rounded-xl p-6 sm:p-8">
      <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#E62222] mb-2">
        {o.option} · {o.priceLine}
      </p>
      <h3 className="text-[24px] font-bold text-[#0d0d0d] mb-6">{o.name}</h3>

      {status === "success" ? (
        <div className="py-10 text-center" role="status">
          <div className="w-14 h-14 mx-auto bg-accent-primary rounded-full flex items-center justify-center mb-4">
            <Check className="w-7 h-7 text-white" />
          </div>
          <p className="text-[20px] font-bold text-[#0d0d0d]">Thanks, we&apos;ve got it.</p>
          <p className="mt-2 text-[15px] text-[#555]">
            Your inquiry about the {o.name} is in. We&apos;ll reach out to confirm your service area and next steps.
          </p>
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
          {offer === "appointments" && (
            <SelectField id={`${idp}capacity`} name="capacity" label="How many estimates can you take per month?" options={["1–4", "5–9", "10–19", "20+"]} />
          )}
          {offer === "premium" && (
            <SelectField
              id={`${idp}coverage`}
              name="coverage"
              label="What do you want campaigns to cover?"
              options={["One service in one area", "Several services", "Several service areas", "Several services and service areas"]}
            />
          )}
          {offer !== "appointments" && (
            <SelectField id={`${idp}start`} name="start" label="When would you like to start?" options={START_OPTIONS} />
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
    </div>
  );
}

function InquirySection() {
  const [selected, setSelected] = useState<OfferKey>("appointments");

  useEffect(() => {
    const onSelect = (e: Event) => setSelected((e as CustomEvent<OfferKey>).detail);
    window.addEventListener(SELECT_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_EVENT, onSelect);
  }, []);

  return (
    <section id="inquiry" className="bg-[#f4f3f1] py-24 md:py-28 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-12">
          <motion.div {...fadeUp(0)}>
            <p className="eyebrow mb-4">Get started</p>
            <h2 className={`${H2} text-[#0d0d0d]`}>Tell us about your business.</h2>
          </motion.div>
          <motion.div {...fadeUp(0.1)} className="text-[16px] text-[#555] leading-relaxed max-w-[440px] md:pb-2">
            <p>Choose the option you&apos;re interested in. We&apos;ll confirm your service area and fit, then walk you through next steps.</p>
            <a href="tel:+16479512786" className="mt-3 inline-flex items-center gap-2 font-semibold text-[#0d0d0d] hover:text-[#E62222]">
              <Phone className="w-4 h-4" /> Prefer to talk? 647-951-2786
            </a>
          </motion.div>
        </div>

        <div id="inquiry-form" className="scroll-mt-24 max-w-[900px] mx-auto">
          <div role="radiogroup" aria-label="Choose a package" className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {OFFER_ORDER.map((k) => {
              const o = OFFERS[k];
              const active = k === selected;
              return (
                <button
                  key={k}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelected(k)}
                  className={`text-left rounded-xl border-2 px-4 py-3.5 transition-colors ${
                    active ? "border-[#E62222] bg-white" : "border-[#dedede] bg-white/60 hover:border-[#bbb]"
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E62222]">{o.option}</span>
                    <span
                      aria-hidden
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${active ? "border-[#E62222]" : "border-[#ccc]"}`}
                    >
                      {active && <span className="w-2 h-2 rounded-full bg-[#E62222]" />}
                    </span>
                  </span>
                  <span className="mt-1 block text-[15px] font-bold text-[#0d0d0d] leading-snug">{o.name}</span>
                  <span className="mt-0.5 block text-[13px] text-[#666]">
                    {o.price} CAD {k === "appointments" ? "per appointment" : "per month"}
                  </span>
                </button>
              );
            })}
          </div>
          <OfferInquiryForm key={selected} offer={selected} />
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
      <FAQSection faqs={CONTRACTOR_FAQS} label="Contractor programs" heading="Questions about the three options" />
    </>
  );
}
