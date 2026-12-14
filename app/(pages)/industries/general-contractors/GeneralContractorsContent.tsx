"use client";

import IndustryFullPageTemplate, { type IndustryFullConfig } from "@/components/templates/IndustryFullPageTemplate";
import VideoPortfolio from "@/components/sections/VideoPortfolio";

const config: IndustryFullConfig = {
  industry: "General Contractors",
  badge: "Local Lead Generation for General Contractors",
  headline: "Stop Chasing Jobs.",
  headlineAccent: "Build a System That Brings Them.",
  subheadline:
    "Paid ads, Google Maps visibility, AI search discoverability, and lead capture: unified into one predictable lead generation system built for general contractors.",
  heroCheckmarks: ["More Quality Leads", "Higher-Value Projects", "Predictable Revenue"],
  heroMetrics: [
    { label: "Lead Capture", val: "24/7", chg: "always on" },
    { label: "Service Area", val: "Canada-Wide", chg: "" },
    { label: "Contracts", val: "0", chg: "month-to-month" },
  ],
  bandStats: [],
  hideProblem: true,
  problemHeadline: "",
  problemSubtext: "",
  painPoints: [],
  videoLabel: "",
  videoTitle: "",
  videoDesc: "",
  videoBullets: ["", "", "", ""],
  growthSteps: [
    { num: "01", icon: "Target", title: "Paid Customer Acquisition",             desc: "Google Search Ads, Local Service Ads, and Facebook/Instagram Ads targeting homeowners and property owners actively planning a renovation or build." },
    { num: "02", icon: "MapPin", title: "Google Maps & Local Search Visibility", desc: "Optimized Google Business Profile and a steady review strategy so you show up in local map searches for general contracting work." },
    { num: "03", icon: "Search", title: "AI Search Discoverability",             desc: "Clear, structured project content so your past work is easy to find and recommend across traditional and AI-powered search." },
    { num: "04", icon: "Zap",    title: "Lead Capture & Conversion",             desc: "A high-converting site and fast follow-up that turn inquiries into booked estimates for residential and commercial projects." },
  ],
  ctaHeadline: "Will customers find you\nor them?",
  ctaSubtext:
    "Let's build your growth system and put your business in front of the right people, before your competitors do.",
};

export default function GeneralContractorsContent() {
  return (
    <IndustryFullPageTemplate config={config}>
      <VideoPortfolio filterLabel="Skilled Trades" />
    </IndustryFullPageTemplate>
  );
}
