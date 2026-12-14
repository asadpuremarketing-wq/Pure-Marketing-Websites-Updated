import type { Metadata } from "next";
import Link from "next/link";
import HubPage from "@/components/templates/HubPage";

const BASE = "https://www.puremarketing.ca";
const TITLE = "Industries We Serve: Contractors & Trades | Pure Marketing";
const DESCRIPTION =
  "Lead generation and AI call automation for electricians, plumbers, HVAC companies, roofers, painters, locksmiths and other contractors across Canada.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${BASE}/industries` },
  openGraph: {
    url: `${BASE}/industries`,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }],
  },
};

const INDUSTRIES = [
  { name: "Electricians", href: "/industries/electricians", desc: "More emergency calls, panel upgrades and EV charger installs from homeowners searching in your area." },
  { name: "Plumbers", href: "/industries/plumbers", desc: "Capture urgent repair and installation calls, including after-hours emergencies." },
  { name: "HVAC Companies", href: "/industries/hvac", desc: "A steadier flow of heating and cooling leads, planned around seasonal demand." },
  { name: "Roofing Companies", href: "/industries/roofing", desc: "Re-roof, repair and storm-damage estimate requests from homeowners ready to book." },
  { name: "Painters", href: "/industries/painters", desc: "Interior and exterior painting quote requests that help fill your schedule before peak season." },
  { name: "Exterior & Siding Contractors", href: "/industries/exterior-services", desc: "Siding, soffit, fascia and exterior renovation leads from your service area." },
  { name: "Locksmiths", href: "/industries/locksmiths", desc: "Show up first for emergency lockout searches and answer every call, day or night." },
  { name: "General Contractors", href: "/industries/general-contractors", desc: "Qualified residential and commercial renovation inquiries, not tire-kickers." },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${BASE}/industries`,
    url: `${BASE}/industries`,
    name: TITLE,
    description: DESCRIPTION,
    isPartOf: { "@id": `${BASE}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: INDUSTRIES.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name, url: `${BASE}${i.href}` })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Industries", item: `${BASE}/industries` },
    ],
  },
];

export default function IndustriesPage() {
  return (
    <>
      {SCHEMAS.map((s, i) => (
        <script key={i} id={`industries-schema-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <HubPage
        label="Industries"
        title="Marketing for Contractors"
        accent="and Service Businesses"
        subtitle="Our lead generation and AI automation services are built for trades and home service companies that win work locally."
        breadcrumb="Industries"
        intro="Every trade has different buying moments: emergencies, seasonal peaks and big-ticket projects. Choose your industry to see how we apply our customer acquisition system to the way your customers actually search and hire."
        items={INDUSTRIES}
        footer={
          <>
            Not on the list? See our{" "}
            <Link href="/services/lead-generation" className="text-accent-primary font-semibold hover:underline">lead generation service</Link>
            {" "}or{" "}
            <Link href="/contact" className="text-accent-primary font-semibold hover:underline">book a free consultation</Link>.
          </>
        }
      />
    </>
  );
}
