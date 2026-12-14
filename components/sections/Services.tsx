"use client";

import { motion } from "framer-motion";
import { TrendingUp, Share2, Bot, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { CORE_SERVICES } from "@/lib/services";

const ICONS = { TrendingUp, Share2, Bot };

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay },
});

export default function Services() {
  const flagship = CORE_SERVICES.find((s) => s.flagship)!;
  const others = CORE_SERVICES.filter((s) => !s.flagship);
  const FlagshipIcon = ICONS[flagship.icon];

  return (
    <section id="services" className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-6">

        <div className="text-center mb-14">
          <motion.p {...fadeUp(0)} className="text-accent-primary text-xs font-semibold uppercase tracking-widest mb-4">
            What We Do
          </motion.p>
          <motion.h2 {...fadeUp(0.1)} className="text-[32px] md:text-[44px] font-black text-[#0d0d0d] leading-tight">
            Three Core Services. One Goal: Grow Your Business.
          </motion.h2>
          <motion.p {...fadeUp(0.2)} className="text-[16px] text-[#666] max-w-[620px] mx-auto mt-4 leading-relaxed">
            We help service businesses acquire more customers, build a brand people trust, and make sure
            every customer inquiry gets answered.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* Flagship */}
          <motion.div {...fadeUp(0.1)} className="lg:col-span-3">
            <Link
              href={flagship.href}
              className="group relative flex flex-col h-full rounded-3xl bg-[#0d0d0d] p-8 md:p-10 overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="absolute -top-24 -right-24 w-[360px] h-[360px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(240,100,40,0.22) 0%, transparent 70%)", filter: "blur(40px)" }} />
              <div className="relative z-10 flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent-primary flex items-center justify-center shadow-lg shadow-accent-primary/30">
                  <FlagshipIcon className="w-5 h-5 text-white" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-accent-primary bg-accent-primary/10 border border-accent-primary/25 rounded-full px-3 py-1">
                  Flagship Service
                </span>
              </div>
              <h3 className="relative z-10 text-[26px] md:text-[32px] font-black text-white leading-tight mb-3">{flagship.name}</h3>
              <p className="relative z-10 text-[15px] text-white/60 leading-relaxed mb-7 max-w-[560px]">{flagship.summary}</p>
              <ul className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
                {flagship.components.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-[14px] text-white/80">
                    <Check className="w-4 h-4 text-accent-primary flex-shrink-0 mt-0.5" />
                    {c}
                  </li>
                ))}
              </ul>
              <span className="relative z-10 mt-auto inline-flex items-center gap-2 text-sm font-bold text-accent-primary group-hover:gap-3 transition-all">
                Explore the customer acquisition system <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </motion.div>

          {/* Supporting services */}
          <div className="lg:col-span-2 grid grid-cols-1 gap-5">
            {others.map((s, i) => {
              const Icon = ICONS[s.icon];
              return (
                <motion.div key={s.slug} {...fadeUp(0.2 + i * 0.1)}>
                  <Link
                    href={s.href}
                    className="group flex flex-col h-full rounded-3xl border border-[#e8e8e8] bg-white p-7 hover:border-accent-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-11 h-11 rounded-xl bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-5 h-5 text-accent-primary" />
                    </div>
                    <h3 className="text-[20px] font-black text-[#0d0d0d] leading-snug mb-2">{s.name}</h3>
                    <p className="text-sm text-[#666] leading-relaxed mb-4">{s.tagline}</p>
                    <p className="text-[12px] text-[#999] leading-relaxed mb-5">
                      {s.components.slice(0, 4).join(" · ")}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-accent-primary group-hover:gap-3 transition-all">
                      Learn more <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
