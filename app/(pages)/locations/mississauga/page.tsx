import type { Metadata } from "next";
import CityPageTemplate, { type CityConfig } from "@/components/templates/CityPageTemplate";

const BASE = "https://www.puremarketing.ca";

export const metadata: Metadata = {
  title: "Marketing Agency Mississauga: Lead Gen & AI",
  description:
    "Lead generation, social media and AI receptionists for Mississauga service businesses. Month-to-month, no contracts. Book a free consultation.",
  keywords: [
    "digital marketing agency Mississauga",
    "Google Ads Mississauga",
    "lead generation Mississauga",
    "marketing agency Mississauga Ontario",
    "local business marketing Mississauga",
    "local service ads Mississauga",
    "local SEO Mississauga",
    "Google Business Profile Mississauga",
  ],
  alternates: { canonical: `${BASE}/locations/mississauga` },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }],
    url: `${BASE}/locations/mississauga`,
    title: "Digital Marketing Agency Mississauga | Pure Marketing",
    description:
      "Pure Marketing helps Mississauga local service businesses get more qualified leads through paid advertising, local SEO, and conversion-focused lead capture. No contracts.",
  },
};

const CITY_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${BASE}/locations/mississauga#localbusiness`,
  name: "Pure Marketing - Digital Marketing Agency Mississauga",
  url: `${BASE}/locations/mississauga`,
  telephone: "+16479512786",
  email: "info@puremarketing.ca",
  description:
    "Pure Marketing is a local lead generation agency serving Mississauga and the Greater Toronto Area, helping local service businesses get more calls and booked jobs through paid advertising, Google Maps visibility, and lead capture & conversion.",
  areaServed: { "@type": "City", name: "Mississauga", addressRegion: "ON", addressCountry: "CA" },
  parentOrganization: { "@id": `${BASE}/#organization` },
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE },
    { "@type": "ListItem", position: 2, name: "Locations", item: `${BASE}/locations` },
    { "@type": "ListItem", position: 3, name: "Mississauga", item: `${BASE}/locations/mississauga` },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does Pure Marketing serve Mississauga businesses?",
      acceptedAnswer: { "@type": "Answer", text: "Yes. Pure Marketing serves Mississauga businesses throughout the Greater Toronto Area with one local lead generation system: paid advertising (Google and Meta), Google Maps and local SEO visibility, AI search discoverability, and lead capture & conversion. All services are month-to-month." },
    },
    {
      "@type": "Question",
      name: "How do Mississauga local businesses get more leads?",
      acceptedAnswer: { "@type": "Answer", text: "For Mississauga local service businesses, the most effective lead generation combines Google Ads targeting high-intent local searches, Local Service Ads for emergency services, Google Business Profile optimization, and a conversion-optimized website. Timelines vary by market and competition, so we don't promise a fixed timeline." },
    },
    {
      "@type": "Question",
      name: "How much does digital marketing cost for Mississauga businesses?",
      acceptedAnswer: { "@type": "Answer", text: "Pricing and scope depend on your market and goals. We discuss recommended budget and scope on a free consultation rather than publishing blanket pricing. All engagements are month-to-month with no long-term contracts." },
    },
    {
      "@type": "Question",
      name: "What industries does Pure Marketing serve in Mississauga?",
      acceptedAnswer: { "@type": "Answer", text: "Pure Marketing serves local service businesses in Mississauga including electricians, plumbers, HVAC companies, landscapers, general contractors, painters, real estate agents, cleaning services, roofers, and locksmiths." },
    },
  ],
};

const config: CityConfig = {
  city: "Mississauga",
  province: "Ontario",
  slug: "mississauga",
  region: "Greater Toronto Area",
  nearbyAreas: ["Brampton", "Oakville", "Toronto", "Etobicoke", "Streetsville"],
  localContext:
    "Mississauga&apos;s rapidly growing population creates massive demand for local service businesses. Pure Marketing helps Mississauga businesses dominate local search and generate consistent, qualified leads every month.",
  faq: [
    {
      q: "Does Pure Marketing serve Mississauga businesses?",
      a: "Yes. Pure Marketing serves Mississauga businesses throughout the Greater Toronto Area with one local lead generation system: paid advertising, Google Maps and local SEO visibility, and lead capture & conversion.",
    },
    {
      q: "How do Mississauga local businesses get more leads?",
      a: "The most effective approach combines Google Ads targeting local searches, Local Service Ads for emergency services, Google Business Profile optimization, and a conversion-optimized website. Timelines vary by market and competition, so we don't promise a fixed timeline.",
    },
    {
      q: "How much does digital marketing cost for Mississauga businesses?",
      a: "Pricing and scope depend on your market and goals. We discuss recommended budget on a free consultation rather than publishing blanket pricing. All engagements are month-to-month, no contracts.",
    },
    {
      q: "Does Pure Marketing require long-term contracts?",
      a: "No. All services are month-to-month. Cancel any time. We earn your business through results every month.",
    },
  ],
};

export default function MississaugaPage() {
  return (
    <>
      <script id="city-schema-mississauga" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CITY_SCHEMA) }} />
      <script id="breadcrumb-mississauga" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script id="faq-mississauga" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <CityPageTemplate config={config} />
    </>
  );
}
