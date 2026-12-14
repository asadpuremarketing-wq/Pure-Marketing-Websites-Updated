import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SOCIAL_CLIENTS } from "@/lib/social-clients";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/sections/CTABanner";

const BASE = "https://www.puremarketing.ca";

export const metadata: Metadata = {
  title: "Client Results & Case Studies",
  description:
    "See the local service businesses we've worked with and the lead generation work performed for each: real clients, real work, no fabricated metrics.",
  alternates: { canonical: `${BASE}/results` },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }],
    url: `${BASE}/results`,
    title: "Client Results & Case Studies | Pure Marketing",
    description:
      "Real local service businesses we've worked with, and the lead generation work performed for each.",
  },
};

const PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${BASE}/results`,
  name: "Client Results & Case Studies: Pure Marketing",
  url: `${BASE}/results`,
  description: "Real local service businesses Pure Marketing has worked with, and the lead generation work performed for each.",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Results", item: `${BASE}/results` },
    ],
  },
  mainEntity: { "@id": `${BASE}/#organization` },
};

/**
 * NOTE: these are real clients with work genuinely performed for them
 * (see /portfolio for live links). We do not have verified before/after
 * numbers for these engagements, so each case study is described
 * qualitatively: the service area, the challenge, and the work done -
 * rather than with invented metrics. Replace with verified numbers as real
 * data becomes available.
 */

const CASE_STUDIES = [
  {
    industry: "Construction & Renovation",
    href: "https://www.gravitycontractors.ca/",
    headline: "Gravity Contractors, Hamilton, ON",
    before: "Relied primarily on word-of-mouth referrals with no consistent online presence to capture search demand.",
    after: "A conversion-focused website and ongoing online presence built to support inbound inquiries from their service area.",
    channels: ["Website built for lead capture", "Google Business Profile", "Local visibility"],
    quote: "They built our website in under 3 weeks. We had more online leads in the first month than in the entire year before.",
    timeframe: "Ongoing",
  },
  {
    industry: "Locksmith & Garage Door Services",
    href: "https://www.purdentlocksmith.ca/",
    headline: "Prudent Locksmith & Garage Services, Hamilton, ON",
    before: "Needed a stronger online presence to compete for local locksmith and garage door search traffic.",
    after: "A dedicated website and local presence built around capturing service-area inquiries.",
    channels: ["Website built for lead capture", "Local search visibility"],
    timeframe: "Ongoing",
  },
  {
    industry: "Painting",
    href: "https://www.weatherguardcoating.ca/",
    headline: "Weather Guard Coatings, London, ON",
    before: "Needed a professional web presence to match the quality of their on-site work.",
    after: "A custom website built to present their work and make it easy for prospective customers to reach out.",
    channels: ["Website built for lead capture"],
    timeframe: "Ongoing",
  },
];

const PROCESS = [
  { title: "Analyze your business", body: "We review your current online presence, service area, and competition to find where you may be losing customer inquiries." },
  { title: "Build your acquisition strategy", body: "Paid advertising, Google Maps visibility, and lead conversion: the pieces that apply to your market and goals." },
  { title: "Track & improve", body: "We track calls and inquiries where data is available and keep improving the system month over month." },
];

const H2 = "text-[36px] md:text-[50px] font-bold leading-[1.02]";

