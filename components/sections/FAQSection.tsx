"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FAQSection({
  faqs,
  label = "FAQ",
  heading = "Frequently Asked Questions",
}: {
  faqs: { q: string; a: string }[];
  label?: string;
  heading?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-[#f7f7f7] py-24">
      <div className="max-w-[800px] mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-accent-primary text-xs font-bold uppercase tracking-widest mb-3">{label}</p>
          <h2 className="text-[30px] md:text-[40px] font-black text-[#0d0d0d] leading-tight">{heading}</h2>
        </div>
        {faqs.map((faq, i) => {
          const isOpen = open === i;
          return (
            <div
              key={faq.q}
              className={`rounded-xl mb-3 overflow-hidden bg-white transition-all duration-200 ${
                isOpen ? "border border-accent-primary/30 border-l-[3px] border-l-accent-primary" : "border border-[#e8e8e8]"
              }`}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left group"
              >
                <h3 className="font-semibold text-[16px] text-[#0d0d0d] group-hover:text-accent-primary transition-colors">{faq.q}</h3>
                <ChevronDown className={`w-5 h-5 text-[#999] flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="px-6 pb-5 pt-1 text-[15px] text-[#555] leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
