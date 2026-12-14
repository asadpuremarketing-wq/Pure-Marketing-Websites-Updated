import type { Metadata } from "next";
import CityPageTemplate, { type CityConfig } from "@/components/templates/CityPageTemplate";

const BASE = "https://www.puremarketing.ca";

export const metadata: Metadata = {
  title: "Marketing Agency Hamilton: Lead Gen & AI",
  description:
    "Hamilton-based marketing agency helping local service businesses win customers with lead generation, social media and AI receptionists. No contracts.",
  keywords: [
    "digital marketing agency Hamilton",
    "Google Ads Hamilton Ontario",
    "lead generation Hamilton",
    "marketing agency Hamilton Ontario",
    "local business marketing Hamilton",
    "local service ads Hamilton",
    "local SEO Hamilton Ontario",
    "Google Business Profile Hamilton",
  ],
  alternates: { canonical: `${BASE}/locations/hamilton` },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }],
    url: `${BASE}/locations/hamilton`,
    title: "Digital Marketing Agency Hamilton | Pure Marketing",
    description:
      "Pure Marketing is Hamilton-based. We help Hamilton local service businesses get more qualified leads through paid acquisition, local SEO, and conversion-focused lead capture. No contracts.",
  },
};

const CITY_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${BASE}/locations/hamilton#localbusiness`,
  name: "Pure Marketing - Digital Marketing Agency Hamilton",
  url: `${BASE}/locations/hamilton`,
  telephone: "+16479512786",
  email: "info@puremarketing.ca",
  description:
    "Pure Marketing is a Hamilton, Ontario local lead generation agency, helping local service businesses get more calls and booked jobs through paid advertising, Google Maps visibility, AI search discoverability, and lead capture & conversion.",
  areaServed: { "@type": "City", name: "Hamilton", addressRegion: "ON", addressCountry: "CA" },
  parentOrganization: { "@id": `${BASE}/#organization` },
  sameAs: [`${BASE}/#organization`],
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE },
    { "@type": "ListItem", position: 2, name: "Locations", item: `${BASE}/locations` },
    { "@type": "ListItem", position: 3, name: "Hamilton", item: `${BASE}/locations/hamilton` },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is Pure Marketing based in Hamilton?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Pure Marketing is headquartered in Hamilton, Ontario. We serve Hamilton businesses across all neighbourhoods including the downtown core, Ancaster, Dundas, Stoney Creek, Waterdown, and Flamborough. Our team is local and available for in-person strategy sessions.",
      },
    },
    {
      "@type": "Question",
      name: "What does Pure Marketing offer Hamilton businesses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pure Marketing runs one local lead generation system for Hamilton service businesses: paid advertising (Google and Meta), Google Maps and local SEO visibility, AI search discoverability, and landing pages and follow-up built to turn clicks into booked jobs. All month-to-month with no long-term contracts.",
      },
    },
    {
      "@type": "Question",
      name: "How much does digital marketing cost for a Hamilton business?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pricing and scope depend on your market and goals. We discuss recommended budget and scope on a free consultation rather than publishing blanket pricing. All engagements are month-to-month with no long-term contracts.",
      },
    },
    {
      "@type": "Question",
      name: "What industries does Pure Marketing serve in Hamilton?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pure Marketing works with Hamilton electricians, plumbers, HVAC companies, painting contractors, general contractors, locksmiths, landscapers, restaurants, and real estate agents. We specialize exclusively in local service businesses, not e-commerce or national brands.",
      },
    },
  ],
};

const config: CityConfig = {
  city: "Hamilton",
  province: "Ontario",
  slug: "hamilton",
  region: "Greater Hamilton Area",
  nearbyAreas: ["Ancaster", "Dundas", "Stoney Creek", "Waterdown", "Burlington", "Grimsby"],
  localContext:
    "Hamilton&apos;s growing economy and strong trades community make it one of the best markets for local service businesses in Ontario. Pure Marketing is based here, which means we understand Hamilton&apos;s neighbourhoods, competition, and search behaviour better than any agency operating remotely.",
  faq: [
    {
      q: "Is Pure Marketing based in Hamilton?",
      a: "Yes. Pure Marketing is headquartered in Hamilton, Ontario. We serve businesses across all Hamilton neighbourhoods including Ancaster, Dundas, Stoney Creek, Waterdown, and Flamborough. Local, available, and familiar with your market.",
    },
    {
      q: "What does Pure Marketing offer Hamilton businesses?",
      a: "One local lead generation system: paid advertising (Google and Meta), Google Maps and local SEO visibility, AI search discoverability, and lead capture built to turn clicks into booked jobs for Hamilton local service businesses. All month-to-month, no contracts.",
    },
    {
      q: "How quickly will a Hamilton business see leads from digital marketing?",
      a: "It depends on your market, competition, and starting point, so we don't promise a fixed timeline. Google Ads and Local Service Ads can go live within days; full optimization builds over a longer period.",
    },
    {
      q: "What industries does Pure Marketing serve in Hamilton?",
      a: "Electricians, plumbers, HVAC companies, painters, general contractors, locksmiths, landscapers, restaurants, and real estate agents. We only work with local service businesses, not e-commerce or national brands.",
    },
  ],
};

export default function HamiltonPage() {
  return (
    <>
      <script id="city-schema-hamilton" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CITY_SCHEMA) }} />
      <script id="breadcrumb-hamilton" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script id="faq-hamilton" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <CityPageTemplate config={config} />
    </>
  );
}
