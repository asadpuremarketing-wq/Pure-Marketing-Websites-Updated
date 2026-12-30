"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Globe,
  MapPin,
  Star,
  FileText,
  Target,
  Share2,
  Settings,
  RefreshCw,
  TrendingUp,
  Monitor,
  Search,
  MessageSquare,
  BarChart3,
  Zap,
  ChevronRight,
  Play,
  CheckCircle,
  ArrowRight,
  ArrowUpRight,
  BarChart2,
  Eye,
  Users,
  Shield,
  DollarSign,
  Video,
  Phone,
  Award,
  Clock,
} from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import VideoTestimonials from "@/components/sections/VideoTestimonials";
import BrandMark from "@/components/ui/BrandMark";
import BookingPreviewCard from "@/components/ui/BookingPreviewCard";
import YouTubeFacade from "@/components/ui/YouTubeFacade";

const BookCallModal = dynamic(() => import("@/components/ui/BookCallModal"), { ssr: false });

/* fade-up helper */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

/* icon map: industry configs refer to icons by name */
const ICON_MAP = {
  Globe,
  MapPin,
  Star,
  FileText,
  Target,
  Share2,
  Settings,
  RefreshCw,
  TrendingUp,
  Monitor,
  Search,
  MessageSquare,
  BarChart3,
  Zap,
  ChevronRight,
  Play,
  CheckCircle,
  ArrowRight,
  BarChart2,
  Eye,
  Users,
  Shield,
  DollarSign,
  Video,
  Phone,
  Award,
  Clock,
} as const;

export type IconKey = keyof typeof ICON_MAP;

/* config interface */
export interface IndustryFullConfig {
  industry: string;

  // Hero
  badge: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  heroCheckmarks: [string, string, string];
  heroMetrics: { label: string; val: string; chg: string }[];

  /** @deprecated No longer rendered: the hero metrics rail covers the same ground. */
  bandStats: { value: string; label: string }[];

  // Problem section
  hideProblem?: boolean;
  problemHeadline: string;
  problemSubtext: string;
  painPoints: { icon: string; title: string; desc: string }[];

  // Video section (kept for the page configs; the shared intro video is used)
  videoLabel: string;
  videoTitle: string;
  videoDesc: string;
  videoBullets: [string, string, string, string];

  // Growth system
  growthSteps: { num: string; icon: string; title: string; desc: string }[];

  // Deliverables (optional, falls back to shared defaults)
  deliverables?: { icon: string; title: string; desc: string }[];

  // Final CTA
  ctaHeadline: string;
  ctaSubtext: string;

  // Optional overrides (all default to the shared layout, so other pages are unaffected)
  heroCta?: { label: string; href: string };
  heroNote?: string;
  /** Where page-specific children render. Default: after the solution section. */
  childrenPlacement?: "afterHero" | "afterSolution";
  solutionEyebrow?: string;
  solutionHeadline?: string;
  solutionSubtext?: string;
  hideDeliverables?: boolean;
  hideComplementary?: boolean;
  processHeadline?: string;
  process?: { title: string; desc: string }[];
  ctaEyebrow?: string;
}

/* defaults */
const DEFAULT_DELIVERABLES: { icon: IconKey; title: string; desc: string }[] = [
  { icon: "Monitor",   title: "Lead Generation Websites & Landing Pages", desc: "Fast, mobile-first pages with click-to-call and quote forms, built to turn visitors into inquiries." },
  { icon: "Target",    title: "Google Ads & Meta Ads",                    desc: "Google Search, Local Services Ads where eligible, and Facebook/Instagram campaigns aimed at customers in your service area." },
  { icon: "MapPin",    title: "Local SEO & Google Maps Optimization",     desc: "Google Business Profile optimization, local SEO, and review strategy so nearby searchers can find and trust you." },
  { icon: "TrendingUp", title: "Organic Lead Generation",                 desc: "Service pages and helpful content that bring in inquiries without paying for every click." },
  { icon: "Search",    title: "AI Search Optimization",                   desc: "Clear, structured content so ChatGPT, Google AI Overviews and other AI tools can understand and recommend your business." },
  { icon: "BarChart3", title: "Conversion Tracking & Optimization",       desc: "Call and form tracking that shows which channels produce real jobs, plus ongoing conversion improvements." },
];

