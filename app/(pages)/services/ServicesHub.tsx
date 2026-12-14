"use client";

import { motion } from "framer-motion";
import { TrendingUp, Share2, Bot, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import { CORE_SERVICES } from "@/lib/services";

const ICONS = { TrendingUp, Share2, Bot };

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay },
});

export default function ServicesHub() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHero
        label="Our Services"
        title="Acquire Customers. Build Your Brand."
        titleAccent="Automate Communication."
        subtitle="Pure Marketing offers three core services for service businesses and brands. Lead Generation & Customer Acquisition is our flagship, and the other two make it work even harder."
        breadcrumbs={[{ label: "Services" }]}
        fadeToColor="#ffffff"
      />

      <section className="bg-white py-20">
        <div className="max-w-[1100px] mx-auto px-6 space-y-6">
          {CORE_SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            const dark = s.flagship;
            return (
              <motion.article key={s.slug} {...fadeUp(i * 0.08)}>
                <div
                  className={`relative overflow-hidden rounded-3xl p-8 md:p-10 grid grid-cols-1 md:grid-cols-5 gap-8 ${
                    dark ? "bg-[#0d0d0d]" : "border border-[#e8e8e8] bg-white"
                  }`}
                >
                  {dark && (
                    <div className="absolute -top-24 -right-24 w-[380px] h-[380px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(240,100,40,0.22) 0%, transparent 70%)", filter: "blur(40px)" }} />
                  )}
                  <div className="relative z-10 md:col-span-3">
                    <div className="flex items-center gap-3 mb-5">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${dark ? "bg-accent-primary shadow-lg shadow-accent-primary/30" : "bg-accent-primary/10 border border-accent-primary/20"}`}>
                        <Icon className={`w-5 h-5 ${dark ? "text-white" : "text-accent-primary"}`} />
                      </div>
                      {s.flagship && (
                        <span className="text-[10px] font-black uppercase tracking-widest text-accent-primary bg-accent-primary/10 border border-accent-primary/25 rounded-full px-3 py-1">
                          Flagship Service
                        </span>
                      )}
                    </div>
                    <h2 className={`text-[26px] md:text-[32px] font-black leading-tight mb-3 ${dark ? "text-white" : "text-[#0d0d0d]"}`}>{s.name}</h2>
                    <p className={`text-[16px] leading-relaxed mb-6 ${dark ? "text-white/60" : "text-[#666]"}`}>{s.summary}</p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link href={s.href} className="inline-flex items-center justify-center gap-2 bg-accent-primary text-white text-sm font-bold rounded-xl px-6 py-3.5 hover:bg-accent-hover transition-all duration-200">
                        Explore {s.shortName} <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/contact?service=${s.slug}&request=proposal`}
                        className={`inline-flex items-center justify-center gap-2 text-sm font-semibold rounded-xl px-6 py-3.5 border transition-colors ${
                          dark ? "border-white/20 text-white/75 hover:border-white/40 hover:text-white" : "border-[#ddd] text-[#444] hover:border-accent-primary hover:text-accent-primary"
                        }`}
                      >
                        Request a Proposal
                      </Link>
                    </div>
                  </div>
                  <ul className="relative z-10 md:col-span-2 space-y-3 self-center">
                    {s.components.map((c) => (
                      <li key={c} className={`flex items-start gap-2.5 text-[14px] ${dark ? "text-white/80" : "text-[#333]"}`}>
                        <Check className="w-4 h-4 text-accent-primary flex-shrink-0 mt-0.5" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
