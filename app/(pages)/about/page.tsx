"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import CTABanner from "@/components/sections/CTABanner";
import PageHero from "@/components/ui/PageHero";
import BrandMark from "@/components/ui/BrandMark";

const BASE = "https://www.puremarketing.ca";

const ABOUT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${BASE}/about`,
  name: "About Pure Marketing",
  url: `${BASE}/about`,
  description: "Pure Marketing is a Hamilton, Ontario marketing and AI automation agency founded by Asad Saif. It helps service businesses acquire customers through lead generation, build their brand with social media management, and automate customer communication with AI receptionists.",
  mainEntity: { "@id": `${BASE}/#organization` },
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE },
    { "@type": "ListItem", position: 2, name: "About", item: `${BASE}/about` },
  ],
};

/* Data */

const TEAM = [
  {
    name: "Asad Saif",
    role: "Owner & Marketing Strategist",
    bio: "Asad built Pure Marketing from the ground up after seeing too many great local businesses get ignored by generic agencies. He leads strategy, client relationships, and campaign direction.",
    image: "/team/asad.png",
  },
  {
    name: "Ali Saif",
    role: "Software Engineer",
    bio: "Ali architects the technical foundations: fast, conversion-focused websites, tracking, and the AI automation and integrations behind each client's system.",
    image: "/team/ali.png",
  },
  {
    name: "Muhammad Amir",
    role: "Content Creator",
    bio: "Amir brings brands to life through short-form video, photo, and written content for social media. He specializes in telling authentic local business stories that connect and convert.",
    image: "/team/amir.png",
  },
];

const TIMELINE = [
  { year: "2024", event: "Founded in Hamilton, ON with a focus on local trades" },
  { year: "2024", event: "Began working with painting, construction, and home service businesses" },
  { year: "2025", event: "Built our customer acquisition system for contractors and local service businesses" },
  { year: "2026", event: "Focused on three core services: lead generation, social media management, and AI automation" },
];

const SOCIAL_CHANNELS = [
  {
    label: "Instagram",
    handle: "@puremarketing0",
    href: "https://www.instagram.com/puremarketing0",
    desc: "Client results & behind-the-scenes",
  },
  {
    label: "LinkedIn",
    handle: "Pure Marketing",
    href: "https://www.linkedin.com/company/pure-marketing0/",
    desc: "Industry insights & case studies",
  },
  {
    label: "Facebook",
    handle: "Pure Marketing",
    href: "https://www.facebook.com/profile.php?id=61576684511407",
    desc: "Tips, news & local business wins",
  },
];

const H2 = "text-[36px] md:text-[50px] font-bold leading-[1.02]";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      <script id="about-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ABOUT_SCHEMA) }} />
      <script id="breadcrumb-about" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <PageHero
        label="About us"
        title="A Modern Marketing &"
        titleAccent="AI Automation Agency"
        subtitle="We started Pure Marketing because we saw too many great service businesses losing customers to competitors who simply showed up better online. Today we help businesses acquire customers, build stronger brands and automate customer communication."
        breadcrumbs={[{ label: "About" }]}
      />

      {/* Our story */}
      <section className="bg-white py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div {...fadeUp(0)} className="max-w-[760px] mb-14">
            <p className="eyebrow mb-4">Our story</p>
            <h2 className={`${H2} text-[#0d0d0d]`}>Built by marketers who understand the local grind.</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20">
            <motion.div {...fadeUp(0.05)} className="space-y-6">
              <p className="text-[18px] text-[#333] leading-relaxed">
                We started working with local service businesses and quickly realized that most marketing agencies treat them as an afterthought. Cookie-cutter websites, generic ads, and zero understanding of how contractors and trades actually get work booked.
              </p>
              <p className="text-[17px] text-[#555] leading-relaxed">
                So we built our agency around three things that move the needle: lead generation and customer acquisition for contractors, electricians, plumbers, HVAC companies, roofers and similar trades; social media management that builds a professional, trusted brand; and AI automation that makes sure every customer call is answered and booked.
              </p>

              <blockquote className="border-l-4 border-[#E62222] pl-6 py-1 mt-10">
                <p className="font-display text-[26px] md:text-[30px] font-semibold text-[#0d0d0d] leading-[1.15]">
                  &ldquo;Great service isn&apos;t enough if customers can&apos;t find you or can&apos;t reach you. We help businesses get found, earn trust, and never miss an opportunity.&rdquo;
                </p>
              </blockquote>

              <p className="text-[14px] text-[#777] pt-2">Based in Hamilton, Ontario. Serving the GTA and beyond.</p>
            </motion.div>

            <motion.ol {...fadeUp(0.1)} className="border-t-2 border-[#0d0d0d] self-start">
              {TIMELINE.map((item, i) => (
                <li key={i} className="grid grid-cols-[72px_1fr] gap-x-4 border-b border-[#dedede] py-5">
                  <span className="font-display text-[22px] font-bold text-[#E62222] leading-none pt-0.5">{item.year}</span>
                  <p className="text-[15.5px] text-[#333] leading-relaxed">{item.event}</p>
                </li>
              ))}
            </motion.ol>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-[#0b0b0b] text-white py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-14">
            <motion.div {...fadeUp(0)}>
              <p className="eyebrow mb-4">Our team</p>
              <h2 className={`${H2} text-white`}>The three people you&apos;ll actually work with.</h2>
            </motion.div>
            <motion.p {...fadeUp(0.1)} className="text-[16px] text-white/60 leading-relaxed max-w-[440px] md:pb-2">
              No account managers in between. The people who plan your marketing are the same people who build it.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM.map((member, i) => (
              <motion.div key={member.name} {...fadeUp(i * 0.08)} className="flex flex-col">
                <div className="relative w-full overflow-hidden rounded-xl bg-[#1a1a1a]" style={{ aspectRatio: "4/5" }}>
                  <BrandMark className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[120%] text-[#E62222]/90" />
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="border-t border-white/15 mt-6 pt-5">
                  <h3 className="text-[24px] font-bold text-white">{member.name}</h3>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#E62222] mt-1">{member.role}</p>
                  <p className="text-[15px] text-white/60 mt-4 leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Follow along */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20">
          <motion.div {...fadeUp(0)}>
            <p className="eyebrow mb-4">Follow along</p>
            <h2 className="text-[32px] md:text-[42px] font-bold leading-[1.05] text-[#0d0d0d]">Stay connected.</h2>
            <p className="mt-5 text-[15px] text-[#555] leading-relaxed max-w-[380px]">
              Follow our journey, see client results, and get free marketing tips across our social channels.
            </p>
          </motion.div>

          <ul className="border-t border-[#dedede] self-start">
            {SOCIAL_CHANNELS.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[1fr_auto] sm:grid-cols-[160px_1fr_auto] gap-x-6 items-center border-b border-[#dedede] py-5"
                >
                  <span className="font-display text-[22px] font-bold text-[#0d0d0d] group-hover:text-[#E62222] transition-colors">
                    {channel.label}
                  </span>
                  <span className="hidden sm:block text-[14.5px] text-[#555]">
                    {channel.desc} <span className="text-[#999]">· {channel.handle}</span>
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-[#999] group-hover:text-[#E62222] transition-colors" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
