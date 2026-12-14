import type { Metadata } from "next";
import { FAQS } from "@/lib/contact-faqs";

const BASE = "https://www.puremarketing.ca";

export const metadata: Metadata = {
  title: "Contact Us: Book a Free Consultation",
  description:
    "Book a free consultation or request a custom proposal for lead generation, social media management or AI automation. Call +1 647-951-2786.",
  keywords: [
    "contact Pure Marketing",
    "marketing agency Hamilton contact",
    "free marketing consultation Hamilton",
    "lead generation proposal",
    "AI receptionist consultation",
    "social media management quote",
  ],
  alternates: { canonical: `${BASE}/contact` },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }],
    url: `${BASE}/contact`,
    title: "Contact Us | Book a Free Consultation | Pure Marketing",
    description:
      "Book a free consultation or request a custom proposal for lead generation, social media management or AI automation.",
  },
};

const CONTACT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${BASE}/contact#webpage`,
  url: `${BASE}/contact`,
  name: "Contact Pure Marketing | Book a Free Consultation",
  description:
    "Contact Pure Marketing to book a free consultation or request a custom proposal. Reach us by phone at +1 647-951-2786, email info@puremarketing.ca, or the contact form.",
  isPartOf: { "@id": `${BASE}/#website` },
  about: { "@id": `${BASE}/#organization` },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${BASE}/contact` },
    ],
  },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script id="contact-page-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_PAGE_SCHEMA) }} />
      <script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      {children}
    </>
  );
}