const OTHER_INDUSTRIES: { name: string; href: string }[] = [
  { name: "Electricians", href: "/industries/electricians" },
  { name: "Plumbers", href: "/industries/plumbers" },
  { name: "HVAC", href: "/industries/hvac" },
  { name: "Painters", href: "/industries/painters" },
  { name: "Roofing Companies", href: "/industries/roofing" },
  { name: "Exterior & Siding Contractors", href: "/industries/exterior-services" },
  { name: "Locksmiths", href: "/industries/locksmiths" },
  { name: "General Contractors", href: "/industries/general-contractors" },
];

const DEFAULT_PROCESS = [
  { title: "Free consultation",  desc: "We review your current presence, competitors, and opportunities. No cost, no obligation." },
  { title: "Custom proposal",    desc: "A tailored plan with the channels, scope, and recommended ad investment for your market." },
  { title: "Foundation build",   desc: "Website and landing pages, Google Business Profile, and conversion tracking set up." },
  { title: "Launch campaigns",   desc: "Google and Meta campaigns go live, aimed at customers in your service area." },
  { title: "Measure & optimize", desc: "Reporting on calls and leads, continuous improvement, and scaling what works." },
];

const COMPLEMENTARY_SERVICES = [
  {
    title: "AI Receptionist",
    href: "/services/ai-automation",
    desc: "Answer every call 24/7, qualify the lead, book the appointment and transfer emergencies to your team, so the calls your marketing generates don't go to voicemail.",
  },
  {
    title: "Social Media Management",
    href: "/services/social-media-management",
    desc: "Short-form video of your projects, consistent posting and a professional presence that builds trust before customers ever pick up the phone.",
  },
];

const H2 = "text-[36px] md:text-[50px] font-bold leading-[1.02]";

