import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";

const IntroVideo = dynamic(() => import("@/components/sections/IntroVideo"));
const Services = dynamic(() => import("@/components/sections/Services"));
const HowItWorks = dynamic(() => import("@/components/sections/HowItWorks"));
const StatsSection = dynamic(() => import("@/components/sections/StatsSection"));
const VideoTestimonials = dynamic(() => import("@/components/sections/VideoTestimonials"));
const ClientsCarousel = dynamic(() => import("@/components/sections/ClientsCarousel"));
const Reviews = dynamic(() => import("@/components/sections/Reviews"));
const FAQSection = dynamic(() => import("@/components/sections/FAQSection"));
const ContactSection = dynamic(() => import("@/components/sections/ContactSection"));
const CTABanner = dynamic(() => import("@/components/sections/CTABanner"));

const BASE = "https://www.puremarketing.ca";
const TITLE = "Pure Marketing | Lead Generation & AI Automation Agency";
const DESCRIPTION =
  "Lead generation, social media and AI receptionists for contractors and service businesses. Win more customers and never miss a call. Book a free consultation.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: BASE },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }], url: BASE, title: TITLE, description: DESCRIPTION },
  twitter: {
    images: ["/og-image.png"], card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const HOME_FAQS = [
  {
    q: "What is Pure Marketing?",
    a: "Pure Marketing is a results-driven marketing and AI automation agency based in Hamilton, Ontario. We help service businesses acquire customers, build stronger brands and automate customer communication through three core services: Lead Generation & Customer Acquisition, Social Media Management, and AI Automation.",
  },
  {
    q: "What services does Pure Marketing offer?",
    a: "Three core services. Lead Generation & Customer Acquisition (our flagship) combines lead generation websites and landing pages, Google Ads and Meta Ads, local SEO and Google Maps optimization, organic lead generation, AI search optimization, and conversion tracking into one system. Social Media Management covers strategy, short-form video, graphic design, copywriting, scheduling and reporting. AI Automation provides AI receptionists that answer calls 24/7, book appointments, qualify leads and transfer urgent calls, integrated with your CRM and calendar.",
  },
  {
    q: "What types of businesses do you work with?",
    a: "Our lead generation and AI automation services are built for contractors, electricians, plumbers, HVAC companies, roofers, painters, locksmiths and other service-based businesses. Social media management is available to businesses and brands more broadly.",
  },
  {
    q: "What is an AI receptionist?",
    a: "An AI receptionist is an AI-powered phone agent that answers your business calls 24/7 in a natural voice. It handles customer inquiries, qualifies leads, books appointments into your calendar and transfers urgent calls to your team, so fewer opportunities are lost to missed calls and voicemail.",
  },
  {
    q: "How much do your services cost?",
    a: "We don't publish pricing. Scope depends on your market, goals and which services you need, so we discuss it in a free consultation and follow up with a customized proposal.",
  },
  {
    q: "How long does it take to see results?",
    a: "It depends on your market, competition and starting point, so we don't promise a fixed number of leads or a guaranteed date. Paid campaigns and AI call answering can be live soon after setup, while SEO, Google Maps and AI search visibility build over a longer period.",
  },
  {
    q: "Do you require long-term contracts?",
    a: "No. We work month-to-month, and you keep ownership of your ad accounts, website and data.",
  },
  {
    q: "Where is Pure Marketing located?",
    a: "Pure Marketing is based in Hamilton, Ontario, Canada and works with businesses across the Greater Toronto and Hamilton Area and Canada-wide. Office hours are Monday to Friday, 8 AM to 8 PM Eastern Time.",
  },
];

const WEBPAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${BASE}/#webpage`,
  url: BASE,
  name: TITLE,
  isPartOf: { "@id": `${BASE}/#website` },
  about: { "@id": `${BASE}/#organization` },
  description: DESCRIPTION,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: BASE }],
  },
};

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE}/#website`,
  url: BASE,
  name: "Pure Marketing",
  publisher: { "@id": `${BASE}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${BASE}/blog?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${BASE}/#faq`,
  mainEntity: HOME_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <script id="webpage-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBPAGE_SCHEMA) }} />
      <script id="website-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }} />
      <script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <Hero />
      <IntroVideo />
      <Services />
      <HowItWorks />
      <VideoTestimonials />
      <StatsSection />
      <ClientsCarousel />
      <Reviews />
      <FAQSection faqs={HOME_FAQS} />
      <ContactSection />
      <CTABanner />
    </>
  );
}
