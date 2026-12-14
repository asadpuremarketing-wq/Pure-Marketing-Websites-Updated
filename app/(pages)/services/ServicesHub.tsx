"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import BrandMark from "@/components/ui/BrandMark";
import { CORE_SERVICES } from "@/lib/services";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

export default function ServicesHub() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHero
        label="Our services"
        title="Acquire Customers. Build Your Brand."
        titleAccent="Automate Communication."
        subtitle="Pure Marketing offers three core services for service businesses and brands. Lead Generation & Customer Acquisition is our flagship, and the other two make it work even harder."
        breadcrumbs={[{ label: "Services" }]}
      />

      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <ol>
            {CORE_SERVICES.map((s, i) => {
              const dark = s.flagship;
              return (
                <motion.li
                  key={s.slug}
                  {...fadeUp(i * 0.06)}
                  className={
                    dark
                      ? "relative overflow-hidden bg-[#0b0b0b] text-white rounded-xl px-7 md:px-12 py-12 md:py-14 mb-6"
                      : "border-t-2 border-[#0d0d0d] py-12 md:py-14"
                  }
                >
                  {dark && (
                    <BrandMark className="hidden md:block absolute -right-20 -bottom-24 w-[380px] text-white/[0.04] pointer-events-none" />
                  )}
                  <article className="relative grid grid-cols-1 md:grid-cols-[64px_1.2fr_0.8fr] gap-x-8 gap-y-6">
                    <span className="font-display text-[15px] font-bold text-[#E62222] tabular-nums pt-2">0{i + 1}</span>

                    <div>
                      {s.flagship && (
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E62222] mb-3">Flagship service</p>
                      )}
                      <h2 className={`text-[32px] md:text-[42px] font-bold leading-[1.02] mb-4 ${dark ? "text-white" : "text-[#0d0d0d]"}`}>
                        {s.name}
                      </h2>
                      <p className={`text-[16.5px] leading-relaxed mb-8 max-w-[560px] ${dark ? "text-white/65" : "text-[#555]"}`}>{s.summary}</p>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Link
                          href={s.href}
                          className="inline-flex items-center justify-center gap-2 bg-[#E62222] text-white text-[15px] font-semibold rounded-md px-6 py-3.5 hover:bg-[#C41C1C] transition-colors"
                        >
                          Explore {s.shortName} <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/contact?service=${s.slug}&request=proposal`}
                          className={`inline-flex items-center justify-center gap-2 text-[15px] font-semibold rounded-md px-6 py-3.5 border transition-colors ${
                            dark ? "border-white/25 text-white hover:border-white/60" : "border-[#0d0d0d]/20 text-[#0d0d0d] hover:border-[#0d0d0d]"
                          }`}
                        >
                          Request a Proposal
                        </Link>
                      </div>
                    </div>

                    <div>
                      <p className={`text-[12px] font-semibold uppercase tracking-[0.12em] mb-3 ${dark ? "text-white/45" : "text-[#999]"}`}>
                        What&apos;s included
                      </p>
                      <ul className={`border-t ${dark ? "border-white/15" : "border-[#dedede]"}`}>
                        {s.components.map((c) => (
                          <li
                            key={c}
                            className={`flex items-start gap-3 border-b py-3 text-[15px] ${
                              dark ? "border-white/15 text-white/85" : "border-[#dedede] text-[#333]"
                            }`}
                          >
                            <span className="text-[#E62222] font-semibold">/</span>
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
