import type { Metadata } from "next";

const BASE = "https://www.puremarketing.ca";

export const metadata: Metadata = {
  title: "About Us: Hamilton Marketing & AI Agency",
  description:
    "Meet Pure Marketing, a Hamilton, Ontario marketing and AI automation agency helping service businesses win customers, build their brand and automate calls.",
  keywords: [
    "about Pure Marketing",
    "Hamilton marketing agency",
    "digital marketing team Hamilton",
    "local business marketing Ontario",
  ],
  alternates: { canonical: `${BASE}/about` },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }],
    url: `${BASE}/about`,
    title: "About Pure Marketing | Hamilton Marketing & AI Automation Agency",
    description:
      "Meet the team behind Pure Marketing: lead generation, social media and AI automation for service businesses.",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
