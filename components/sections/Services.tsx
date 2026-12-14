"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { CORE_SERVICES } from "@/lib/services";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

export default function Services() {
  return (
    <section id="services" className="bg-white py-24 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Split header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-14">
          <motion.div {...fadeUp(0)}>
            <p className="eyebrow mb-4">What we do</p>
            <h2 className="text-[38px] md:text-[54px] font-bold text-[#0d0d0d] leading-[1.02]">
              Three services, built to work as one system.
            </h2>
          </motion.div>
          <motion.p {...fadeUp(0.1)} className="text-[16px] text-[#5c5c5c] leading-relaxed md:pb-2 max-w-[460px]">
            Most of our clients start with lead generation. Social media builds the trust that makes
            people pick up the phone, and AI automation makes sure someone always answers.
          </motion.p>
        </div>

        {/* Service rows */}
        <ol className="border-t border-[#0d0d0d]">
          {CORE_SERVICES.map((s, i) => (
            <motion.li key={s.slug} {...fadeUp(0.05 * i)} className="border-b border-[#e4e4e4]">
              <Link
                href={s.href}
                className="group grid grid-cols-[44px_1fr_auto] md:grid-cols-[80px_1.1fr_1fr_48px] gap-x-4 md:gap-x-8 gap-y-4 py-9 md:py-10 hover:bg-[#fafafa] transition-colors px-1 md:px-3"
              >
                <span className="text-[15px] font-semibold text-[#E62222] tabular-nums pt-1.5">0{i + 1}</span>

                <div>
                  <h3 className="text-[26px] md:text-[34px] font-bold text-[#0d0d0d] leading-tight">
                    {s.name}
                  </h3>
                  {s.flagship && (
                    <span className="inline-block mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E62222]">
                      Flagship service
                    </span>
                  )}
                  <p className="mt-3 text-[15px] text-[#5c5c5c] leading-relaxed max-w-[460px]">{s.tagline}</p>
                </div>

                <ul className="col-start-2 col-span-2 md:col-span-1 md:col-start-auto row-start-2 md:row-start-auto grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 content-start pt-1.5">
                  {s.components.map((c) => (
                    <li key={c} className="text-[14px] text-[#333] leading-snug flex gap-2">
                      <span className="text-[#E62222]" aria-hidden>/</span>
                      {c}
                    </li>
                  ))}
                </ul>

                <span className="col-start-3 row-start-1 md:col-start-auto md:row-start-auto flex md:justify-end pt-1">
                  <span className="w-10 h-10 rounded-full border border-[#d9d9d9] flex items-center justify-center group-hover:bg-[#E62222] group-hover:border-[#E62222] transition-colors">
                    <ArrowUpRight className="w-4 h-4 text-[#0d0d0d] group-hover:text-white transition-colors" />
                  </span>
                </span>
              </Link>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
