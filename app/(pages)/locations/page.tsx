import type { Metadata } from "next";
import Link from "next/link";
import HubPage from "@/components/templates/HubPage";

const BASE = "https://www.puremarketing.ca";
const TITLE = "Service Areas: Hamilton, Toronto & the GTA | Pure Marketing";
const DESCRIPTION =
  "Pure Marketing is based in Hamilton, Ontario and works with service businesses in Toronto, Mississauga, Brampton, Burlington, Oakville and across Canada.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${BASE}/locations` },
  openGraph: {
    url: `${BASE}/locations`,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }],
  },
};

const LOCATIONS = [
  { name: "Hamilton", href: "/locations/hamilton", desc: "Our home base. Lead generation, social media and AI automation for Hamilton and Stoney Creek businesses." },
  { name: "Toronto", href: "/locations/toronto", desc: "Helping service businesses compete in one of Canada's most competitive local markets." },
  { name: "Mississauga", href: "/locations/mississauga", desc: "Customer acquisition for contractors and service companies across Mississauga and Peel." },
  { name: "Brampton", href: "/locations/brampton", desc: "More calls and booked jobs for Brampton trades and home service businesses." },
  { name: "Burlington", href: "/locations/burlington", desc: "Marketing and AI automation for Burlington and Halton service businesses." },
  { name: "Oakville", href: "/locations/oakville", desc: "Lead generation and brand building for Oakville contractors and local businesses." },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${BASE}/locations`,
    url: `${BASE}/locations`,
    name: TITLE,
    description: DESCRIPTION,
    isPartOf: { "@id": `${BASE}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: LOCATIONS.map((l, n) => ({ "@type": "ListItem", position: n + 1, name: l.name, url: `${BASE}${l.href}` })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Locations", item: `${BASE}/locations` },
    ],
  },
];

export default function LocationsPage() {
  return (
    <>
      {SCHEMAS.map((s, i) => (
        <script key={i} id={`locations-schema-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <HubPage
        label="Service Areas"
        title="Based in Hamilton."
        accent="Serving Businesses Across Canada."
        subtitle="We work with service businesses throughout the Greater Toronto and Hamilton Area, and remotely across Canada."
        breadcrumb="Locations"
        intro="Local markets differ in competition, search behaviour and cost per lead. Choose your city to see how we approach lead generation, social media and AI automation for businesses in your area."
        items={LOCATIONS}
        footer={
          <>
            Outside these cities? We work Canada-wide.{" "}
            <Link href="/contact" className="text-accent-primary font-semibold hover:underline">Book a free consultation</Link>.
          </>
        }
      />
    </>
  );
}
