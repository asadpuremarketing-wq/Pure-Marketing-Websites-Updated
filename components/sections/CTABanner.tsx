"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import BrandMark from "@/components/ui/BrandMark";

export default function CTABanner() {
  return (
    <section className="relative bg-[#E62222] text-white overflow-hidden">
      <BrandMark className="absolute -right-16 -bottom-24 w-[380px] md:w-[460px] text-[#C41C1C] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="relative max-w-[1200px] mx-auto px-6 py-20 md:py-24 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 items-end"
      >
        <div>
          <h2 className="text-[40px] md:text-[60px] font-bold text-white leading-[1.0] uppercase">
            Got 30 minutes?
            <br />
            Let&apos;s look at your marketing.
          </h2>
          <p className="mt-6 text-[17px] text-white/85 max-w-[520px] leading-relaxed">
            We&apos;ll review where you are today, show you where customers are slipping through,
            and send a customized proposal. No obligation.
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:items-end">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#0d0d0d] rounded-md px-7 py-4 font-semibold text-[15px] hover:bg-[#0d0d0d] hover:text-white transition-colors w-full sm:w-[290px]"
          >
            Book a Free Consultation
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="tel:+16479512786"
            className="inline-flex items-center justify-center gap-2 border border-white/50 text-white rounded-md px-7 py-4 font-semibold text-[15px] hover:border-white transition-colors w-full sm:w-[290px]"
          >
            <Phone className="w-4 h-4" />
            Call 647-951-2786
          </a>
        </div>
      </motion.div>
    </section>
  );
}
