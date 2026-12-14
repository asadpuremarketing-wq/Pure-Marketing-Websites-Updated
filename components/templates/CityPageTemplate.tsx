"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Phone, MapPin } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import { CORE_SERVICES } from "@/lib/services";

export interface CityConfig {
  city: string;
  province: string;
  slug: string;
  region: string;
  nearbyAreas: string[];
  localContext: string;
  faq: Array<{ q: string; a: string }>;
}

const SERVICES = CORE_SERVICES.map((s) => ({ name: s.name, href: s.href, desc: s.tagline, flagship: !!s.flagship }));

const INDUSTRIES = [
  "Painters", "Roofers", "Electricians", "Plumbers",
  "HVAC Companies", "Garage Door Companies", "Siding & Exterior Contractors",
  "Landscaping Companies", "General Contractors", "Renovation Companies",
];

const OTHER_LOCATIONS: { name: string; href: string }[] = [
  { name: "Hamilton", href: "/locations/hamilton" },
  { name: "Toronto", href: "/locations/toronto" },
  { name: "Mississauga", href: "/locations/mississauga" },
  { name: "Brampton", href: "/locations/brampton" },
  { name: "Burlington", href: "/locations/burlington" },
  { name: "Oakville", href: "/locations/oakville" },
];

const STATS = [
  { value: "3", label: "Core Services" },
  { value: "CA", label: "Canada-Wide Service" },
  { value: "0", label: "Long-Term Contracts" },
];

const WHY_US = [
  {
    title: "No Contracts",
    desc: "Month-to-month only. Cancel any time. We earn your business every single month through results.",
  },
  {
    title: "Custom Proposals",
    desc: "Every engagement is scoped to your market and goals, and laid out in writing before you commit.",
  },
  {
    title: "Local Business Specialists",
    desc: "We only work with local service businesses. No generic agency playbooks.",
  },
  {
    title: "Full Transparency",
    desc: "Clear reporting on the calls, leads and results each service produces, wherever tracking data is available.",
  },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay },
});

