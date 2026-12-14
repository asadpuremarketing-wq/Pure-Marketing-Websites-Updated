"use client";

import { motion } from "framer-motion";

/* Plain commitments, not performance claims. */
const POINTS = [
  { title: "Three core services", detail: "Lead generation, social media and AI automation under one team." },
  { title: "No long-term contracts", detail: "Month-to-month. Stay because it's working, not because you're locked in." },
  { title: "You own your assets", detail: "Ad accounts, website, Google profile and data stay in your name." },
  { title: "Canada-wide", detail: "Based in Hamilton, Ontario, serving businesses across Canada." },
];

export default function StatsSection() {
  return (
    <section className="bg-[#0b0b0b] text-white pt-20 pb-6">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="sr-only">How we work</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8">
          {POINTS.map(({ title, detail }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="border-t border-white/15 pt-5 pb-8"
            >
              <p className="eyebrow mb-3 !text-white">{title}</p>
              <p className="text-white/55 text-[14.5px] leading-relaxed">{detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
