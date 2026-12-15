"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import CTABanner from "@/components/sections/CTABanner";
import VideoPortfolio from "@/components/sections/VideoPortfolio";
import Reviews from "@/components/sections/Reviews";
import PageHero from "@/components/ui/PageHero";

const BASE = "https://www.puremarketing.ca";

const PORTFOLIO_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${BASE}/portfolio`,
  name: "Portfolio & Case Studies: Pure Marketing",
  url: `${BASE}/portfolio`,
  description:
    "Lead generation websites, social media management and short-form video work Pure Marketing has produced for businesses across Canada.",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: `${BASE}/portfolio` },
    ],
  },
  mainEntity: { "@id": `${BASE}/#organization` },
};

const WEB_DEV_CLIENTS = [
  {
    id: 1, name: "Weather Guard Coatings", category: "Contractors",
    description: "Painting Company", location: "London, Ontario",
    href: "https://www.weatherguardcoating.ca/",
    screenshot: "/screenshots/weatherguard.webp",
    accent: "#E8EDF5",
  },
  {
    id: 2, name: "Gravity Contractors", category: "Contractors",
    description: "Construction & Renovation Company", location: "Hamilton, Ontario",
    href: "https://www.gravitycontractors.ca/",
    screenshot: "/screenshots/gravity-contractors.webp",
    accent: "#E8EDF5",
  },
  {
    id: 3, name: "Greypro Concrete Designs", category: "Contractors",
    description: "Concrete Design Company", location: "Hamilton, Ontario",
    href: "https://greypro.ca/",
    screenshot: "/screenshots/greypro.webp",
    accent: "#E8EDF5",
  },
  {
    id: 4, name: "Apply Buddies", category: "Education",
    description: "International Education Company", location: "Canada",
    href: "https://www.applybuddies.com/",
    screenshot: "/screenshots/apply-buddies.webp",
    accent: "#E0EFF5",
  },
  {
    id: 5, name: "Tranquility Compassion", category: "Healthcare",
    description: "Elderly Care Company", location: "Canada",
    href: "https://www.tranquilitycompassion.ca/",
    screenshot: "/screenshots/tranquility-compassion.webp",
    accent: "#E5F0E8",
  },
  {
    id: 6, name: "Faizan Global Relief Foundation", category: "Non-Profit",
    description: "Canadian Relief Organization", location: "Canada",
    href: "https://www.fgrf.ca/",
    screenshot: "/screenshots/fgrf.webp",
    accent: "#F0EBF5",
  },
  {
    id: 7, name: "Quick Car Repair", category: "Automotive",
    description: "Auto Mechanic Shop", location: "Hamilton, Ontario",
    href: "https://www.quickcarrepair.ca/",
    screenshot: "/screenshots/quick-car-repair.webp",
    accent: "#F7E6DF",
  },
  {
    id: 9, name: "GO Safe Driving", category: "Education",
    description: "Driving School", location: "Hamilton, Ontario",
    href: "https://www.gosafedriving.ca/",
    screenshot: "/screenshots/go-safe-driving.webp",
    accent: "#F9EFE6",
  },
  {
    id: 10, name: "Isnad Association", category: "Non-Profit",
    description: "Non-Profit Organization", location: "Canada",
    href: "https://isnadassociation.org/",
    screenshot: "/screenshots/isnad-association.webp",
    accent: "#F0EBF5",
  },
  {
    id: 11, name: "Prudent Locksmith & Garage Services", category: "Home Services",
    description: "Locksmith & Garage Door Company", location: "Hamilton, Ontario",
    href: "https://www.purdentlocksmith.ca/",
    screenshot: "/screenshots/Prudentlocksmith.webp",
    accent: "#E8EDF5",
  },
];


const SOCIAL_MEDIA_CLIENTS = [
  {
    name: "Kukus Chicken",
    location: "Burlington, ON",
    initial: "K",
    category: "Restaurant",
    instagram: "https://www.instagram.com/kukus.chicken/",
    screenshot: "/screenshots/social/kukus-chicken.png",
  },
  {
    name: "Gravity Contractors Ltd",
    location: "Hamilton, ON",
    initial: "G",
    category: "Construction",
    instagram: "https://www.instagram.com/gravitycontractorsltd/",
    screenshot: "/screenshots/social/gravity-contractors.png",
  },
  {
    name: "Icey Bubbles",
    location: "Ontario",
    initial: "I",
    category: "Bubble Tea",
    instagram: "https://www.instagram.com/iceybubbless/",
    screenshot: "/screenshots/social/icey-bubbles.png",
  },
];

