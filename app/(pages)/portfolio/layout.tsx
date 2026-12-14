import type { Metadata } from "next";

const BASE = "https://www.puremarketing.ca";

export const metadata: Metadata = {
  title: "Portfolio: Websites, Social Media & Video",
  description:
    "Lead generation websites, social media content and short-form video Pure Marketing has created for real businesses in Hamilton, the GTA and across Canada.",
  keywords: [
    "marketing agency portfolio Hamilton",
    "lead generation portfolio Ontario",
    "Google Ads case studies Canada",
    "local business marketing results",
    "Pure Marketing portfolio",
  ],
  alternates: { canonical: `${BASE}/portfolio` },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }],
    url: `${BASE}/portfolio`,
    title: "Portfolio & Case Studies | Pure Marketing Hamilton",
    description:
      "Real results from real businesses. See how Pure Marketing has helped local service businesses grow with digital marketing.",
  },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
