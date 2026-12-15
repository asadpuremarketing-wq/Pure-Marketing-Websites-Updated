"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight, Phone, ChevronDown, ChevronRight, Check,
  Globe, Megaphone, MapPin, Search, Sparkles, LineChart, Target,
  Video, ImageIcon, PenLine, CalendarClock, BarChart3, PhoneCall,
  CalendarCheck, MessageSquare, Filter, PhoneForwarded, Plug, Clock,
  ShieldCheck, TrendingUp, Users, Eye, Zap, Bot, Share2, Repeat, Moon,
  type LucideIcon,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import ContactSection from "@/components/sections/ContactSection";
import VideoTestimonials from "@/components/sections/VideoTestimonials";
import { CORE_SERVICES, type ServiceSlug } from "@/lib/services";
import { SOCIAL_CLIENTS } from "@/lib/social-clients";

/* ── icon registry (config is plain data so server pages can pass it) ── */
const ICONS = {
  Globe, Megaphone, MapPin, Search, Sparkles, LineChart, Target, Video,
  ImageIcon, PenLine, CalendarClock, BarChart3, PhoneCall, CalendarCheck,
  MessageSquare, Filter, PhoneForwarded, Plug, Clock, ShieldCheck,
  TrendingUp, Users, Eye, Zap, Bot, Share2, Repeat, Moon,
} satisfies Record<string, LucideIcon>;

export type ServiceIconKey = keyof typeof ICONS;

export interface ServicePageConfig {
  slug: ServiceSlug;
  hero: { label: string; title: string; accent: string; subtitle: string };
  intro: { heading: string; paragraphs: string[] };
  /** Factual, non-performance highlights (no invented metrics). */
  highlights: { value: string; label: string }[];
  visual: "system" | "social" | "calls";
  componentsLabel: string;
  componentsHeading: string;
  componentsIntro: string;
  components: { icon: ServiceIconKey; title: string; desc: string }[];
  benefitsLabel: string;
  benefitsHeading: string;
  benefits: { icon: ServiceIconKey; title: string; desc: string }[];
  proof: "videos" | "social" | "none";
  /**
   * Optional real recording (e.g. a sample AI receptionist call). The section
   * only renders when `src` is set. Use a genuine recording, never a mock-up.
   * Put the file in /public (e.g. /public/demos/ai-receptionist-demo.mp3).
   */
  demo?: { src: string; title: string; caption: string };
  audienceHeading: string;
  audienceIntro: string;
  audience: { name: string; href?: string }[];
  process: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}


/* Genuine Google reviews that mention social media work. Text unaltered. */
const SOCIAL_REVIEWS = [
  { name: "EXP AB", text: "I had a great experience working with Asad. He really understands social media marketing and content creation. He helped with creating engaging posts, improving brand visibility, and managing our online presence in a professional way.\n\nWhat I liked the most is that he focuses on practical strategies that actually bring results, not just posting for the sake of it. From content planning to execution, everything was handled smoothly.\n\nDefinitely recommend his services to anyone looking to grow their business online and build strong brand awareness." },
  { name: "Unnati Oza", text: "I have been dealing with Pure marketing from past 5-6 months. Asad has been handling my social media page and he has been very professional and easy to contact and connect when needed. I would recommend his service 100%." },
  { name: "Dennis Aboagye", text: "Excellent social media management service! Very professional, creative, and always responsive. Highly recommend for anyone looking to grow their online presence." },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.5, delay },
});

