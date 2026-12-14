"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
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

const WHY_US = [
  {
    title: "No contracts",
    desc: "Month-to-month only. Cancel any time. We earn your business every single month through results.",
  },
  {
    title: "Custom proposals",
    desc: "Every engagement is scoped to your market and goals, and laid out in writing before you commit.",
  },
  {
    title: "Local business specialists",
    desc: "We only work with local service businesses. No generic agency playbooks.",
  },
  {
    title: "Full transparency",
    desc: "Clear reporting on the calls, leads and results each service produces, wherever tracking data is available.",
  },
];

const H2 = "text-[36px] md:text-[50px] font-bold leading-[1.02]";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

export default function CityPageTemplate({ config }: { config: CityConfig }) {
  const { city, province, region, nearbyAreas, localContext, faq } = config;

  return (
    <div className="flex flex-col min-h-screen">

      <PageHero
        label={region}
        title="Marketing & AI Automation Agency in"
        titleAccent={`${city}, ${province}`}
        subtitle={localContext}
        breadcrumbs={[{ label: "Locations", href: "/locations" }, { label: city }]}
        actions={
          <>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#E62222] text-white rounded-md px-6 py-3.5 font-semibold text-[15px] hover:bg-[#C41C1C] transition-colors"
            >
              Book a Free Consultation <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+16479512786"
              className="inline-flex items-center gap-2 rounded-md px-5 py-3.5 text-[15px] font-semibold text-white border border-white/20 hover:border-white/60 transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" /> 647-951-2786
            </a>
          </>
        }
      />

      {/* Services */}
      <section className="bg-white py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-14">
            <motion.div {...fade(0)}>
              <p className="eyebrow mb-4">Services in {city}</p>
              <h2 className={`${H2} text-[#0d0d0d]`}>Everything a {city} business needs to grow.</h2>
            </motion.div>
            <motion.p {...fade(0.1)} className="text-[16px] text-[#555] leading-relaxed max-w-[440px] md:pb-2">
              Lead generation to bring in customers, social media to build your brand, and AI automation so every call gets answered.
            </motion.p>
          </div>

          <ol className="border-t border-[#dedede]">
            {CORE_SERVICES.map((s, i) => (
              <motion.li key={s.slug} {...fade(i * 0.06)} className="border-b border-[#dedede]">
                <Link
                  href={s.href}
                  className="group grid grid-cols-[40px_1fr_auto] md:grid-cols-[64px_1fr_1fr_auto] gap-x-4 md:gap-x-8 items-start py-8"
                >
                  <span className="font-display text-[15px] font-bold text-[#E62222] tabular-nums pt-1.5">0{i + 1}</span>
                  <span>
                    <span className="flex flex-wrap items-center gap-3">
                      <h3 className="text-[24px] md:text-[28px] font-bold text-[#0d0d0d] leading-tight group-hover:text-[#E62222] transition-colors">
                        {s.name}
                      </h3>
                      {s.flagship && (
                        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E62222] border border-[#E62222]/40 rounded px-2 py-0.5">
                          Flagship service
                        </span>
                      )}
                    </span>
                  </span>
                  <p className="hidden md:block text-[15px] text-[#555] leading-relaxed pt-1">{s.tagline}</p>
                  <span className="w-10 h-10 rounded-full border border-[#0d0d0d]/20 flex items-center justify-center group-hover:bg-[#E62222] group-hover:border-[#E62222] group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <p className="md:hidden col-start-2 col-span-2 mt-2 text-[15px] text-[#555] leading-relaxed">{s.tagline}</p>
                </Link>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why Pure Marketing */}
      <section className="bg-[#0b0b0b] text-white py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div {...fade(0)} className="mb-14 max-w-[640px]">
            <p className="eyebrow mb-4">Why Pure Marketing</p>
            <h2 className={`${H2} text-white`}>How we work with {city} businesses.</h2>
          </motion.div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8">
            {WHY_US.map((item, i) => (
              <motion.li key={item.title} {...fade(i * 0.06)} className="border-t border-white/15 pt-6 pb-8">
                <h3 className="text-[21px] font-bold text-white mb-3">{item.title}</h3>
                <p className="text-[14.5px] text-white/60 leading-relaxed">{item.desc}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-[#f4f3f1] py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20">
          <motion.div {...fade(0)}>
            <p className="eyebrow mb-4">Who we work with</p>
            <h2 className="text-[32px] md:text-[42px] font-bold leading-[1.05] text-[#0d0d0d]">
              Industries we serve in {city}.
            </h2>
            <p className="mt-5 text-[15px] text-[#555] leading-relaxed">
              Also serving {nearbyAreas.join(", ")} and surrounding areas.
            </p>
          </motion.div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-[#d9d7d3] self-start">
            {INDUSTRIES.map((industry) => (
              <li key={industry} className="border-b border-[#d9d7d3] py-3.5 text-[15px] font-medium text-[#222]">
                {industry}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ: answers stay visible so the content is readable without JavaScript */}
      <section className="bg-white py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20">
          <motion.div {...fade(0)} className="lg:sticky lg:top-28 self-start">
            <p className="eyebrow mb-4">FAQ</p>
            <h2 className={`${H2} text-[#0d0d0d]`}>Marketing in {city}: common questions.</h2>
            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-[#E62222] hover:underline">
              Ask us directly <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <dl className="border-t border-[#dedede]">
            {faq.map((item) => (
              <div key={item.q} className="border-b border-[#dedede] py-7">
                <dt className="font-display text-[21px] font-bold text-[#0d0d0d] leading-snug mb-3">{item.q}</dt>
                <dd className="text-[15.5px] text-[#555] leading-relaxed">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Related locations */}
      <section className="bg-white pb-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="border-t-2 border-[#0d0d0d] pt-8 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-20">
            <div>
              <p className="eyebrow mb-3">Other areas we serve</p>
              <h2 className="text-[26px] md:text-[30px] font-bold leading-[1.05] text-[#0d0d0d]">
                Local lead generation across Ontario.
              </h2>
            </div>
            <div>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-8">
                {OTHER_LOCATIONS.filter((l) => l.name !== city).map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group flex items-center justify-between border-b border-[#e6e6e6] py-3 text-[15px] font-medium text-[#222] hover:text-[#E62222] transition-colors"
                    >
                      {l.name}
                      <ArrowRight className="w-4 h-4 text-[#bbb] group-hover:text-[#E62222] transition-colors" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-semibold">
                <Link href="/services" className="text-[#E62222] hover:underline">Our services</Link>
                <Link href="/results" className="text-[#E62222] hover:underline">Client results</Link>
                <span className="text-[#555] font-normal">Serving {city} and {region}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