/* component */
export default function IndustryFullPageTemplate({ config, children }: { config: IndustryFullConfig; children?: React.ReactNode }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPreviewDate, setSelectedPreviewDate] = useState<Date | undefined>(undefined);

  function openWithDate(d: Date) { setSelectedPreviewDate(d); setBookingOpen(true); }
  function openDefault() { setSelectedPreviewDate(undefined); setBookingOpen(true); }

  const process = config.process ?? DEFAULT_PROCESS;
  const childrenAfterHero = config.childrenPlacement === "afterHero";

  const deliverables = config.deliverables
    ? config.deliverables.map((d) => ({ ...d, icon: d.icon as IconKey }))
    : DEFAULT_DELIVERABLES;

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0b0b0b] text-white">
        <div className="max-w-[1200px] w-full mx-auto px-6 pt-32 md:pt-36">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-6 items-end">

            <div className="pb-4 lg:pb-16">
              <motion.p {...fadeUp(0)} className="eyebrow mb-6">{config.badge}</motion.p>

              <h1 className="text-[42px] sm:text-[54px] md:text-[64px] leading-[0.98] font-bold text-white uppercase">
                {config.headline}
                <br />
                <span className="text-[#E62222]">{config.headlineAccent}</span>
              </h1>

              <p className="mt-7 text-[17px] text-white/65 max-w-[500px] leading-relaxed">
                {config.subheadline}
              </p>

              <ul className="mt-6 flex flex-col gap-2">
                {config.heroCheckmarks.map((t) => (
                  <li key={t} className="flex items-center gap-3 text-white/80 text-[15px]">
                    <BrandMark className="w-3 text-[#E62222] flex-shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>

              <motion.div {...fadeUp(0.15)} className="mt-9 flex flex-col sm:flex-row items-start gap-3">
                <Link
                  href={config.heroCta?.href ?? "/contact"}
                  className="inline-flex items-center gap-2 bg-[#E62222] text-white rounded-md px-6 py-3.5 font-semibold text-[15px] hover:bg-[#C41C1C] transition-colors"
                >
                  {config.heroCta?.label ?? "Book a Free Consultation"} <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+16479512786"
                  className="inline-flex items-center gap-2 rounded-md px-5 py-3.5 text-[15px] font-semibold text-white border border-white/20 hover:border-white/60 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" /> 647-951-2786
                </a>
              </motion.div>

              <p className="mt-6 text-[13px] text-white/45">{config.heroNote ?? "No contracts. No obligation. Month-to-month."}</p>
            </div>

            <motion.div
              className="relative hidden lg:flex justify-end"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <BrandMark className="absolute bottom-[-8%] right-[-2%] w-[105%] max-w-[560px] text-[#E62222]" />
              <Image
                src="/team/team-hero.png"
                alt="Asad, Ali and Amir of Pure Marketing"
                width={558}
                height={447}
                priority
                className="relative w-full max-w-[500px] h-auto"
              />
            </motion.div>
          </div>
        </div>

        {/* Metrics rail */}
        <div className="relative border-t border-white/10 bg-[#0b0b0b]">
          <dl className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-3">
            {config.heroMetrics.map(({ label, val, chg }, i) => (
              <div
                key={label}
                className={`px-6 py-5 flex items-baseline gap-3 ${i > 0 ? "border-t sm:border-t-0 sm:border-l border-white/10" : ""}`}
              >
                <dd className="font-display text-[26px] font-bold text-white leading-none">{val}</dd>
                <dt className="text-[13px] text-white/55">
                  {label}
                  {chg && <span className="text-white/50">, {chg}</span>}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {childrenAfterHero && children}

      {/* THE PROBLEM */}
      {!config.hideProblem && (
        <section className="bg-[#f4f3f1] py-24 md:py-28">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-14">
              <motion.div {...fadeUp(0)}>
                <p className="eyebrow mb-4">The problem</p>
                <h2 className={`${H2} text-[#0d0d0d]`}>{config.problemHeadline}</h2>
              </motion.div>
              <motion.p {...fadeUp(0.1)} className="text-[16px] text-[#555] leading-relaxed max-w-[440px] md:pb-2">
                {config.problemSubtext}
              </motion.p>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-3 gap-x-10">
              {config.painPoints.map(({ title, desc }, i) => (
                <motion.li key={title} {...fadeUp(i * 0.08)} className="border-t-2 border-[#0d0d0d] pt-6 pb-8">
                  <span className="block text-[13px] font-semibold text-[#E62222] tabular-nums mb-4">0{i + 1}</span>
                  <h3 className="text-[22px] font-bold text-[#0d0d0d] mb-3 leading-tight">{title}</h3>
                  <p className="text-[15px] text-[#555] leading-relaxed">{desc}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* BOOKING */}
      <section className="bg-white py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center">
            <motion.div {...fadeUp(0)}>
              <p className="eyebrow mb-4">See how it works</p>
              <h2 className="text-[32px] md:text-[42px] font-bold leading-[1.05] text-[#0d0d0d] mb-6">
                Two minutes on how we help local businesses get more leads.
              </h2>
              <div className="relative rounded-xl overflow-hidden aspect-video border border-black/10 bg-black">
                <YouTubeFacade id="dCJCZmdhcNM" title="How We Help Local Businesses Generate More Leads" />
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.1)}>
              <BookingPreviewCard onPickDate={openWithDate} onOpen={openDefault} />
            </motion.div>
          </div>
        </div>
      </section>

      <BookCallModal
        isOpen={bookingOpen}
        onClose={() => { setBookingOpen(false); setSelectedPreviewDate(undefined); }}
        defaultDate={selectedPreviewDate}
      />

      {/* THE SOLUTION */}
      <section className="bg-[#0b0b0b] text-white py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-14">
            <motion.div {...fadeUp(0)}>
              <p className="eyebrow mb-4">{config.solutionEyebrow ?? "The solution"}</p>
              <h2 className={`${H2} text-white`}>{config.solutionHeadline ?? `One system. Not ${config.growthSteps.length} separate services.`}</h2>
            </motion.div>
            <motion.p {...fadeUp(0.1)} className="text-[16px] text-white/60 leading-relaxed max-w-[440px] md:pb-2">
              {config.solutionSubtext ??
                "Each part feeds the next, so the whole thing gets stronger every month instead of resetting every time a campaign ends."}
            </motion.p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {config.growthSteps.map(({ num, icon, title, desc }, i) => {
              const Icon = ICON_MAP[icon as IconKey];
              return (
                <motion.li
                  key={num}
                  {...fadeUp((i % 2) * 0.08)}
                  className="grid grid-cols-[56px_1fr] gap-x-4 border-t border-white/15 pt-7 pb-9"
                >
                  <span className="font-display text-[15px] font-bold text-[#E62222] tabular-nums pt-1">{num}</span>
                  <div>
                    <h3 className="text-[22px] font-bold text-white mb-2 flex items-center gap-3">
                      {Icon && <Icon className="w-5 h-5 text-white/40 flex-shrink-0" />}
                      {title}
                    </h3>
                    <p className="text-[15px] text-white/60 leading-relaxed">{desc}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>

      {!childrenAfterHero && children}

      {/* VIDEO TESTIMONIALS */}
      <VideoTestimonials />

      {/* WHAT'S INCLUDED */}
      {!config.hideDeliverables && (
      <section className="bg-white py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
          <motion.div {...fadeUp(0)} className="lg:sticky lg:top-28 self-start">
            <p className="eyebrow mb-4">Everything you get</p>
            <h2 className={`${H2} text-[#0d0d0d]`}>
              One system.
              <br />
              <span className="text-[#E62222]">Everything included.</span>
            </h2>
            <p className="mt-6 text-[16px] text-[#555] leading-relaxed max-w-[420px]">
              Six components working as one customer acquisition system, built and managed for you, with
              scope tailored to your market.
            </p>
            <Link
              href="/contact?request=proposal"
              className="mt-8 inline-flex items-center gap-2 bg-[#E62222] text-white rounded-md px-6 py-3.5 font-semibold text-[15px] hover:bg-[#C41C1C] transition-colors"
            >
              Request a Custom Proposal <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <ul className="border-t border-[#dedede]">
            {deliverables.map(({ icon, title, desc }, i) => {
              const Icon = ICON_MAP[icon as IconKey];
              return (
                <motion.li
                  key={title}
                  {...fadeUp(i * 0.04)}
                  className="grid grid-cols-[44px_1fr] gap-x-4 border-b border-[#dedede] py-6"
                >
                  <span className="w-10 h-10 rounded-md bg-[#f4f3f1] flex items-center justify-center">
                    {Icon && <Icon className="w-5 h-5 text-[#E62222]" />}
                  </span>
                  <div>
                    <h3 className="text-[19px] font-bold text-[#0d0d0d] leading-tight mb-1.5">{title}</h3>
                    <p className="text-[15px] text-[#555] leading-relaxed">{desc}</p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>
      )}

      {/* PROCESS */}
      <section className="bg-[#0b0b0b] text-white py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div {...fadeUp(0)} className="mb-14 max-w-[640px]">
            <p className="eyebrow mb-4">Our process</p>
            <h2 className={`${H2} text-white`}>{config.processHeadline ?? "How we build your customer acquisition system."}</h2>
          </motion.div>

          <ol className={`grid grid-cols-1 sm:grid-cols-2 ${process.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5"} gap-x-8`}>
            {process.map(({ title, desc }, i) => (
              <motion.li key={title} {...fadeUp(i * 0.06)} className="relative border-t border-white/15 pt-7 pb-10">
                <BrandMark className="absolute -top-[7px] left-0 w-4 text-[#E62222]" />
                <span
                  className="block font-display text-[52px] leading-none font-bold text-transparent mb-4"
                  style={{ WebkitTextStroke: "1px rgba(255,255,255,0.35)" }}
                  aria-hidden
                >
                  0{i + 1}
                </span>
                <h3 className="text-[19px] font-bold text-white mb-2">{title}</h3>
                <p className="text-[14px] text-white/60 leading-relaxed">{desc}</p>
              </motion.li>
            ))}
          </ol>

          <motion.div {...fadeUp(0.2)} className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-[#0d0d0d] rounded-md px-6 py-3.5 font-semibold text-[15px] hover:bg-white/90 transition-colors self-start"
            >
              Book a Free Consultation <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-white/45 text-sm">Month-to-month. No pressure to sign anything.</p>
          </motion.div>
        </div>
      </section>

      {/* COMPLEMENTARY SERVICES */}
      {!config.hideComplementary && (
      <section className="bg-[#f4f3f1] py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-12">
            <motion.div {...fadeUp(0)}>
              <p className="eyebrow mb-4">Complete the system</p>
              <h2 className={`${H2} text-[#0d0d0d]`}>Get more from every lead.</h2>
            </motion.div>
            <motion.p {...fadeUp(0.1)} className="text-[16px] text-[#555] leading-relaxed max-w-[440px] md:pb-2">
              Lead generation is our flagship for {config.industry.toLowerCase()}. These two services make it work even harder.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {COMPLEMENTARY_SERVICES.map(({ title, href, desc }) => (
              <Link
                key={href}
                href={href}
                className="group border-t-2 border-[#0d0d0d] pt-6 pb-8 flex flex-col"
              >
                <span className="flex items-center justify-between gap-4 mb-3">
                  <h3 className="text-[24px] font-bold text-[#0d0d0d] group-hover:text-[#E62222] transition-colors">{title}</h3>
                  <span className="w-10 h-10 rounded-full border border-[#0d0d0d]/20 flex items-center justify-center group-hover:bg-[#E62222] group-hover:border-[#E62222] group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </span>
                <p className="text-[15px] text-[#555] leading-relaxed max-w-[480px]">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* RELATED INDUSTRIES */}
      <section className="bg-white py-16 border-t border-[#e6e6e6]">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-20">
          <div>
            <p className="eyebrow mb-3">Other industries we serve</p>
            <h2 className="text-[28px] md:text-[34px] font-bold leading-[1.05] text-[#0d0d0d]">
              Local lead generation for other trades.
            </h2>
          </div>
          <div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
              {OTHER_INDUSTRIES.filter((i) => i.name !== config.industry).map((i) => (
                <li key={i.href}>
                  <Link
                    href={i.href}
                    className="group flex items-center justify-between border-b border-[#e6e6e6] py-3 text-[15px] font-medium text-[#222] hover:text-[#E62222] transition-colors"
                  >
                    {i.name}
                    <ArrowRight className="w-4 h-4 text-[#bbb] group-hover:text-[#E62222] transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-semibold">
              <Link href="/services/lead-generation" className="text-[#E62222] hover:underline">Lead Generation &amp; Customer Acquisition</Link>
              <Link href="/results" className="text-[#E62222] hover:underline">See client results</Link>
              <Link href="/contact" className="text-[#E62222] hover:underline">Contact us</Link>
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#E62222] py-20 md:py-24 relative overflow-hidden">
        <BrandMark className="absolute -right-24 -bottom-32 w-[560px] text-[#C41C1C] pointer-events-none" />
        <div className="relative max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center">
            <div>
              <motion.p {...fadeUp(0)} className="text-white/80 text-[12px] font-bold uppercase tracking-[0.16em] mb-5">
                {config.ctaEyebrow ?? "Your competitors are already marketing"}
              </motion.p>
              <motion.h2 {...fadeUp(0.08)} className="text-[38px] md:text-[54px] font-bold text-white leading-[1] uppercase mb-6">
                {config.ctaHeadline.split("\n").map((line, i, arr) => (
                  <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
                ))}
              </motion.h2>
              <motion.p {...fadeUp(0.14)} className="text-white/85 text-[17px] max-w-[500px] mb-8 leading-relaxed">
                {config.ctaSubtext}
              </motion.p>
              <motion.div {...fadeUp(0.2)} className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#E62222] rounded-md px-6 py-3.5 font-semibold text-[15px] hover:bg-white/90 transition-colors"
                >
                  Book a Free Consultation <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+16479512786"
                  className="inline-flex items-center justify-center gap-2 border border-white/60 text-white rounded-md px-6 py-3.5 font-semibold text-[15px] hover:bg-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4" /> Call 647-951-2786
                </a>
              </motion.div>
            </div>

            <motion.div {...fadeUp(0.1)}>
              <BookingPreviewCard onPickDate={openWithDate} onOpen={openDefault} onRed />
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}
