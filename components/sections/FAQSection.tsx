"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

export default function FAQSection({
  faqs,
  label = "FAQ",
  heading = "Questions we get asked a lot",
}: {
  faqs: { q: string; a: string }[];
  label?: string;
  heading?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-[#f4f3f1] py-24 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-20">
        <div className="lg:sticky lg:top-28 self-start">
          <p className="eyebrow mb-4">{label}</p>
          <h2 className="text-[36px] md:text-[48px] font-bold text-[#0d0d0d] leading-[1.02]">{heading}</h2>
          <p className="mt-5 text-[15px] text-[#5c5c5c] leading-relaxed max-w-[340px]">
            Something else on your mind?{" "}
            <Link href="/contact" className="text-[#0d0d0d] font-semibold underline decoration-[#E62222] decoration-2 underline-offset-4 hover:text-[#E62222]">
              Ask us directly
            </Link>
            .
          </p>
        </div>

        <div className="border-t border-[#0d0d0d]">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.q} className="border-b border-[#dcdad6]">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-start justify-between gap-6 text-left group"
                >
                  <h3 className="font-semibold text-[19px] leading-snug text-[#0d0d0d] group-hover:text-[#E62222] transition-colors">
                    {faq.q}
                  </h3>
                  <Plus
                    className={`w-5 h-5 mt-1 flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45 text-[#E62222]" : "text-[#0d0d0d]"}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      <p className="pb-6 pr-10 text-[15.5px] text-[#4a4a4a] leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