export default function ResultsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <script id="results-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_SCHEMA) }} />

      <PageHero
        label="Client results"
        title="Real Results for"
        titleAccent="Real Businesses"
        subtitle="Real businesses we've worked with and the work performed for each. No stock photos, no invented metrics."
        breadcrumbs={[{ label: "Results" }]}
      />

      {/* Case studies */}
      <section className="bg-white py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-14">
            <div>
              <p className="eyebrow mb-4">Lead Generation &amp; Customer Acquisition</p>
              <h2 className={`${H2} text-[#0d0d0d]`}>Lead generation clients.</h2>
            </div>
            <p className="text-[16px] text-[#555] leading-relaxed max-w-[440px] md:pb-2">
              What each business needed, and what we built. Every site below is live, so you can see the work for yourself.
            </p>
          </div>

          <ol className="border-t-2 border-[#0d0d0d]">
            {CASE_STUDIES.map((cs, i) => (
              <li key={cs.industry} className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-16 border-b border-[#dedede] py-10 md:py-12">
                <div>
                  <span className="font-display text-[15px] font-bold text-[#E62222] tabular-nums">0{i + 1}</span>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#777] mt-4">{cs.industry} · {cs.timeframe}</p>
                  <h3 className="text-[28px] md:text-[34px] font-bold text-[#0d0d0d] leading-[1.05] mt-2">{cs.headline}</h3>
                  <a
                    href={cs.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0d0d0d] border-b-2 border-[#E62222] pb-0.5 hover:text-[#E62222] transition-colors"
                  >
                    Visit the live site <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <div>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                    <div>
                      <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#999] mb-2">Before</dt>
                      <dd className="text-[15.5px] text-[#444] leading-relaxed">{cs.before}</dd>
                    </div>
                    <div>
                      <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E62222] mb-2">What we built</dt>
                      <dd className="text-[15.5px] text-[#222] leading-relaxed">{cs.after}</dd>
                    </div>
                  </dl>

                  <p className="mt-6 text-[14px] text-[#555]">
                    <span className="font-semibold text-[#0d0d0d]">Channels: </span>
                    {cs.channels.join(", ")}
                  </p>

                  {cs.quote && (
                    <blockquote className="mt-6 border-l-4 border-[#E62222] pl-5">
                      <p className="font-display text-[21px] font-semibold text-[#0d0d0d] leading-snug">&ldquo;{cs.quote}&rdquo;</p>
                    </blockquote>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Social media clients */}
      <section className="bg-[#f4f3f1] py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-12">
            <div>
              <p className="eyebrow mb-4">Social Media Management</p>
              <h2 className={`${H2} text-[#0d0d0d]`}>Brands we manage on social media.</h2>
            </div>
            <div className="md:pb-2">
              <p className="text-[16px] text-[#555] leading-relaxed max-w-[440px]">
                Ongoing content and publishing for real businesses. See the live accounts for yourself.
              </p>
              <Link href="/services/social-media-management" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#E62222] hover:underline">
                About our social media service <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {SOCIAL_CLIENTS.map((c) => (
              <a key={c.name} href={c.instagram} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative aspect-square bg-white rounded-xl overflow-hidden border border-[#dedede]">
                  <Image src={c.screenshot} alt={`${c.name} Instagram feed managed by Pure Marketing`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-top" />
                </div>
                <div className="flex items-start justify-between gap-4 mt-4">
                  <div>
                    <h3 className="text-[20px] font-bold text-[#0d0d0d] group-hover:text-[#E62222] transition-colors">{c.name}</h3>
                    <p className="text-[13px] text-[#777] mt-0.5">{c.category} · {c.location}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#999] group-hover:text-[#E62222] transition-colors flex-shrink-0 mt-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* How we get results */}
      <section className="bg-[#0b0b0b] text-white py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-14">
            <div>
              <p className="eyebrow mb-4">Our process</p>
              <h2 className={`${H2} text-white`}>Why these results happen.</h2>
            </div>
            <p className="text-[16px] text-white/60 leading-relaxed max-w-[440px] md:pb-2">
              Every engagement follows the same approach: find where your business is losing customer inquiries, build around the channels that fit your market, launch, then keep improving month over month.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-x-8">
            {PROCESS.map((item, i) => (
              <li key={item.title} className="border-t border-white/15 pt-7 pb-10">
                <span
                  className="block font-display text-[56px] leading-none font-bold text-transparent mb-5"
                  style={{ WebkitTextStroke: "1px rgba(255,255,255,0.35)" }}
                  aria-hidden
                >
                  0{i + 1}
                </span>
                <h3 className="text-[22px] font-bold text-white mb-3">{item.title}</h3>
                <p className="text-[15px] text-white/60 leading-relaxed">{item.body}</p>
              </li>
            ))}
          </ol>

          <Link
            href="/contact"
            className="mt-2 inline-flex items-center gap-2 bg-[#E62222] text-white rounded-md px-6 py-3.5 font-semibold text-[15px] hover:bg-[#C41C1C] transition-colors"
          >
            Book a Free Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
