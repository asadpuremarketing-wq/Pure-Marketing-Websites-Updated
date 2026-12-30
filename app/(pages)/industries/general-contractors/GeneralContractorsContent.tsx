"use client";

import IndustryFullPageTemplate, { type IndustryFullConfig } from "@/components/templates/IndustryFullPageTemplate";
import VideoPortfolio from "@/components/sections/VideoPortfolio";
import ContractorOffers from "./ContractorOffers";

const config: IndustryFullConfig = {
  industry: "General Contractors",
  badge: "Customer Acquisition for Contractors",
  headline: "Qualified In-Home Estimates.",
  headlineAccent: "On Your Calendar.",
  subheadline:
    "Three ways to fill your estimate calendar with qualified homeowners: pay only for attended, qualified appointments, or choose one of two monthly acquisition programs you own.",
  heroCheckmarks: ["Exclusive, qualified homeowners", "Booked directly into your calendar", "No charge for no-shows on pay per appointment"],
  heroMetrics: [
    { label: "per qualified, attended estimate", val: "$250", chg: "" },
    { label: "per month, Affordable Monthly Program", val: "$1,200", chg: "" },
    { label: "per month, Premium Monthly Program", val: "$1,700", chg: "" },
  ],
  heroCta: { label: "Compare the Three Options", href: "#offers" },
  heroNote: "All prices in CAD. Appointment targets are performance objectives, not guarantees.",
  childrenPlacement: "afterHero",
  bandStats: [],
  hideProblem: true,
  problemHeadline: "",
  problemSubtext: "",
  painPoints: [],
  videoLabel: "",
  videoTitle: "",
  videoDesc: "",
  videoBullets: ["", "", "", ""],
  solutionEyebrow: "How it works",
  solutionHeadline: "From ad click to attended estimate.",
  solutionSubtext:
    "Whichever option you choose, the same process runs behind it, so you spend your time quoting jobs instead of chasing leads.",
  growthSteps: [
    { num: "01", icon: "Target",      title: "Advertising & Acquisition",  desc: "Campaigns aimed at homeowners in your service area who are planning the work you do." },
    { num: "02", icon: "Shield",      title: "Qualification",              desc: "Each homeowner is checked against the qualification criteria, including project requirements and budget." },
    { num: "03", icon: "Clock",       title: "Scheduling",                 desc: "Qualified homeowners are booked directly into your calendar for an in-home estimate." },
    { num: "04", icon: "CheckCircle", title: "Confirmations & Reminders",  desc: "Homeowners get confirmations and reminders before the visit, so you show up to real appointments." },
  ],
  hideDeliverables: true,
  hideComplementary: true,
  processHeadline: "How we get you started.",
  process: [
    { title: "Send an inquiry",       desc: "Choose an option and tell us your trade, services and service area." },
    { title: "Confirm fit",           desc: "We confirm your service area, the services you want and your budget criteria." },
    { title: "Launch",                desc: "Campaigns go live and qualified homeowners start getting booked." },
    { title: "Estimates on calendar", desc: "Attended, qualified appointments land on your calendar, with performance tracked." },
  ],
  ctaEyebrow: "Ready for more estimates?",
  ctaHeadline: "Fill your estimate\ncalendar.",
  ctaSubtext:
    "Pay per qualified appointment or start a monthly program. Book a call and we'll help you pick the right fit for your business.",
};

export default function GeneralContractorsContent() {
  return (
    <IndustryFullPageTemplate config={config}>
      <ContractorOffers />
      <VideoPortfolio filterLabel="Skilled Trades" />
    </IndustryFullPageTemplate>
  );
}
