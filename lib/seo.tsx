export const BASE_URL = "https://www.puremarketing.ca";

interface ServiceSchemaInput {
  slug: string;
  name: string;
  serviceType: string;
  description: string;
  offers: string[];
  audience?: string;
  faqs: { q: string; a: string }[];
  breadcrumbName: string;
}

/** Service + FAQPage + BreadcrumbList JSON-LD for a core service page. No prices are published. */
export function buildServiceSchemas(input: ServiceSchemaInput) {
  const url = `${BASE_URL}/services/${input.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: input.name,
      url,
      serviceType: input.serviceType,
      description: input.description,
      provider: { "@id": `${BASE_URL}/#organization` },
      areaServed: { "@type": "Country", name: "Canada" },
      ...(input.audience
        ? { audience: { "@type": "BusinessAudience", audienceType: input.audience } }
        : {}),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: input.name,
        itemListElement: input.offers.map((o) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: o },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: input.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
        { "@type": "ListItem", position: 3, name: input.breadcrumbName, item: url },
      ],
    },
  ];
}

export function JsonLd({ id, data }: { id: string; data: object }) {
  return (
    <script id={id} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
