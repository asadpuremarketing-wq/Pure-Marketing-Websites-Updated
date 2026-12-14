import type { Metadata } from "next";
import { CORE_SERVICES } from "@/lib/services";
import ServicesHub from "./ServicesHub";

const BASE = "https://www.puremarketing.ca";
const TITLE = "Our Services: Lead Gen, Social Media & AI | Pure Marketing";
const DESCRIPTION =
  "Three core services: Lead Generation & Customer Acquisition for contractors, Social Media Management, and AI Automation with 24/7 AI receptionists.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "marketing agency services",
    "lead generation agency Canada",
    "social media management agency",
    "AI automation agency",
    "AI receptionist service",
    "marketing agency Hamilton Ontario",
  ],
  alternates: { canonical: `${BASE}/services` },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }], url: `${BASE}/services`, title: TITLE, description: DESCRIPTION },
};

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Services", item: `${BASE}/services` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Pure Marketing Services",
    itemListElement: CORE_SERVICES.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${BASE}${s.href}`,
      name: s.name,
    })),
  },
];

export default function ServicesPage() {
  return (
    <>
      {SCHEMAS.map((s, i) => (
        <script key={i} id={`services-schema-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ServicesHub />
    </>
  );
}
