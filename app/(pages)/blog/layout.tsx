import type { Metadata } from "next";

const BASE = "https://www.puremarketing.ca";

export const metadata: Metadata = {
  title: "Blog: Marketing Tips for Service Businesses",
  description:
    "Practical guides for contractors and service businesses on lead generation, Google Ads, local SEO, social media and AI call automation.",
  keywords: [
    "local business marketing tips",
    "Google Ads tips for trades",
    "lead generation for contractors",
    "local lead generation blog Hamilton",
    "marketing for electricians plumbers HVAC",
  ],
  alternates: { canonical: `${BASE}/blog` },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }],
    url: `${BASE}/blog`,
    title: "Marketing Blog | Local Business Tips - Pure Marketing",
    description:
      "Actionable local lead generation strategies for local service businesses - Google Ads, Google Maps visibility, and more.",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