const WEB_FILTERS = ["All", "Contractors", "Education", "Healthcare", "Automotive", "Non-Profit", "Home Services"];

const H2 = "text-[36px] md:text-[50px] font-bold leading-[1.02]";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredItems = activeFilter === "All"
    ? WEB_DEV_CLIENTS
    : WEB_DEV_CLIENTS.filter((item) => item.category === activeFilter);

  return (
    <div className="flex flex-col min-h-screen">
      <script id="portfolio-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PORTFOLIO_SCHEMA) }} />

      <PageHero
        label="Portfolio"
        title="Real Work. Real Results."
        titleAccent="Real Businesses."
        subtitle="Lead generation websites, social media content and short-form video we've created for real businesses."
        breadcrumbs={[{ label: "Portfolio" }]}
      />

      {/* Websites */}
      <section className="bg-white py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-10">
            <motion.div {...fadeUp(0)}>
              <p className="eyebrow mb-4">Our work</p>
              <h2 className={`${H2} text-[#0d0d0d]`}>Lead-capture websites we&apos;ve built.</h2>
            </motion.div>
            <motion.p {...fadeUp(0.1)} className="text-[16px] text-[#555] leading-relaxed max-w-[440px] md:pb-2">
              The website and landing page infrastructure behind client lead generation systems: built to capture and convert inquiries, not just look good.
            </motion.p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-[#dedede] mb-10" role="tablist" aria-label="Filter websites by industry">
            {WEB_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`-mb-px py-3 text-[14px] font-semibold border-b-2 transition-colors ${
                    active ? "border-[#E62222] text-[#0d0d0d]" : "border-transparent text-[#777] hover:text-[#0d0d0d]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {filteredItems.map((item) => (
              <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#dedede]" style={{ backgroundColor: item.accent }}>
                  {item.screenshot && (
                    <Image
                      src={item.screenshot}
                      alt={`${item.name} website`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top"
                    />
                  )}
                </div>
                <div className="flex items-start justify-between gap-4 mt-4">
                  <div className="min-w-0">
                    <h3 className="text-[20px] font-bold text-[#0d0d0d] leading-tight group-hover:text-[#E62222] transition-colors">{item.name}</h3>
                    <p className="text-[13.5px] text-[#666] mt-1">{item.description} · {item.location}</p>
                    <p className="text-[13px] text-[#999] mt-1 truncate">{item.href.replace(/https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#999] group-hover:text-[#E62222] transition-colors flex-shrink-0 mt-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Social media */}
      <section className="bg-[#0b0b0b] text-white py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-12">
            <motion.div {...fadeUp(0)}>
              <p className="eyebrow mb-4">Social Media Management</p>
              <h2 className={`${H2} text-white`}>Brands we keep active online.</h2>
            </motion.div>
            <motion.p {...fadeUp(0.1)} className="text-[16px] text-white/60 leading-relaxed max-w-[440px] md:pb-2">
              Content and publishing across Instagram, Facebook and TikTok. Every account below is live.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {SOCIAL_MEDIA_CLIENTS.map((client) => (
              <a key={client.name} href={client.instagram} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-white/5">
                  <Image
                    src={client.screenshot}
                    alt={`${client.name} Instagram feed managed by Pure Marketing`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex items-start justify-between gap-4 mt-4">
                  <div className="min-w-0">
                    <h3 className="text-[20px] font-bold text-white leading-tight group-hover:text-[#E62222] transition-colors">{client.name}</h3>
                    <p className="text-[13px] text-white/50 mt-1">{client.category} · {client.location}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-[#E62222] transition-colors flex-shrink-0 mt-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div id="reviews">
        <Reviews showAll />
      </div>

      <VideoPortfolio />

      <CTABanner />
    </div>
  );
}
