"use client";

import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";
import Link from "next/link";

/* Genuine 5-star Google reviews. Text is left unaltered. Relative dates
   ("8 months ago") are not shown because they go stale on a static site. */
export const GOOGLE_PROFILE_URL = "https://maps.app.goo.gl/XxWxErC8b2HnpvXP9";

const GOOGLE_REVIEWS = [
  { name: "EXP AB",            badge: "", text: "I had a great experience working with Asad. He really understands social media marketing and content creation. He helped with creating engaging posts, improving brand visibility, and managing our online presence in a professional way.\n\nWhat I liked the most is that he focuses on practical strategies that actually bring results, not just posting for the sake of it. From content planning to execution, everything was handled smoothly.\n\nDefinitely recommend his services to anyone looking to grow their business online and build strong brand awareness." },
  { name: "Unnati Oza",        badge: "Local Guide", text: "I have been dealing with Pure marketing from past 5-6 months. Asad has been handling my social media page and he has been very professional and easy to contact and connect when needed. I would recommend his service 100%." },
  { name: "Hazto Refreshment", badge: "", text: "Outstanding experience working with this team. They provided creative marketing solutions, maintained excellent communication throughout the project, and delivered results beyond expectations. Highly recommended for businesses looking to strengthen their online presence." },
  { name: "Dennis Aboagye",    badge: "", text: "Excellent social media management service! Very professional, creative, and always responsive. Highly recommend for anyone looking to grow their online presence." },
  { name: "Negril 25",         badge: "", text: "Asad was very professional and patient while working with me. He helped me to create my Website for my healthcare business. He also helped with creating business cards and pamphlets. I am very happy with the outcome and I will continue to use him for Social Media services. I highly recommend him." },
  { name: "Benard Yeboah",     badge: "", text: "Asad does an excellent job managing my social media across multiple platforms. Reliable, and easy to work with." },
  { name: "Eleanor Wilson",    badge: "", text: "Gravity contractors referred me to them and they do a very good job." },
  { name: "John Riadhh",       badge: "Local Guide", text: "Asad was very professional in helping, definitely recommend their marketing team." },
  { name: "Wade Beattie",      badge: "", text: "Great communication, and pricing." },
  { name: "John Williamson",   badge: "", text: "Fantastic business first class." },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay },
});

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function GoogleG() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

export default function Reviews({ showAll = false }: { showAll?: boolean }) {
  const reviews = showAll ? GOOGLE_REVIEWS : GOOGLE_REVIEWS.slice(0, 3);
  return (
    <section className="bg-white py-24 md:py-28">

      <div className="max-w-[1200px] mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.p {...fadeUp(0)} className="eyebrow mb-3">
              Google Reviews
            </motion.p>
            <motion.h2 {...fadeUp(0.1)} className="text-[38px] md:text-[54px] font-bold text-[#0d0d0d] leading-[1.02]">
              What clients say on Google.
            </motion.h2>
          </div>

          <motion.div
            {...fadeUp(0.15)}
            className="flex items-center gap-3 border-y border-[#0d0d0d] px-1 py-3 flex-shrink-0 self-start md:self-auto"
          >
            <GoogleG />
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 text-[#FBBC05]" fill="currentColor" />
              ))}
            </div>
            <span className="text-[#0d0d0d] font-black text-base leading-none">5.0</span>
            <span className="text-[#bbb] text-xs border-l border-[#ebebeb] pl-3">Verified</span>
          </motion.div>
        </div>

        {/* Cards */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={showAll ? "columns-1 md:columns-2 lg:columns-3 gap-5" : "grid grid-cols-1 md:grid-cols-3 gap-5"}
        >
          {reviews.map((review) => (
            <motion.div
              key={review.name}
              variants={cardVariant}
              className={`bg-[#f6f5f3] rounded-xl p-7 flex flex-col ${showAll ? "break-inside-avoid mb-5" : ""}`}
            >
              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 text-[#FBBC05]" fill="currentColor" />
                ))}
              </div>

              <p className="text-[17px] text-[#1f1f1f] leading-relaxed flex-grow mb-6 whitespace-pre-line">
                {review.text}
              </p>

              <div className="border-t border-[#e2e0dc] pt-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#0d0d0d] text-white flex items-center justify-center text-[12px] font-semibold flex-shrink-0" aria-hidden>
                    {review.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0d0d0d] truncate">{review.name}</p>
                    <p className="text-[11px] text-[#666] truncate">
                      {review.badge ? `${review.badge} · ` : ""}Google review
                    </p>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <GoogleG />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div {...fadeUp(0.4)} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          {showAll ? (
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-accent-primary hover:gap-3 transition-all duration-200"
            >
              Read all our reviews on Google
              <ArrowRight className="w-4 h-4" />
            </a>
          ) : (
            <Link
              href="/portfolio#reviews"
              className="inline-flex items-center gap-2 text-sm font-bold text-accent-primary hover:gap-3 transition-all duration-200"
            >
              View All Reviews
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
          <span className="hidden sm:block w-1 h-1 rounded-full bg-[#ccc]" />
          <a
            href="https://maps.app.goo.gl/6Y7t4iDXYYc4SR2B9"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#999] hover:text-[#0d0d0d] transition-colors duration-200"
          >
            Leave us a review
          </a>
        </motion.div>

      </div>
    </section>
  );
}
