import type { Metadata } from "next";
import GeneralContractorsContent from "./GeneralContractorsContent";
import { CONTRACTOR_FAQS } from "./offers-data";

const BASE = "https://www.puremarketing.ca";

export const metadata: Metadata = {
  title: "Qualified Appointments for Contractors",
  description:
    "Three customer acquisition options for contractors: $250 CAD per attended, qualified in-home estimate, a $1,200 CAD/month Affordable Monthly Program, or a $1,700 CAD/month Premium Monthly Program.",
  keywords: [
    "contractor appointment setting",
    "pay per appointment contractors",
    "qualified in-home estimates",
    "contractor lead generation Ontario",
    "general contractor marketing Canada",
    "exclusive homeowner leads",
    "customer acquisition for contractors",
  ],
  alternates: { canonical: `${BASE}/industries/general-contractors` },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }],
    url: `${BASE}/industries/general-contractors`,
    title: "Qualified In-Home Estimates for Contractors | Pure Marketing",
    description:
      "Pay $250 CAD per attended, qualified in-home estimate, or choose a $1,200 or $1,700 CAD/month customer acquisition program. Qualified homeowners, booked into your calendar.",
  },
};

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Customer Acquisition for Contractors",
  provider: { "@id": `${BASE}/#organization` },
  serviceType: "Appointment Setting and Customer Acquisition",
  areaServed: { "@type": "Country", name: "Canada" },
  description:
    "Qualified, attended in-home estimates for contractors, offered as pay per qualified appointment or one of two monthly customer acquisition programs.",
  url: `${BASE}/industries/general-contractors`,
  offers: [
    {
      "@type": "Offer",
      name: "Pay Per Qualified Appointment",
      description: "Per attended, qualified in-home estimate. Advertising included, no monthly fee, no charge for no-shows.",
      priceSpecification: { "@type": "UnitPriceSpecification", price: 250, priceCurrency: "CAD", unitText: "qualified attended appointment" },
    },
    {
      "@type": "Offer",
      name: "Affordable Monthly Program",
      description: "$500 CAD management fee plus $700 CAD advertising budget per month.",
      priceSpecification: { "@type": "UnitPriceSpecification", price: 1200, priceCurrency: "CAD", unitText: "month" },
    },
    {
      "@type": "Offer",
      name: "Premium Monthly Program",
      description: "$1,000 CAD management fee plus $700 CAD advertising budget per month.",
      priceSpecification: { "@type": "UnitPriceSpecification", price: 1700, priceCurrency: "CAD", unitText: "month" },
    },
  ],
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE },
    { "@type": "ListItem", position: 2, name: "Industries", item: `${BASE}/industries` },
    { "@type": "ListItem", position: 3, name: "General Contractors", item: `${BASE}/industries/general-contractors` },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CONTRACTOR_FAQS.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function GeneralContractorsPage() {
  return (
    <>
      <script
        id="service-schema-general-contractors"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }}
      />
      <script
        id="faq-schema-general-contractors"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <script
        id="breadcrumb-schema-general-contractors"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <GeneralContractorsContent />
    </>
  );
}
