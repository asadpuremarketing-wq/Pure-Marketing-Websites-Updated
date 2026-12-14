import type { Metadata } from "next";
import ServicePageTemplate, { type ServicePageConfig } from "@/components/templates/ServicePageTemplate";
import { BASE_URL, buildServiceSchemas, JsonLd } from "@/lib/seo";
import { INDUSTRY_LINKS, getService } from "@/lib/services";

const URL = `${BASE_URL}/services/lead-generation`;
const TITLE = "Lead Generation & Customer Acquisition | Pure Marketing";
const DESCRIPTION =
  "A complete customer acquisition system for contractors: lead gen websites, Google & Meta Ads, local SEO, AI search optimization and conversion tracking.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "lead generation for contractors",
    "customer acquisition for service businesses",
    "lead generation for electricians",
    "plumber lead generation",
    "HVAC lead generation",
    "roofing lead generation",
    "Google Ads for contractors",
    "Meta Ads for home services",
    "local SEO for contractors",
    "Google Maps optimization",
    "AI search optimization",
  ],
  alternates: { canonical: URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }], url: URL, title: TITLE, description: DESCRIPTION },
  twitter: {
    images: ["/og-image.png"], card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const config: ServicePageConfig = {
  slug: "lead-generation",
  hero: {
    label: "Flagship Service",
    title: "Lead Generation & Customer Acquisition",
    accent: "for Service Businesses",
    subtitle:
      "One complete system that helps contractors, electricians, plumbers, HVAC companies, roofers and other service businesses get found, get called and get booked.",
  },
  intro: {
    heading: "More Leads Come From a System, Not a Single Tactic",
    paragraphs: [
      "Most service businesses don't have a lead problem because their work isn't good enough. They have one because customers can't find them, don't trust what they see, or leave before they get in touch. Running ads alone, or posting a website and hoping, rarely fixes that.",
      "We build and manage a complete customer acquisition system: a website and landing pages built to convert, paid ads that reach people actively searching, local SEO and Google Maps visibility, organic and AI search presence, and tracking that shows which channels actually produce customers.",
    ],
  },
  highlights: [
    { value: "6", label: "Components working as one system" },
    { value: "100%", label: "Of ad accounts owned by you" },
    { value: "0", label: "Long-term contracts" },
  ],
  visual: "system",
  componentsLabel: "What's Included",
  componentsHeading: "Six Components. One Customer Acquisition System.",
  componentsIntro:
    "These aren't separate services you pick from a menu. Each component feeds the others, and we manage them together so every channel is pointed at the same goal: more qualified customers.",
  components: [
    { icon: "Globe", title: "Lead Generation Websites & Landing Pages", desc: "Fast, mobile-first websites and campaign landing pages built around one job: turning visitors into calls, form submissions and quote requests." },
    { icon: "Megaphone", title: "Google Ads & Meta Ads", desc: "Google Search, Local Services Ads where eligible, and Facebook and Instagram campaigns that reach homeowners and businesses in your service area." },
    { icon: "MapPin", title: "Local SEO & Google Maps Optimization", desc: "Google Business Profile optimization, service-area pages, citations and review strategy to improve your visibility in local search and the Map Pack." },
    { icon: "TrendingUp", title: "Organic Lead Generation", desc: "Service pages, helpful content and search visibility that bring in inquiries without paying for every click, building an asset that compounds over time." },
    { icon: "Sparkles", title: "AI Search Optimization", desc: "Clear, structured, trustworthy content so tools like ChatGPT, Google AI Overviews and Perplexity can understand your business and recommend it." },
    { icon: "LineChart", title: "Conversion Tracking & Optimization", desc: "Call tracking, form tracking and analytics so you can see which channels produce real leads, then continuous testing to improve conversion rates." },
  ],
  benefitsLabel: "Why It Works",
  benefitsHeading: "Built Around What Actually Grows a Service Business",
  benefits: [
    { icon: "Target", title: "Reach Customers Ready to Hire", desc: "We focus on people actively searching for your service in your area, not broad awareness that never turns into a phone call." },
    { icon: "PhoneCall", title: "Turn More Inquiries Into Jobs", desc: "Better landing pages, faster contact options and clear trust signals help more of your existing traffic become paying customers." },
    { icon: "BarChart3", title: "Know What's Working", desc: "Tracking ties calls and form submissions back to their source, so budget decisions are based on data instead of guesswork." },
    { icon: "ShieldCheck", title: "Own Your Assets", desc: "Your website, ad accounts, Google Business Profile and data stay in your name. No lock-in, month-to-month." },
  ],
  proof: "videos",
  audienceHeading: "Built for Contractors and Local Service Businesses",
  audienceIntro:
    "We specialize in trades and home service companies that win work locally. See how the system applies to your industry:",
  audience: INDUSTRY_LINKS,
  process: [
    { title: "Free Consultation", desc: "We learn about your business, service area, goals and current marketing, and review where you may be losing potential customers." },
    { title: "Custom Proposal", desc: "You receive a tailored plan covering the channels, scope and recommended ad investment that make sense for your market." },
    { title: "Build & Launch", desc: "We build or improve your website and landing pages, set up tracking, optimize your Google presence and launch campaigns." },
    { title: "Measure & Optimize", desc: "We report on leads and calls where tracking data is available, and keep refining targeting, content and conversion every month." },
  ],
  faqs: [
    { q: "What does your lead generation service include?", a: "Lead generation websites and landing pages, Google Ads and Meta Ads, local SEO and Google Maps optimization, organic lead generation, AI search optimization, and conversion tracking and optimization. They are managed together as one customer acquisition system, with scope tailored to your business." },
    { q: "Who is this service for?", a: "Contractors, electricians, plumbers, HVAC companies, roofers, painters, exterior contractors, locksmiths and other service businesses that win work in a local service area." },
    { q: "How quickly will I see results?", a: "It depends on your market, competition and starting point, so we don't promise a fixed timeline or lead count. Paid campaigns can start generating inquiries soon after launch, while SEO, Google Maps and AI search visibility build over a longer period." },
    { q: "How much does it cost, and what ad budget do I need?", a: "We don't publish pricing because scope and recommended ad investment depend on your market, competition and goals. We'll cover this in your free consultation and put it in writing in a custom proposal." },
    { q: "Do I need a new website?", a: "Not always. If your current site converts well, we'll build on it. If it's slowing your growth, we'll tell you upfront and recommend landing pages or a rebuild as part of the system." },
    { q: "What is AI search optimization?", a: "More customers now ask AI tools like ChatGPT, Google AI Overviews and Perplexity for recommendations. AI search optimization makes your business information clear, consistent and well structured so these tools can understand what you do, where you work and why you're a credible choice." },
    { q: "How do you measure results?", a: "We track calls, form submissions and quote requests where tracking is in place, and attribute them to the channel they came from, so you can see what each part of the system contributes." },
    { q: "Is there a long-term contract?", a: "No. We work month-to-month and you keep ownership of your ad accounts, website and data." },
  ],
};

const service = getService("lead-generation");
const schemas = buildServiceSchemas({
  slug: "lead-generation",
  name: service.name,
  serviceType: "Lead Generation and Customer Acquisition",
  description: DESCRIPTION,
  offers: service.components,
  audience: "Contractors and local service businesses",
  faqs: config.faqs,
  breadcrumbName: service.shortName,
});

export default function LeadGenerationPage() {
  return (
    <>
      {schemas.map((s, i) => <JsonLd key={i} id={`lead-generation-schema-${i}`} data={s} />)}
      <ServicePageTemplate config={config} />
    </>
  );
}
