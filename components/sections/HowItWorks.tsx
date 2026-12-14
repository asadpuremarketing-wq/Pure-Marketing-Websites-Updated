"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BrandMark from "@/components/ui/BrandMark";

const STEPS = [
  {
    title: "Free consultation",
    desc: "We learn about your business and goals, and review your current marketing, social presence and how calls are handled today.",
  },
  {
    title: "Custom proposal",
    desc: "You get a plan built around your market: the right mix of lead generation, social media and AI automation, with a clear scope.",
  },
  {
    title: "Build and launch",
    desc: "We build your website, campaigns, content and call automation, connect tracking, and take everything live.",
  },
  {
    title: "Measure and improve",
    desc: "We report on leads, calls, engagement and bookings where the data is available, and keep improving month over month.",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

export default function HowItWorks() {
  return (
    <section className="bg-[#0b0b0b] text-white py-24 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-16">
          <motion.div {...fadeUp(0)}>
            <p className="eyebrow mb-4">How it works</p>
            <h2 className="text-[38px] md:text-[54px] font-bold text-white leading-[1.02]">
              From the first call to a working system.
            </h2>
          </motion.div>
          <motion.div {...fadeUp(0.1)} className="md:pb-2">
            <p className="text-[16px] text-white/60 leading-relaxed max-w-[440px]">
              No long onboarding and no lock-in. Four steps, and you always know what we&apos;re working on.
            </p>
          </motion.div>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8">
          {STEPS.map((step, i) => (
            <motion.li key={step.title} {...fadeUp(i * 0.08)} className="relative border-t border-white/15 pt-7 pb-10">
              <BrandMark className="absolute -top-[7px] left-0 w-4 text-[#E62222]" />
              <span
                className="block font-display text-[64px] leading-none font-bold text-transparent mb-5"
                style={{ WebkitTextStroke: "1px rgba(255,255,255,0.35)" }}
                aria-hidden
              >
                0{i + 1}
              </span>
              <h3 className="text-[22px] font-bold text-white mb-3">{step.title}</h3>
              <p className="text-[14.5px] text-white/60 leading-relaxed">{step.desc}</p>
            </motion.li>
          ))}
        </ol>

        <motion.div {...fadeUp(0.2)} className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <Link
            href="/contact?request=proposal"
            className="inline-flex items-center gap-2 bg-[#E62222] text-white rounded-md px-6 py-3.5 font-semibold text-[15px] hover:bg-[#C41C1C] transition-colors self-start"
          >
            Request a Custom Proposal <ArrowRight className="w-4 h-4" />
          </Link>
          <p className="text-white/45 text-sm">Month-to-month. No pressure to sign anything.</p>
        </motion.div>
      </div>
    </section>
  );
}
