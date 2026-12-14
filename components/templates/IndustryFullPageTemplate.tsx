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
  BarChart2,
  Eye,
  Users,
  Shield,
  DollarSign,
  Video,
  Phone,
  Award,
  Clock,
  Bot,
} from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import AutoCarousel from "@/components/ui/AutoCarousel";
import VideoTestimonials from "@/components/sections/VideoTestimonials";

const BookCallModal = dynamic(() => import("@/components/ui/BookCallModal"), { ssr: false });

const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const PREVIEW_TIMES = ["8:00 AM", "10:00 AM", "2:00 PM", "6:00 PM"];

function getNextFiveWeekdays() {
  const result: Date[] = [];
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (result.length < 5) {
    if (d.getDay() !== 0 && d.getDay() !== 6) result.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return result;
}

/* ── fade-up helper ───────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay },
});

/* ── icon map ─────────────────────────────────────────────── */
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

/* ── config interface ─────────────────────────────────────── */
export interface IndustryFullConfig {
  industry: string;

  // Hero
  badge: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  heroCheckmarks: [string, string, string];
  dashboard: {
    url: string;
    headline: string;
    headlineAccent: string;
    tagline: string;
    cta: string;
    sources: { label: string; val: string }[];
  };
  heroMetrics: { label: string; val: string; chg: string }[];

  // Stats band
  bandStats: { value: string; label: string }[];

  // Problem section
  hideProblem?: boolean;
  problemHeadline: string;
  problemSubtext: string;
  painPoints: { icon: string; title: string; desc: string }[];

  // Video section
  videoLabel: string;
  videoTitle: string;
  videoDesc: string;
  videoBullets: [string, string, string, string];

  // 9-step growth system
  growthSteps: { num: string; icon: string; title: string; desc: string }[];

  // Results/testimonials
  resultsHeadline: string;
  results: { metric: string; label: string; client: string; detail: string }[];
  videoReviews: { name: string; company: string; result: string; dur: string }[];

  // Deliverables (optional, falls back to shared defaults)
  deliverables?: { icon: string; title: string; desc: string }[];

  // Final CTA
  ctaHeadline: string;
  ctaSubtext: string;
}

/* ── defaults ─────────────────────────────────────────────── */
const DEFAULT_DELIVERABLES: { icon: IconKey; title: string; desc: string }[] = [
  { icon: "Monitor",   title: "Lead Generation Websites & Landing Pages", desc: "Fast, mobile-first pages with click-to-call and quote forms, built to turn visitors into inquiries." },
  { icon: "Target",    title: "Google Ads & Meta Ads",                    desc: "Google Search, Local Services Ads where eligible, and Facebook/Instagram campaigns aimed at customers in your service area." },
  { icon: "MapPin",    title: "Local SEO & Google Maps Optimization",     desc: "Google Business Profile optimization, local SEO, and review strategy so nearby searchers can find and trust you." },
  { icon: "TrendingUp", title: "Organic Lead Generation",                 desc: "Service pages and helpful content that bring in inquiries without paying for every click." },
  { icon: "Search",    title: "AI Search Optimization",                   desc: "Clear, structured content so ChatGPT, Google AI Overviews and other AI tools can understand and recommend your business." },
  { icon: "BarChart3", title: "Conversion Tracking & Optimization",       desc: "Call and form tracking that shows which channels produce real jobs, plus ongoing conversion improvements." },
];

const DEFAULT_INCLUDED = [
  "Lead Generation Websites",
  "Google Ads & Meta Ads",
  "Local SEO & Google Maps",
  "Organic Lead Generation",
  "AI Search Optimization",
  "Conversion Tracking",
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
  { num: "01", title: "Free Consultation",     desc: "We review your current presence, competitors, and opportunities. No cost, no obligation." },
  { num: "02", title: "Custom Proposal",       desc: "A tailored plan with the channels, scope, and recommended ad investment for your market." },
  { num: "03", title: "Foundation Build",      desc: "Website and landing pages, Google Business Profile, and conversion tracking set up." },
  { num: "04", title: "Launch Campaigns",      desc: "Google and Meta campaigns go live, aimed at customers in your service area." },
  { num: "05", title: "Measure & Optimize",    desc: "Reporting on calls and leads, continuous improvement, and scaling what works." },
];

const COMPLEMENTARY_SERVICES = [
  {
    icon: Bot,
    title: "AI Receptionist",
    href: "/services/ai-automation",
    desc: "Answer every call 24/7, qualify the lead, book the appointment and transfer emergencies to your team, so the calls your marketing generates don't go to voicemail.",
  },
  {
    icon: Share2,
    title: "Social Media Management",
    href: "/services/social-media-management",
    desc: "Short-form video of your projects, consistent posting and a professional presence that builds trust before customers ever pick up the phone.",
  },
];

/* ── component ────────────────────────────────────────────── */
export default function IndustryFullPageTemplate({ config, children }: { config: IndustryFullConfig; children?: React.ReactNode }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPreviewDate, setSelectedPreviewDate] = useState<Date | undefined>(undefined);
  const dates = getNextFiveWeekdays();

  function openWithDate(d: Date) { setSelectedPreviewDate(d); setBookingOpen(true); }
  function openDefault() { setSelectedPreviewDate(undefined); setBookingOpen(true); }

  const deliverables = config.deliverables
    ? config.deliverables.map((d) => ({ ...d, icon: d.icon as IconKey }))
    : DEFAULT_DELIVERABLES;

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">

      {/* ══════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center bg-[#080808] overflow-hidden pt-24 pb-20">
        {/* ambient glow */}
        <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-accent-primary/8 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-accent-primary/5 blur-[100px] pointer-events-none" />
        {/* grid */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="relative z-10 max-w-[1240px] mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── left ── */}
          <div className="flex flex-col gap-8">
            <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2.5 border border-accent-primary/30 bg-accent-primary/8 rounded-full px-4 py-1.5 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-primary animate-pulse" />
              <span className="text-accent-primary text-[11px] font-bold uppercase tracking-[0.2em]">{config.badge}</span>
            </motion.div>

            <motion.h1 {...fadeUp(0.08)} className="text-[44px] md:text-[64px] font-black text-white leading-[1.02] tracking-[-0.02em]">
              {config.headline}<br />
              <span className="text-accent-primary">{config.headlineAccent}</span>
            </motion.h1>

            <motion.p {...fadeUp(0.16)} className="text-[17px] text-[#888] leading-relaxed max-w-[480px]">
              {config.subheadline}
            </motion.p>

            <motion.div {...fadeUp(0.22)} className="flex flex-wrap gap-4">
              {config.heroCheckmarks.map((t) => (
                <div key={t} className="flex items-center gap-2 text-[#bbb] text-[14px]">
                  <CheckCircle className="w-4 h-4 text-accent-primary flex-shrink-0" />
                  {t}
                </div>
              ))}
            </motion.div>

            <motion.div {...fadeUp(0.28)} className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link href="/contact" className="group inline-flex items-center justify-center gap-2 bg-accent-primary hover:bg-[#d9531e] text-white font-bold text-[15px] rounded-xl px-8 py-4 transition-all duration-300 shadow-2xl shadow-accent-primary/25">
                Book a Free Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <a href="tel:+16479512786" className="inline-flex items-center justify-center gap-2 border border-white/15 text-white/70 hover:border-white/30 hover:text-white rounded-xl px-6 py-4 text-[15px] transition-all duration-300">
                +1 647-951-2786
              </a>
            </motion.div>

            <motion.p {...fadeUp(0.34)} className="text-[#555] text-[13px]">
              No contracts &nbsp;·&nbsp; No obligation &nbsp;·&nbsp; Month-to-month
            </motion.p>
          </div>

          {/* ── right — team photo ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex flex-col gap-6 items-center"
          >
            {/* Team photo */}
            <div className="relative w-full">
              {/* Subtle glow behind photo */}
              <div className="absolute inset-0 rounded-3xl bg-accent-primary/15 blur-2xl scale-90 pointer-events-none" />
              <div className="relative rounded-3xl overflow-hidden">
                <Image
                  src="/team/team-hero.png"
                  alt="Pure Marketing Team"
                  width={560}
                  height={480}
                  className="w-full h-auto object-contain"
                  priority
                />
              </div>
            </div>

            {/* Trust badge row */}
            <div className="flex flex-col gap-3 w-full">
              <div className="grid grid-cols-3 gap-3">
                {config.heroMetrics.map(({ label, val, chg }) => (
                  <div key={label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center">
                    <p className="text-white font-black text-[22px] leading-none">{val}</p>
                    <p className="text-emerald-400 text-[11px] font-semibold mt-1">{chg}</p>
                    <p className="text-[#555] text-[10px] mt-1 uppercase tracking-wider">{label}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 flex items-center justify-center gap-3">
                <div className="flex -space-x-2">
                  {["bg-orange-400","bg-orange-500","bg-amber-500"].map((c, i) => (
                    <div key={i} className={`w-7 h-7 rounded-full border-2 border-[#080808] ${c} flex items-center justify-center text-white text-[10px] font-bold`}>
                      {["A","M","S"][i]}
                    </div>
                  ))}
                </div>
                <p className="text-[#666] text-[12px]">Strategy. Systems. Growth.</p>
                <div className="flex gap-0.5 ml-auto">
                  {Array.from({length:5}).map((_,i)=>(
                    <Star key={i} className="w-3 h-3 text-accent-primary fill-accent-primary" />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          STATS BAND
      ══════════════════════════════════════════════════════ */}
      <section className="bg-accent-primary py-5">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-white/20">
            {config.bandStats.map(({ value, label }, i) => (
              <motion.div key={label} {...fadeUp(i * 0.08)} className="flex flex-col items-center text-center py-4 px-6">
                <span className="text-white font-black text-[32px] leading-none">{value}</span>
                <span className="text-white/75 text-[12px] mt-1 font-medium">{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          THE PROBLEM
      ══════════════════════════════════════════════════════ */}
      {!config.hideProblem && <section className="bg-[#0d0d0d] py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#F06428 1px,transparent 1px)", backgroundSize: "32px 32px" }} />
        <div className="relative z-10 max-w-[1240px] mx-auto px-6">
          <div className="text-center mb-16">
            <motion.p {...fadeUp(0)} className="text-accent-primary text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Problem</motion.p>
            <motion.h2 {...fadeUp(0.08)} className="text-[32px] md:text-[52px] font-black text-white leading-tight tracking-tight">
              {config.problemHeadline}
            </motion.h2>
            <motion.p {...fadeUp(0.14)} className="text-[#555] text-[16px] mt-4 max-w-[480px] mx-auto">
              {config.problemSubtext}
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {config.painPoints.map(({ icon, title, desc }, i) => {
              const Icon = ICON_MAP[icon as IconKey];
              return (
                <motion.div key={title} {...fadeUp(i * 0.1)}
                  className="group relative rounded-2xl border border-white/8 bg-white/[0.03] p-8 hover:border-accent-primary/30 hover:bg-white/[0.05] transition-all duration-400 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-accent-primary/5 blur-2xl group-hover:bg-accent-primary/10 transition-all duration-500 pointer-events-none" />
                  <div className="w-14 h-14 rounded-2xl bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center mb-6 group-hover:bg-accent-primary/20 transition-colors duration-300">
                    {Icon && <Icon className="w-6 h-6 text-accent-primary" />}
                  </div>
                  <h3 className="text-white font-bold text-[20px] mb-3 leading-tight">{title}</h3>
                  <p className="text-[#666] text-[14px] leading-relaxed">{desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>}

      {/* ══════════════════════════════════════════════════════
          BOOKING SECTION
      ══════════════════════════════════════════════════════ */}
      <section className="bg-white py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center">

            {/* LEFT: Video player */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl overflow-hidden aspect-video border border-black/10 shadow-2xl"
            >
              <iframe
                src="https://www.youtube.com/embed/dCJCZmdhcNM"
                title="How We Help Local Businesses Generate More Leads"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </motion.div>

            {/* RIGHT: Booking card — identical to homepage */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-[#111] border border-white/[0.08] rounded-3xl overflow-hidden shadow-2xl"
            >
              {/* Card header */}
              <div className="px-7 py-5 border-b border-white/[0.07] flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F06428] flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-white text-[15px] font-bold leading-tight">Book a Free Strategy Call</p>
                  <p className="text-white/30 text-[11px]">30 min · Google Meet · Mon–Fri, 8am–8pm EST</p>
                </div>
              </div>

              <div className="px-7 pt-6 pb-7">
                <p className="text-white/30 text-[10px] uppercase tracking-widest font-semibold mb-3 flex items-center gap-1.5">
                  <Clock className="w-3 h-3" /> Click a date to book
                </p>
                <div className="grid grid-cols-5 gap-2 mb-6">
                  {dates.map((d, i) => (
                    <button
                      key={i}
                      onClick={() => openWithDate(d)}
                      className={`flex flex-col items-center py-3 rounded-2xl border transition-all duration-200 cursor-pointer ${
                        i === 0
                          ? "bg-[#F06428] border-[#F06428] hover:bg-[#D9531E]"
                          : "border-white/[0.07] bg-white/[0.02] hover:border-[#F06428]/60 hover:bg-white/[0.05]"
                      }`}
                    >
                      <span className={`text-[9px] font-bold uppercase tracking-wider ${i === 0 ? "text-white/75" : "text-white/20"}`}>
                        {DAYS_SHORT[d.getDay()]}
                      </span>
                      <span className={`text-[20px] font-black mt-0.5 leading-none ${i === 0 ? "text-white" : "text-white/55"}`}>
                        {d.getDate()}
                      </span>
                      <span className={`text-[9px] mt-0.5 ${i === 0 ? "text-white/65" : "text-white/20"}`}>
                        {MONTHS_SHORT[d.getMonth()]}
                      </span>
                    </button>
                  ))}
                </div>

                <p className="text-white/30 text-[10px] uppercase tracking-widest font-semibold mb-3 flex items-center gap-1.5">
                  <Clock className="w-3 h-3" /> Available times · Toronto (EST)
                </p>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {PREVIEW_TIMES.map((t, i) => (
                    <button
                      key={i}
                      onClick={openDefault}
                      className={`py-2.5 rounded-xl border text-[13px] font-medium text-center transition-all duration-150 cursor-pointer ${
                        i === 0
                          ? "border-[#F06428]/40 text-[#F06428] hover:bg-[#F06428]/10"
                          : "border-white/[0.07] text-white/30 hover:border-[#F06428]/40 hover:text-white/60"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <button
                  onClick={openDefault}
                  className="w-full bg-[#F06428] hover:bg-[#D9531E] text-white rounded-xl py-4 font-bold text-[15px] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#F06428]/20"
                >
                  Pick Your Time
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-white/20 text-[11px] text-center mt-3">
                  Free · No credit card · Cancel any time
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      <BookCallModal
        isOpen={bookingOpen}
        onClose={() => { setBookingOpen(false); setSelectedPreviewDate(undefined); }}
        defaultDate={selectedPreviewDate}
      />

      {/* ══════════════════════════════════════════════════════
          9-STEP SYSTEM
      ══════════════════════════════════════════════════════ */}
      <section className="bg-[#080808] py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent-primary/5 blur-[120px] pointer-events-none" />
        <div className="relative z-10 max-w-[1240px] mx-auto px-6">
          <div className="text-center mb-16">
            <motion.p {...fadeUp(0)} className="text-accent-primary text-[11px] font-bold uppercase tracking-[0.2em] mb-4">The Solution</motion.p>
            <motion.h2 {...fadeUp(0.08)} className="text-[32px] md:text-[52px] font-black text-white leading-tight tracking-tight">
              One System. Four Capabilities.
            </motion.h2>
            <motion.p {...fadeUp(0.14)} className="text-[#555] text-[16px] mt-4 max-w-[540px] mx-auto">
              Not four separate services. One coordinated system designed to work together, like one compounding machine that gets stronger every month.
            </motion.p>
          </div>

          <AutoCarousel
            dark
            perPage={2}
            interval={3200}
            items={config.growthSteps.map(({ num, icon, title, desc }) => {
              const Icon = ICON_MAP[icon as IconKey];
              return (
                <div
                  key={num}
                  className="group relative rounded-2xl border border-white/8 bg-white/[0.03] p-7 hover:border-accent-primary/40 hover:bg-white/[0.06] transition-all duration-300 overflow-hidden cursor-default h-full"
                >
                  <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-accent-primary/0 group-hover:bg-accent-primary/8 blur-2xl transition-all duration-500 pointer-events-none" />
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center group-hover:bg-accent-primary/20 transition-colors duration-300">
                      {Icon && <Icon className="w-5 h-5 text-accent-primary" />}
                    </div>
                    <span className="text-[#2a2a2a] text-[40px] font-black leading-none select-none">{num}</span>
                  </div>
                  <h3 className="text-white font-bold text-[18px] mb-2">{title}</h3>
                  <p className="text-[#555] text-[13px] leading-relaxed">{desc}</p>
                  <div className="mt-5 pt-4 border-t border-white/5">
                    <span className="text-accent-primary text-[12px] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all duration-200">
                      Included in your system <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          />
        </div>
      </section>

      {children}

      {/* ══════════════════════════════════════════════════════
          VIDEO TESTIMONIALS
      ══════════════════════════════════════════════════════ */}
      <VideoTestimonials />

      {/* ══════════════════════════════════════════════════════
          WHAT'S INCLUDED (DELIVERABLES)
      ══════════════════════════════════════════════════════ */}
      <section className="bg-white py-24">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

            <motion.div {...fadeUp(0)} className="flex flex-col gap-6">
              <span className="text-accent-primary text-[11px] font-bold uppercase tracking-[0.2em]">Everything You Get</span>
              <h2 className="text-[32px] md:text-[48px] font-black text-[#0d0d0d] leading-tight tracking-tight">
                One System.<br />
                <span className="text-accent-primary">Everything Included.</span>
              </h2>
              <p className="text-[#666] text-[16px] leading-relaxed max-w-[440px]">
                Six components working as one customer acquisition system, built and managed for you, with scope tailored to your market.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                {DEFAULT_INCLUDED.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-accent-primary/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-3 h-3 text-accent-primary" />
                    </div>
                    <span className="text-[#333] text-[13px] font-medium leading-tight">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="group inline-flex items-center gap-2 bg-accent-primary hover:bg-[#d9531e] text-white font-bold text-[15px] rounded-xl px-8 py-4 transition-all duration-300 w-fit shadow-xl shadow-accent-primary/25 mt-2">
                Get Started Today
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>

            <motion.div {...fadeUp(0.1)}>
              <AutoCarousel
                perPage={2}
                interval={3800}
                items={deliverables.map(({ icon, title, desc }) => {
                  const Icon = ICON_MAP[icon as IconKey];
                  return (
                    <div
                      key={title}
                      className="group rounded-2xl border border-[#ebebeb] bg-[#fafafa] p-5 hover:border-accent-primary/30 hover:bg-white hover:shadow-lg transition-all duration-300 h-full"
                    >
                      <div className="w-10 h-10 rounded-xl bg-accent-primary/[0.08] flex items-center justify-center mb-4 group-hover:bg-accent-primary/15 transition-colors duration-300">
                        {Icon && <Icon className="w-5 h-5 text-accent-primary" />}
                      </div>
                      <h3 className="text-[#0d0d0d] font-bold text-[14px] mb-1 leading-tight">{title}</h3>
                      <p className="text-[#888] text-[12px] leading-relaxed">{desc}</p>
                    </div>
                  );
                })}
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PROCESS
      ══════════════════════════════════════════════════════ */}
      <section className="bg-[#0d0d0d] py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative z-10 max-w-[1240px] mx-auto px-6">
          <div className="text-center mb-16">
            <motion.p {...fadeUp(0)} className="text-accent-primary text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Our Process</motion.p>
            <motion.h2 {...fadeUp(0.08)} className="text-[32px] md:text-[52px] font-black text-white leading-tight tracking-tight">
              How We Build Your Customer Acquisition System
            </motion.h2>
          </div>

          <div className="relative">
            {/* connecting line */}
            <div className="hidden lg:block absolute top-[52px] left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-accent-primary/30 to-transparent" />

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {DEFAULT_PROCESS.map(({ num, title, desc }, i) => (
                <motion.div key={num} {...fadeUp(i * 0.1)} className="flex flex-col items-center text-center gap-4 relative">
                  <div className="relative z-10 w-[52px] h-[52px] rounded-full border-2 border-accent-primary bg-[#0d0d0d] flex items-center justify-center shadow-lg shadow-accent-primary/20">
                    <span className="text-accent-primary font-black text-[13px]">{num}</span>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-[15px] mb-2">{title}</h3>
                    <p className="text-[#555] text-[12px] leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div {...fadeUp(0.5)} className="text-center mt-14">
            <Link href="/contact" className="group inline-flex items-center gap-2 border border-white/20 text-white hover:bg-white hover:text-[#0d0d0d] font-bold text-[14px] rounded-xl px-8 py-4 transition-all duration-300">
              Book a Free Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          COMPLEMENTARY SERVICES
      ══════════════════════════════════════════════════════ */}
      <section className="bg-[#f7f7f7] py-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <motion.div {...fadeUp(0)} className="text-center mb-10">
            <span className="text-accent-primary text-[11px] font-bold uppercase tracking-[0.2em]">Complete the System</span>
            <h2 className="text-[26px] md:text-[36px] font-black text-[#0d0d0d] leading-tight mt-3">
              Get More From Every Lead
            </h2>
            <p className="text-[#666] text-[16px] max-w-[600px] mx-auto mt-3">
              Lead generation is our flagship for {config.industry.toLowerCase()}. These services make it work even harder.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {COMPLEMENTARY_SERVICES.map(({ icon: Icon, title, href, desc }, i) => (
              <motion.div key={href} {...fadeUp(i * 0.08)}>
                <Link href={href} className="group flex flex-col h-full rounded-2xl border border-[#e8e8e8] bg-white p-7 hover:border-accent-primary/40 hover:shadow-xl transition-all duration-300">
                  <div className="w-11 h-11 rounded-xl bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-accent-primary" />
                  </div>
                  <h3 className="text-[19px] font-black text-[#0d0d0d] mb-2">{title}</h3>
                  <p className="text-sm text-[#666] leading-relaxed flex-grow">{desc}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-accent-primary group-hover:gap-3 transition-all">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          RELATED INDUSTRIES
      ══════════════════════════════════════════════════════ */}
      <section className="bg-white py-16 border-t border-[#ebebeb]">
        <div className="max-w-[1240px] mx-auto px-6">
          <motion.div {...fadeUp(0)} className="text-center mb-10">
            <span className="text-accent-primary text-[11px] font-bold uppercase tracking-[0.2em]">Other Industries We Serve</span>
            <h2 className="text-[24px] md:text-[30px] font-black text-[#0d0d0d] leading-tight mt-3">
              Local Lead Generation for Other Trades
            </h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {OTHER_INDUSTRIES.filter((i) => i.name !== config.industry).map((i) => (
              <Link
                key={i.href}
                href={i.href}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#333] border border-[#e0e0e0] rounded-full px-4 py-2 hover:border-accent-primary hover:text-accent-primary transition-colors duration-200"
              >
                {i.name}
                <ChevronRight className="w-3 h-3" />
              </Link>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 text-[13px] font-semibold">
            <Link href="/services/lead-generation" className="text-accent-primary hover:underline">Lead Generation &amp; Customer Acquisition</Link>
            <span className="text-[#ccc]">·</span>
            <Link href="/results" className="text-accent-primary hover:underline">See Client Results</Link>
            <span className="text-[#ccc]">·</span>
            <Link href="/contact" className="text-accent-primary hover:underline">Contact Us</Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          FINAL CTA
      ══════════════════════════════════════════════════════ */}
      <section className="bg-accent-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(#fff 1px,transparent 1px)", backgroundSize: "28px 28px" }} />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-[1240px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center">

            {/* LEFT: CTA text */}
            <div>
              <motion.p {...fadeUp(0)} className="text-white/70 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
                Your Competitors Are Already Marketing
              </motion.p>
              <motion.h2 {...fadeUp(0.08)} className="text-[32px] md:text-[48px] font-black text-white leading-tight tracking-tight mb-6">
                {config.ctaHeadline.split("\n").map((line, i, arr) => (
                  <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
                ))}
              </motion.h2>
              <motion.p {...fadeUp(0.14)} className="text-white/75 text-[17px] max-w-[500px] mb-8">
                {config.ctaSubtext}
              </motion.p>
              <motion.div {...fadeUp(0.2)} className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["bg-white/30","bg-white/25","bg-white/20","bg-white/15"].map((c, i) => (
                    <div key={i} className={`w-9 h-9 rounded-full border-2 border-accent-primary ${c} flex items-center justify-center text-white text-[11px] font-bold`}>
                      {["J","M","A","S"][i]}
                    </div>
                  ))}
                </div>
                <p className="text-white/70 text-[13px] text-left leading-tight max-w-[140px]">No obligation. Just real strategies.</p>
              </motion.div>
            </div>

            {/* RIGHT: Booking card */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-[#111] border border-white/[0.08] rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="px-7 py-5 border-b border-white/[0.07] flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-accent-primary" />
                </div>
                <div>
                  <p className="text-white text-[15px] font-bold leading-tight">Book a Free Strategy Call</p>
                  <p className="text-white/30 text-[11px]">30 min · Google Meet · Mon–Fri, 8am–8pm EST</p>
                </div>
              </div>

              <div className="px-7 pt-6 pb-7">
                <p className="text-white/30 text-[10px] uppercase tracking-widest font-semibold mb-3 flex items-center gap-1.5">
                  <Clock className="w-3 h-3" /> Click a date to book
                </p>
                <div className="grid grid-cols-5 gap-2 mb-6">
                  {dates.map((d, i) => (
                    <button
                      key={i}
                      onClick={() => openWithDate(d)}
                      className={`flex flex-col items-center py-3 rounded-2xl border transition-all duration-200 cursor-pointer ${
                        i === 0
                          ? "bg-white border-white hover:bg-white/90"
                          : "border-white/[0.07] bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.05]"
                      }`}
                    >
                      <span className={`text-[9px] font-bold uppercase tracking-wider ${i === 0 ? "text-accent-primary/75" : "text-white/20"}`}>
                        {DAYS_SHORT[d.getDay()]}
                      </span>
                      <span className={`text-[20px] font-black mt-0.5 leading-none ${i === 0 ? "text-accent-primary" : "text-white/55"}`}>
                        {d.getDate()}
                      </span>
                      <span className={`text-[9px] mt-0.5 ${i === 0 ? "text-accent-primary/65" : "text-white/20"}`}>
                        {MONTHS_SHORT[d.getMonth()]}
                      </span>
                    </button>
                  ))}
                </div>

                <p className="text-white/30 text-[10px] uppercase tracking-widest font-semibold mb-3 flex items-center gap-1.5">
                  <Clock className="w-3 h-3" /> Available times · Toronto (EST)
                </p>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {PREVIEW_TIMES.map((t, i) => (
                    <button
                      key={i}
                      onClick={openDefault}
                      className={`py-2.5 rounded-xl border text-[13px] font-medium text-center transition-all duration-150 cursor-pointer ${
                        i === 0
                          ? "border-white/40 text-white hover:bg-white/10"
                          : "border-white/[0.07] text-white/30 hover:border-white/30 hover:text-white/60"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <button
                  onClick={openDefault}
                  className="w-full bg-white hover:bg-white/90 text-accent-primary rounded-xl py-4 font-bold text-[15px] transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  Pick Your Time
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-white/20 text-[11px] text-center mt-3">
                  Free · No credit card · Cancel any time
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
}