export default function CityPageTemplate({ config }: { config: CityConfig }) {
  const { city, province, region, nearbyAreas, localContext, faq } = config;

  return (
    <div className="flex flex-col min-h-screen">

      <PageHero
        label={`${region}`}
        title={`Marketing & AI Automation Agency in`}
        titleAccent={`${city}, ${province}`}
        subtitle={localContext}
        breadcrumbs={[{ label: "Locations", href: "/locations" }, { label: city }]}
        fadeToColor="#ffffff"
      />

      {/* Stats band */}
      <section className="bg-accent-primary py-5">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={i}
                className={`flex flex-col items-center text-center py-3 ${i < STATS.length - 1 ? "border-r border-white/20" : ""}`}
              >
                <span className="text-[36px] md:text-[42px] font-black text-white leading-none">{s.value}</span>
                <span className="text-xs md:text-sm text-white/75 font-medium mt-1">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div {...fade(0)} className="text-center mb-14">
            <span className="inline-block text-accent-primary text-xs font-bold uppercase tracking-widest border border-accent-primary/20 bg-accent-primary/5 px-4 py-1.5 rounded-full mb-4">
              Services in {city}
            </span>
            <h2 className="text-[30px] md:text-[40px] font-black text-[#080808] leading-tight">
              Everything a {city} Business Needs to Grow
            </h2>
            <p className="text-[#666] text-[16px] mt-4 max-w-[560px] mx-auto">
              Lead generation to bring in customers, social media to build your brand, and AI automation so every call gets answered.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((s, i) => (
              <motion.div key={i} {...fade(i * 0.07)}>
                <Link
                  href={s.href}
                  className="group flex flex-col h-full bg-white border border-[#ebebeb] rounded-2xl p-6 hover:border-accent-primary/40 hover:shadow-lg transition-all duration-200"
                >
                  {s.flagship && (
                    <span className="self-start text-[10px] font-black uppercase tracking-widest text-accent-primary bg-accent-primary/10 border border-accent-primary/20 rounded-full px-3 py-1 mb-3">
                      Flagship Service
                    </span>
                  )}
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-black text-[16px] text-[#080808] group-hover:text-accent-primary transition-colors leading-snug pr-2">{s.name}</h3>
                    <ArrowRight className="w-4 h-4 text-accent-primary opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5" />
                  </div>
                  <p className="text-[14px] text-[#666] leading-relaxed flex-grow">{s.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Pure Marketing */}
      <section className="bg-[#f7f7f7] py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div {...fade(0)} className="text-center mb-14">
            <span className="inline-block text-accent-primary text-xs font-bold uppercase tracking-widest border border-accent-primary/20 bg-accent-primary/5 px-4 py-1.5 rounded-full mb-4">
              Why Pure Marketing
            </span>
            <h2 className="text-[30px] md:text-[40px] font-black text-[#080808] leading-tight">
              The Agency {city} Businesses Trust
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {WHY_US.map((item, i) => (
              <motion.div
                key={i}
                {...fade(i * 0.1)}
                className="bg-white border border-[#e8e8e8] rounded-2xl p-7 flex gap-5"
              >
                <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-accent-primary flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-black text-[16px] text-[#080808] mb-1">{item.title}</h3>
                  <p className="text-[14px] text-[#666] leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-[#111] py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div {...fade(0)} className="text-center mb-12">
            <h2 className="text-[28px] md:text-[36px] font-black text-white leading-tight">
              Industries We Serve in {city}
            </h2>
            <p className="text-white/40 text-[15px] mt-3">
              Also serving {nearbyAreas.join(", ")} and surrounding areas.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {INDUSTRIES.map((industry, i) => (
              <motion.div
                key={i}
                {...fade(i * 0.04)}
                className="bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3 text-center text-[13px] font-semibold text-white/60 hover:border-accent-primary/40 hover:text-white transition-all duration-150"
              >
                {industry}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24">
        <div className="max-w-[800px] mx-auto px-6">
          <motion.div {...fade(0)} className="text-center mb-12">
            <h2 className="text-[28px] md:text-[36px] font-black text-[#080808] leading-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-[#666] text-[15px] mt-3">About digital marketing for {city} businesses.</p>
          </motion.div>

          <div className="space-y-4">
            {faq.map((item, i) => (
              <motion.div
                key={i}
                {...fade(i * 0.08)}
                className="bg-[#f9f9f9] border border-[#ebebeb] rounded-2xl px-7 py-6"
              >
                <h3 className="font-black text-[15px] text-[#080808] mb-2">{item.q}</h3>
                <p className="text-[14px] text-[#555] leading-relaxed">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Locations */}
      <section className="bg-white py-16 border-t border-[#ebebeb]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div {...fade(0)} className="text-center mb-8">
            <span className="text-accent-primary text-xs font-bold uppercase tracking-widest">Other Areas We Serve</span>
            <h2 className="text-[22px] md:text-[26px] font-black text-[#080808] leading-tight mt-3">
              Local Lead Generation Across Ontario
            </h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {OTHER_LOCATIONS.filter((l) => l.name !== city).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#333] border border-[#e0e0e0] rounded-full px-4 py-2 hover:border-accent-primary hover:text-accent-primary transition-colors duration-200"
              >
                {l.name}
                <ArrowRight className="w-3 h-3" />
              </Link>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 text-[13px] font-semibold">
            <Link href="/services" className="text-accent-primary hover:underline">Our Services</Link>
            <span className="text-[#ccc]">·</span>
            <Link href="/results" className="text-accent-primary hover:underline">Client Results</Link>
          </div>
        </div>
      </section>

      {/* Contact strip */}
      <section className="bg-[#f7f7f7] py-12">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-center sm:text-left">
            <div className="flex items-center gap-2 text-[#080808]">
              <MapPin className="w-4 h-4 text-accent-primary flex-shrink-0" />
              <span className="text-[14px] font-semibold">Serving {city} and {region}</span>
            </div>
            <div className="hidden sm:block w-px h-5 bg-[#ddd]" />
            <a href="tel:+16479512786" className="flex items-center gap-2 text-accent-primary font-bold text-[14px] hover:underline">
              <Phone className="w-4 h-4" />
              +1 647-951-2786
            </a>
            <div className="hidden sm:block w-px h-5 bg-[#ddd]" />
            <Link href="/contact" className="text-[14px] font-bold text-accent-primary hover:underline">
              Book a Free Call
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
