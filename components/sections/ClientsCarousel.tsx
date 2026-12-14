"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const CLIENTS = [
  { name: "Weather Guard Coatings",         src: "/logos/weather-guard-coatings.png" },
  { name: "Gravity Contractors",             src: "/logos/gravity-contractors.png" },
  { name: "Greypro Concrete Designs",        src: "/logos/greypro-concrete.png" },
  { name: "Apply Buddies",                   src: "/logos/apply-buddies.png" },
  { name: "Tranquility Compassion",          src: "/logos/tranquility-compassion.png" },
  { name: "Faizan Global Relief Foundation", src: "/logos/fgrf.png" },
  { name: "Quick Car Repair",                src: "/logos/quick-car-repair.png" },
  { name: "GO Safe Driving",                src: "/logos/go-safe-driving.png" },
  { name: "Isnad Association",               src: "/logos/isnad-association.webp" },
  { name: "Prudent Locksmith & Garage",      src: "/logos/prudent-locksmith.jpg" },
  { name: "Bowld Up",                        src: "/logos/bowld-up.png" },
  { name: "Kukus Chicken",                   src: "/logos/kukus-chicken.png" },
  { name: "Moussas Shawarma",               src: "/logos/moussas-shawarma.png" },
];

// Triple the list for seamless infinite loop
const ITEMS = [...CLIENTS, ...CLIENTS, ...CLIENTS];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay },
});

export default function ClientsCarousel() {
  return (
    <section className="bg-[#0b0b0b] pt-14 pb-20 overflow-hidden">
      {/* Header */}
      <div className="max-w-[1200px] mx-auto px-6 mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <motion.h2
          {...fadeUp(0)}
          className="text-[28px] md:text-[36px] font-bold text-white leading-tight"
        >
          Some of the businesses we work with
        </motion.h2>
        <motion.p {...fadeUp(0.1)} className="text-white/50 text-sm">
          Contractors, trades, restaurants and community organizations
        </motion.p>
      </div>

      {/* Marquee */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 z-10 bg-gradient-to-r from-[#0b0b0b] to-transparent pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 z-10 bg-gradient-to-l from-[#0b0b0b] to-transparent pointer-events-none" />

        <div className="flex gap-4 animate-infinite-scroll hover:[animation-play-state:paused]">
          {ITEMS.map((client, i) => (
            <div
              key={i}
              className="flex-shrink-0 bg-white rounded-2xl px-6 py-3 flex items-center justify-center min-w-[170px] h-[72px]"
            >
              <Image
                src={client.src}
                alt={client.name}
                width={130}
                height={44}
                className="object-contain max-h-[44px] w-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