/* ── pieces ─────────────────────────────────────────────────── */
function AccordionItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`rounded-xl mb-3 overflow-hidden transition-all duration-200 ${
      isOpen
        ? "bg-background-card border border-accent-primary/30 border-l-[3px] border-l-accent-primary"
        : "bg-background-card border border-border"
    }`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left focus:outline-none group"
      >
        <h3 className="font-semibold text-[16px] text-text-primary group-hover:text-accent-primary transition-colors">
          {question}
        </h3>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="w-5 h-5 text-text-muted flex-shrink-0" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="px-6 pb-5 text-sm text-text-secondary leading-relaxed border-t border-border pt-4">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SystemVisual({ components }: { components: ServicePageConfig["components"] }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 md:p-8 shadow-2xl">
      <p className="text-[11px] font-bold uppercase tracking-widest text-accent-primary mb-1">One Connected System</p>
      <p className="text-white font-black text-[20px] mb-6">How the pieces work together</p>
      <div className="relative">
        <div className="absolute left-[19px] top-3 bottom-3 w-px bg-gradient-to-b from-accent-primary/50 via-accent-primary/20 to-accent-primary/50" />
        <div className="space-y-3">
          {components.map(({ icon, title }) => {
            const Icon = ICONS[icon];
            return (
              <div key={title} className="relative flex items-center gap-4">
                <div className="relative z-10 w-10 h-10 rounded-xl bg-[#151515] border border-accent-primary/30 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-accent-primary" />
                </div>
                <span className="text-white/80 text-[14px] font-semibold">{title}</span>
              </div>
            );
          })}
          <div className="relative flex items-center gap-4 pt-1">
            <div className="relative z-10 w-10 h-10 rounded-xl bg-accent-primary flex items-center justify-center flex-shrink-0 shadow-lg shadow-accent-primary/30">
              <Check className="w-4 h-4 text-white" />
            </div>
            <span className="text-white text-[15px] font-black">More calls, estimates &amp; booked jobs</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CallsVisual() {
  const steps = [
    { icon: PhoneCall, text: "Call answered instantly, day or night" },
    { icon: MessageSquare, text: "Caller's needs understood and answered" },
    { icon: Filter, text: "Lead qualified with your questions" },
    { icon: CalendarCheck, text: "Appointment booked in your calendar" },
    { icon: Plug, text: "Details logged to your CRM" },
    { icon: PhoneForwarded, text: "Urgent calls transferred to your team" },
  ];
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] overflow-hidden shadow-2xl">
      <div className="px-6 py-4 border-b border-white/[0.07] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-accent-primary/15 border border-accent-primary/30 flex items-center justify-center">
            <Bot className="w-4 h-4 text-accent-primary" />
          </div>
          <div>
            <p className="text-white text-[14px] font-bold leading-tight">AI Receptionist</p>
            <p className="text-white/40 text-[11px]">Incoming call · after hours</p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live
        </span>
      </div>
      <div className="p-6 space-y-3">
        {steps.map(({ icon: Icon, text }, i) => (
          <motion.div
            key={text}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.15 + i * 0.12 }}
            className="flex items-center gap-3 rounded-xl bg-white/[0.04] border border-white/[0.06] px-4 py-3"
          >
            <Icon className="w-4 h-4 text-accent-primary flex-shrink-0" />
            <span className="text-white/75 text-[13px]">{text}</span>
          </motion.div>
        ))}
      </div>
      <p className="px-6 pb-5 text-white/30 text-[11px]">Illustrative call flow. Every setup is configured to your business.</p>
    </div>
  );
}

function SocialVisual() {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[11px] font-bold uppercase tracking-widest text-accent-primary mb-1">Brands we manage</p>
      {SOCIAL_CLIENTS.map((client) => (
        <a
          key={client.name}
          href={client.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="group bg-white/[0.04] border border-white/10 rounded-xl p-4 flex items-center gap-4 hover:border-accent-primary/40 hover:bg-white/[0.07] transition-all duration-200"
        >
          <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-accent-primary/10">
            <Image src={client.screenshot} alt={`${client.name} Instagram profile`} fill sizes="48px" className="object-cover object-top" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-sm text-white truncate">{client.name}</p>
            <p className="text-xs text-white/40">{client.category} · {client.location}</p>
          </div>
          <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-accent-primary transition-colors flex-shrink-0" />
        </a>
      ))}
    </div>
  );
}

