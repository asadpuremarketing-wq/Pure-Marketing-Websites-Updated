"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import BrandMark from "@/components/ui/BrandMark";
import { CORE_SERVICES } from "@/lib/services";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0b] text-white">
      <div className="max-w-[1200px] w-full mx-auto px-6 pt-32 md:pt-36">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-6 items-end">

          {/* Copy */}
          <div className="pb-4 lg:pb-20">
            <motion.p
              className="eyebrow mb-6"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              Marketing &amp; AI for service businesses
            </motion.p>

            {/* H1: not animated, so it can paint as the LCP element */}
            <h1 className="text-[46px] sm:text-[60px] md:text-[76px] leading-[0.98] font-bold text-white uppercase">
              More leads.
              <br />
              More customers.
              <br />
              <span className="text-[#E62222]">Zero missed calls.</span>
            </h1>

            <p className="mt-7 text-[17px] text-white/65 max-w-[480px] leading-relaxed">
              We build customer acquisition systems for contractors, electricians, plumbers,
              HVAC companies, roofers and other service businesses, then help you build a
              stronger brand and make sure every call gets answered.
            </p>

            <motion.div
              className="mt-9 flex flex-col sm:flex-row items-start gap-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#E62222] text-white rounded-md px-6 py-3.5 font-semibold text-[15px] hover:bg-[#C41C1C] transition-colors"
              >
                Book a Free Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+16479512786"
                className="inline-flex items-center gap-2 rounded-md px-5 py-3.5 text-[15px] font-semibold text-white border border-white/20 hover:border-white/60 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                647-951-2786
              </a>
            </motion.div>

            <p className="mt-6 text-[13px] text-white/45">Based in Hamilton, Ontario. Working with businesses across Canada.</p>
          </div>

          {/* Team standing on the brand diamond */}
          <motion.div
            className="relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <BrandMark className="absolute bottom-[-8%] left-1/2 -translate-x-1/2 lg:left-auto lg:right-[-2%] lg:translate-x-0 w-[110%] max-w-[600px] text-[#E62222]" />
            <Image
              src="/team/team-hero.png"
              alt="Asad, Ali and Amir of Pure Marketing"
              width={558}
              height={447}
              priority
              className="relative w-full max-w-[540px] h-auto"
            />
            <p className="absolute bottom-4 left-0 lg:left-auto lg:right-0 bg-[#0b0b0b] text-white/70 text-[12.5px] leading-snug px-4 py-3 rounded-md max-w-[230px]">
              <span className="block font-semibold text-white">Asad, Ali &amp; Amir</span>
              The team you&apos;ll actually talk to.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Services rail */}
      <div className="relative border-t border-white/10 bg-[#0b0b0b]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-3">
          {CORE_SERVICES.map((s, i) => (
            <Link
              key={s.slug}
              href={s.href}
              className={`group flex items-center justify-between gap-4 px-6 py-5 hover:bg-white/[0.04] transition-colors ${
                i > 0 ? "border-t sm:border-t-0 sm:border-l border-white/10" : ""
              }`}
            >
              <span className="flex items-baseline gap-3">
                <span className="text-[12px] font-semibold text-[#E62222] tabular-nums">0{i + 1}</span>
                <span className="text-[15px] font-semibold text-white">{s.shortName}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
