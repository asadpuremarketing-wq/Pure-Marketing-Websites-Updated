import type { Metadata } from "next";
import ServicePageTemplate, { type ServicePageConfig } from "@/components/templates/ServicePageTemplate";
import { BASE_URL, buildServiceSchemas, JsonLd } from "@/lib/seo";
import { INDUSTRY_LINKS, getService } from "@/lib/services";

const URL = `${BASE_URL}/services/ai-automation`;
const TITLE = "AI Receptionist & Call Automation | Pure Marketing";
const DESCRIPTION =
  "An AI receptionist that answers calls 24/7, qualifies leads, books appointments and transfers urgent calls, synced to your CRM and calendar.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "AI receptionist",
    "AI receptionist for contractors",
    "AI answering service",
    "AI call answering for small business",
    "24/7 call answering service",
    "automated appointment booking",
    "AI phone agent",
    "AI automation agency Canada",
    "missed call automation",
  ],
  alternates: { canonical: URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }], url: URL, title: TITLE, description: DESCRIPTION },
  twitter: {
    images: ["/og-image.png"], card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const config: ServicePageConfig = {
  slug: "ai-automation",
  hero: {
    label: "AI Automation",
    title: "AI Receptionist & Call Automation",
    accent: "That Never Misses a Call",
    subtitle:
      "Answer every call 24/7, qualify leads, book appointments and route urgent calls to your team, automatically and connected to the tools you already use.",
  },
  intro: {
    heading: "Every Unanswered Call Is a Customer Who Might Call Someone Else",
    paragraphs: [
      "Service businesses miss calls all the time: on a job site, after hours, on weekends, or when the office line is busy. Many callers won't leave a voicemail. They simply call the next company on the list.",
      "We set up and manage an AI-powered receptionist that answers your calls in a natural, professional voice, handles common questions, collects the details you need, books appointments into your calendar and transfers urgent calls to the right person, so more inquiries turn into booked work.",
    ],
  },
  highlights: [
    { value: "24/7", label: "Call answering coverage" },
    { value: "Your", label: "Questions, rules & booking logic" },
    { value: "0", label: "Long-term contracts" },
  ],
  visual: "calls",
  componentsLabel: "What's Included",
  componentsHeading: "An AI Receptionist Configured Around Your Business",
  componentsIntro:
    "We don't hand you software and walk away. We design the call flows, train the AI on your services and policies, connect it to your systems and keep improving it.",
  components: [
    { icon: "Moon", title: "24/7 AI-Powered Call Answering", desc: "Every call is answered promptly, including evenings, weekends, holidays and the moments your team is busy on a job." },
    { icon: "CalendarCheck", title: "Automated Appointment Booking", desc: "Callers can book estimates, service visits or consultations directly into your calendar based on your real availability." },
    { icon: "MessageSquare", title: "Customer Inquiry Handling", desc: "Common questions about services, service areas, hours and next steps are answered accurately using information you approve." },
    { icon: "Filter", title: "Lead Qualification", desc: "The AI asks your qualifying questions, such as job type, location, timeline and urgency, so your team knows which leads to prioritize." },
    { icon: "PhoneForwarded", title: "Intelligent Call Transfers", desc: "Emergencies, existing customers or high-value inquiries are transferred to the right person based on rules you set." },
    { icon: "Plug", title: "CRM & Calendar Integrations", desc: "Call summaries, contact details and bookings flow into your CRM and calendar, so nothing has to be re-entered by hand." },
  ],
  benefitsLabel: "The Business Impact",
  benefitsHeading: "Capture More Opportunities and Free Up Your Team",
  benefits: [
    { icon: "PhoneCall", title: "Stop Losing Missed Calls", desc: "Callers get an immediate, helpful answer instead of voicemail, giving you a better chance of winning the job." },
    { icon: "Clock", title: "Save Staff Time", desc: "Routine questions and scheduling are handled automatically, so your team can focus on work that needs a person." },
    { icon: "Zap", title: "Respond Faster", desc: "Leads are qualified and booked while their need is urgent, not hours later when they've already found someone else." },
    { icon: "Users", title: "Consistent Customer Experience", desc: "Every caller gets the same professional greeting, accurate information and clear next steps." },
  ],
  proof: "none",
  // Add a real sample call recording to show the demo section, e.g.:
  // demo: { src: "/demos/ai-receptionist-demo.mp3", title: "Listen to a Sample Call", caption: "A real call handled by an AI receptionist we configured." },
  audienceHeading: "Ideal for Businesses That Live on the Phone",
  audienceIntro:
    "AI call automation is especially valuable for trades and service companies that get urgent or after-hours calls, and for any business whose team can't always pick up.",
  audience: [...INDUSTRY_LINKS, { name: "Clinics & Professional Services" }, { name: "Other Appointment-Based Businesses" }],
  process: [
    { title: "Free Consultation", desc: "We review how calls are handled today, where opportunities are being missed, and what you want the AI receptionist to do." },
    { title: "Custom Proposal & Call Design", desc: "You receive a tailored plan covering call flows, qualifying questions, booking rules, transfer rules and integrations." },
    { title: "Build, Train & Test", desc: "We configure the AI on your services and policies, connect your calendar and CRM, and test real scenarios before going live." },
    { title: "Launch & Improve", desc: "Your AI receptionist goes live. We review call outcomes and refine responses and routing over time." },
  ],
  faqs: [
    { q: "What is an AI receptionist?", a: "An AI receptionist is an AI-powered phone agent that answers your business calls in a natural voice. It can answer common questions, collect caller details, qualify leads, book appointments and transfer calls to your team, at any hour." },
    { q: "Will callers know they're speaking with AI?", a: "We recommend being transparent with callers. Modern AI voice agents sound natural and conversational, and the greeting can be configured to fit your brand and any disclosure you prefer." },
    { q: "Can the AI transfer calls to a real person?", a: "Yes. You set the rules, for example transferring emergencies, existing customers or specific request types to a team member, and handling everything else automatically." },
    { q: "Which calendars and CRMs does it work with?", a: "We integrate with commonly used calendars and CRMs. Confirm your current tools during the consultation and we'll outline exactly how the integration will work in your proposal." },
    { q: "Does it replace my office staff?", a: "It's designed to support your team, not replace it: covering after-hours and overflow calls and handling repetitive questions so your people can focus on customers who need a human touch." },
    { q: "How much does an AI receptionist cost?", a: "We don't publish pricing because setup and ongoing scope depend on call volume, call flows and integrations. We'll cover this in your free consultation and outline it in a custom proposal." },
    { q: "Can it work alongside your lead generation service?", a: "Yes. An AI receptionist pairs naturally with our Lead Generation & Customer Acquisition service: ads and local search bring in calls, and the AI makes sure each one is answered, qualified and booked." },
  ],
};

const service = getService("ai-automation");
const schemas = buildServiceSchemas({
  slug: "ai-automation",
  name: service.name,
  serviceType: "AI Receptionist and Call Automation",
  description: DESCRIPTION,
  offers: service.components,
  audience: "Service businesses",
  faqs: config.faqs,
  breadcrumbName: service.shortName,
});

export default function AIAutomationPage() {
  return (
    <>
      {schemas.map((s, i) => <JsonLd key={i} id={`ai-automation-schema-${i}`} data={s} />)}
      <ServicePageTemplate config={config} />
    </>
  );
}