function SocialProof() {
  return (
    <section className="bg-background-primary py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div {...fadeUp(0)} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow mb-3">Real Work, Real Clients</p>
            <h2 className="text-[30px] md:text-[40px] font-black text-text-primary leading-tight">Brands We Manage</h2>
          </div>
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-text-muted hover:text-accent-primary transition-colors">
            View full portfolio <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SOCIAL_CLIENTS.map((client, i) => (
            <motion.a
              key={client.name}
              {...fadeUp(i * 0.07)}
              href={client.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-background-card border border-border rounded-2xl overflow-hidden hover:border-accent-primary/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-background-secondary">
                <Image
                  src={client.screenshot}
                  alt={`${client.name} Instagram feed managed by Pure Marketing`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[14px] text-text-primary leading-tight">{client.name}</p>
                  <p className="text-xs text-text-muted mt-0.5">{client.category} · {client.location}</p>
                </div>
                <span className="text-[10px] font-semibold text-accent-primary bg-accent-primary/10 border border-accent-primary/20 rounded-full px-2.5 py-0.5 shrink-0">
                  View on Instagram
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div {...fadeUp(0)} className="mb-8">
          <p className="eyebrow mb-3">Google Reviews</p>
          <h2 className="text-[26px] md:text-[34px] font-black text-text-primary leading-tight">What Social Media Clients Say</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SOCIAL_REVIEWS.map((r, i) => (
            <motion.figure
              key={r.name}
              {...fadeUp(i * 0.08)}
              className="bg-white border border-[#e8e8e8] rounded-2xl p-6 flex flex-col"
            >
              <span className="text-[48px] font-black text-accent-primary leading-none select-none" aria-hidden>&ldquo;</span>
              <blockquote className="text-[14px] text-[#444] leading-relaxed flex-grow mb-5 whitespace-pre-line">{r.text}</blockquote>
              <figcaption className="border-t border-[#f0f0f0] pt-4 text-sm font-bold text-[#0d0d0d]">
                {r.name} <span className="font-normal text-[#999]">· Google review</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── template ───────────────────────────────────────────────── */
export default function ServicePageTemplate({ config }: { config: ServicePageConfig }) {
  const service = CORE_SERVICES.find((s) => s.slug === config.slug)!;
  const related = CORE_SERVICES.filter((s) => s.slug !== config.slug);
  const contactHref = `/contact?service=${config.slug}`;

  return (
    <div className="flex flex-col min-h-screen">
      <PageHero
        label={config.hero.label}
        title={config.hero.title}
        titleAccent={config.hero.accent}
        subtitle={config.hero.subtitle}
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: service.shortName }]}
        fadeToColor="#111111"
        actions={
          <>
            <Link href={contactHref} className="btn-primary inline-flex items-center justify-center gap-2">
              Book a Free Consultation <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`${contactHref}&request=proposal`}
              className="inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 font-semibold text-white border border-white/15 hover:border-white/35 hover:bg-white/[0.04] transition-all duration-300"
            >
              Request a Custom Proposal
            </Link>
          </>
        }
      />

      {/* ── INTRO ── */}
      <section className="bg-[#111] py-20 relative overflow-hidden">
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div {...fadeUp(0)}>
              <h2 className="text-[34px] md:text-[46px] font-bold text-white leading-[1.02] mb-6">{config.intro.heading}</h2>
              {config.intro.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="text-[17px] text-white/65 leading-relaxed mb-5">{p}</p>
              ))}
              <div className="grid grid-cols-3 gap-5 py-7 my-8 border-y border-white/[0.08]">
                {config.highlights.map((h) => (
                  <div key={h.label}>
                    <span className="font-display text-[34px] md:text-[40px] font-bold text-white leading-none block">{h.value}</span>
                    <span className="text-white/45 text-[11px] mt-1.5 leading-tight block">{h.label}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href={contactHref} className="btn-primary inline-flex items-center justify-center gap-2">
                  Book a Free Consultation <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="tel:+16479512786" className="flex items-center justify-center gap-2 border border-white/20 rounded-lg px-5 py-3 text-sm font-medium text-white/70 hover:border-accent-primary hover:text-accent-primary transition-colors">
                  <Phone className="w-4 h-4" /> +1 647-951-2786
                </a>
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.15)}>
              {config.visual === "system" && <SystemVisual components={config.components} />}
              {config.visual === "calls" && <CallsVisual />}
              {config.visual === "social" && <SocialVisual />}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ── */}
      <section className="bg-white py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div {...fadeUp(0)} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-14">
            <div>
              <p className="eyebrow mb-4">{config.componentsLabel}</p>
              <h2 className="text-[36px] md:text-[50px] font-bold text-[#0d0d0d] leading-[1.02]">{config.componentsHeading}</h2>
            </div>
            <p className="text-[16px] text-[#5c5c5c] leading-relaxed md:pb-2 max-w-[480px]">{config.componentsIntro}</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {config.components.map(({ icon, title, desc }, i) => {
              const Icon = ICONS[icon];
              return (
                <motion.div
                  key={title}
                  {...fadeUp(i * 0.06)}
                  className="group rounded-2xl border border-[#e8e8e8] bg-white p-7 hover:border-accent-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-5 h-5 text-accent-primary" />
                  </div>
                  <h3 className="text-[17px] font-black text-[#0d0d0d] leading-snug mb-2.5">{title}</h3>
                  <p className="text-sm text-[#666] leading-relaxed">{desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="bg-[#080808] py-20 relative overflow-hidden">
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <motion.div {...fadeUp(0)} className="mb-14">
            <p className="eyebrow mb-4">{config.benefitsLabel}</p>
            <h2 className="text-[36px] md:text-[50px] font-bold text-white leading-[1.02] max-w-[760px]">{config.benefitsHeading}</h2>
          </motion.div>
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${config.benefits.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-5`}>
            {config.benefits.map(({ icon, title, desc }, i) => {
              const Icon = ICONS[icon];
              return (
                <motion.div
                  key={title}
                  {...fadeUp(i * 0.08)}
                  className="relative bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 hover:bg-white/[0.07] hover:border-accent-primary/20 transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-accent-primary" />
                  </div>
                  <h3 className="text-[16px] font-black text-white leading-snug mb-2.5">{title}</h3>
                  <p className="text-sm text-[#999] leading-relaxed">{desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── DEMO (only when a real recording is configured) ── */}
      {config.demo?.src && (
        <section className="bg-white py-20">
          <div className="max-w-[760px] mx-auto px-6 text-center">
            <motion.div {...fadeUp(0)}>
              <p className="eyebrow mb-3">Hear It in Action</p>
              <h2 className="text-[28px] md:text-[38px] font-black text-[#0d0d0d] leading-tight mb-4">{config.demo.title}</h2>
              <p className="text-[16px] text-[#666] leading-relaxed mb-8">{config.demo.caption}</p>
              <audio controls preload="none" src={config.demo.src} className="w-full">
                Your browser does not support audio playback.
              </audio>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── PROOF ── */}
      {config.proof === "videos" && <VideoTestimonials />}
      {config.proof === "social" && <SocialProof />}

      {/* ── WHO IT'S FOR ── */}
      <section className="bg-[#f7f7f7] py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div {...fadeUp(0)}>
            <p className="eyebrow mb-4">Who it&apos;s for</p>
            <h2 className="text-[36px] md:text-[50px] font-bold text-[#0d0d0d] leading-[1.02] mb-5 max-w-[820px]">{config.audienceHeading}</h2>
            <p className="text-[16px] text-[#5c5c5c] leading-relaxed max-w-[640px] mb-10">{config.audienceIntro}</p>
          </motion.div>
          <motion.div {...fadeUp(0.1)} className="flex flex-wrap gap-3">
            {config.audience.map((a) =>
              a.href ? (
                <Link
                  key={a.name}
                  href={a.href}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#333] bg-white border border-[#e0e0e0] rounded-full px-4 py-2 hover:border-accent-primary hover:text-accent-primary transition-colors duration-200"
                >
                  {a.name} <ChevronRight className="w-3 h-3" />
                </Link>
              ) : (
                <span key={a.name} className="inline-flex items-center text-[13px] font-semibold text-[#555] bg-white border border-[#e0e0e0] rounded-full px-4 py-2">
                  {a.name}
                </span>
              )
            )}
          </motion.div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="bg-white py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div {...fadeUp(0)} className="mb-14">
            <p className="eyebrow mb-4">How it works</p>
            <h2 className="text-[36px] md:text-[50px] font-bold text-[#0d0d0d] leading-[1.02]">From consultation to launch.</h2>
          </motion.div>
          <div className="relative">
            <div className="hidden lg:block absolute top-[40px] left-[calc(12.5%+4px)] right-[calc(12.5%+4px)] h-px border-t-2 border-dashed border-accent-primary/30 z-0 pointer-events-none" />
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {config.process.map((step, i) => (
                <motion.li
                  key={step.title}
                  {...fadeUp(i * 0.1)}
                  className="relative z-10 bg-white border border-[#e8e8e8] rounded-2xl p-6 hover:border-accent-primary/40 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-full bg-accent-primary flex items-center justify-center mb-5 shadow-md shadow-accent-primary/25">
                    <span className="text-white text-[11px] font-black">{i + 1}</span>
                  </div>
                  <h3 className="font-bold text-[#0d0d0d] text-[16px] mb-2">{step.title}</h3>
                  <p className="text-sm text-[#666] leading-relaxed">{step.desc}</p>
                </motion.li>
              ))}
            </ol>
          </div>
          <motion.div {...fadeUp(0.3)} className="text-center mt-12">
            <Link
              href={`${contactHref}&request=proposal`}
              className="inline-flex items-center gap-2 bg-accent-primary text-white text-sm font-bold rounded-xl px-7 py-4 hover:bg-accent-hover transition-all duration-200 shadow-lg shadow-accent-primary/25"
            >
              Request a Custom Proposal <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-[#f7f7f7] py-20">
        <div className="max-w-[860px] mx-auto px-6">
          <motion.div {...fadeUp(0)} className="mb-12">
            <p className="eyebrow mb-4">FAQ</p>
            <h2 className="text-[36px] md:text-[50px] font-bold text-[#0d0d0d] leading-[1.02]">
              {service.shortName}: common questions
            </h2>
          </motion.div>
          {config.faqs.map((faq) => (
            <AccordionItem key={faq.q} question={faq.q} answer={faq.a} />
          ))}
        </div>
      </section>

      {/* ── RELATED SERVICES ── */}
      <section className="bg-white py-20 border-t border-[#ebebeb]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div {...fadeUp(0)} className="mb-10">
            <p className="eyebrow mb-4">Works even better together</p>
            <h2 className="text-[32px] md:text-[42px] font-bold text-[#0d0d0d] leading-[1.02]">Our other core services</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {related.map((s, i) => {
              const Icon = ICONS[s.icon];
              return (
                <motion.div key={s.slug} {...fadeUp(i * 0.08)}>
                  <Link
                    href={s.href}
                    className="group flex flex-col h-full rounded-2xl border border-[#e8e8e8] p-7 hover:border-accent-primary/40 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-accent-primary" />
                      </div>
                      {s.flagship && (
                        <span className="text-[10px] font-black uppercase tracking-widest text-accent-primary bg-accent-primary/10 border border-accent-primary/20 rounded-full px-3 py-1">
                          Flagship Service
                        </span>
                      )}
                    </div>
                    <h3 className="text-[19px] font-black text-[#0d0d0d] mb-2">{s.name}</h3>
                    <p className="text-sm text-[#666] leading-relaxed flex-grow">{s.tagline}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-accent-primary group-hover:gap-3 transition-all">
                      Learn more <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactSection defaultService={service.formValue} />
      <CTABanner />
    </div>
  );
}
