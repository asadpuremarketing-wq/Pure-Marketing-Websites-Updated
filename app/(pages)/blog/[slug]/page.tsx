import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock, Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import CTABanner from "@/components/sections/CTABanner";
import { ALL_POSTS, getPost } from "@/lib/blog-posts";
import { CORE_SERVICES } from "@/lib/services";

import ElectriciansContent from "@/lib/blog-content/electricians";
import PlumbersContent from "@/lib/blog-content/plumbers";
import HvacContent from "@/lib/blog-content/hvac";
import PaintersContent from "@/lib/blog-content/painters";
import GeneralContractorsContent from "@/lib/blog-content/general-contractors";
import LocksmithsContent from "@/lib/blog-content/locksmiths";
import RoofingContent from "@/lib/blog-content/roofing";
import ExteriorServicesContent from "@/lib/blog-content/exterior-services";

const BASE = "https://www.puremarketing.ca";

/** "January 14, 2025" -> "2025-01-14" (ISO 8601, required by Open Graph and schema.org). */
function isoDate(d: string) {
  const t = new Date(d);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
}

const BLOG_CONTENT: Record<string, React.ComponentType> = {
  "how-electricians-get-more-leads": ElectriciansContent,
  "plumbing-business-emergency-calls": PlumbersContent,
  "hvac-year-round-leads": HvacContent,
  "painting-company-marketing": PaintersContent,
  "general-contractor-90-day-plan": GeneralContractorsContent,
  "locksmith-google-ads-strategy": LocksmithsContent,
  "roofing-company-storm-season-leads": RoofingContent,
  "exterior-siding-contractor-lead-generation": ExteriorServicesContent,
};

export function generateStaticParams() {
  return ALL_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: `https://www.puremarketing.ca/blog/${post.slug}` },
    openGraph: {
      url: `https://www.puremarketing.ca/blog/${post.slug}`,
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      publishedTime: isoDate(post.date),
      authors: [post.author],
      images: [{ url: post.image, alt: post.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.image],
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const ContentComponent = BLOG_CONTENT[params.slug];
  if (!ContentComponent) notFound();

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${BASE}/blog/${post.slug}`,
    headline: post.title,
    description: post.metaDescription,
    image: post.image,
    datePublished: isoDate(post.date),
    dateModified: isoDate(post.date),
    author: {
      "@type": "Person",
      name: post.author,
      "@id": `${BASE}/#founder`,
    },
    publisher: {
      "@id": `${BASE}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE}/blog/${post.slug}`,
    },
    keywords: post.keywords.join(", "),
    articleSection: post.category,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${BASE}/blog/${post.slug}` },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script id={`blog-schema-${post.slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
      <script id={`breadcrumb-schema-${post.slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* POST HERO */}
      <section className="relative bg-[#0b0b0b] pt-32 pb-14 md:pb-16 overflow-hidden border-b border-white/[0.06]">

        <div className="relative z-10 max-w-[1000px] mx-auto px-6 w-full">
          <Link href="/blog" className="inline-flex items-center text-white/60 text-sm font-medium hover:text-white transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
          </Link>

          <span className="eyebrow mb-4 block">{post.category}</span>
          <h1 className="text-[36px] md:text-[56px] font-bold text-white leading-[1.02] mb-6 max-w-[860px]">
            {post.title}
          </h1>
          <p className="text-[17px] text-white/60 max-w-[680px] leading-relaxed mb-10">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center border-t border-white/10 pt-6">
            <div className="flex items-center gap-6 text-sm text-white/50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">AS</div>
                <span className="font-medium text-white/80">{post.author}</span>
              </div>
              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-background-primary pb-20">
        <div className="max-w-[1000px] mx-auto px-6 w-full pt-12">
          <div className="relative w-full aspect-video md:aspect-[21/9] max-h-[500px] rounded-xl overflow-hidden mb-14 border border-[#dedede]">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              sizes="(max-width: 1000px) 100vw, 1000px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* CONTENT + SIDEBAR */}
        <div className="max-w-[1200px] mx-auto px-6 w-full flex flex-col lg:flex-row gap-16 relative pt-4">

          {/* MAIN CONTENT */}
          <div className="lg:w-2/3 w-full">
            <div className="prose prose-lg max-w-none text-text-secondary">
              <ContentComponent />
            </div>

            {/* CTA BOX */}
            <div className="mt-14 bg-[#0b0b0b] text-white rounded-xl p-8 md:p-10">
              <p className="eyebrow mb-3">Free consultation</p>
              <h3 className="text-[28px] font-bold leading-tight mb-3 text-white">{post.ctaTitle}</h3>
              <p className="text-white/65 mb-7 leading-relaxed">{post.ctaDesc}</p>
              <Link href="/contact" className="inline-flex items-center gap-2 bg-[#E62222] text-white rounded-md px-6 py-3.5 font-semibold text-[15px] hover:bg-[#C41C1C] transition-colors">Book a Free Consultation</Link>
            </div>

            {/* AUTHOR */}
            <div className="border-t border-border mt-14 pt-10">
              <p className="eyebrow mb-6">About the author</p>
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="w-16 h-16 rounded-full bg-[#0d0d0d] flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">AS</div>
                <div>
                  <h4 className="font-display text-[22px] font-bold text-[#0d0d0d]">Asad Saif</h4>
                  <p className="text-sm text-accent-primary mb-3">Founder, Pure Marketing</p>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Asad founded Pure Marketing after seeing local businesses in Hamilton and the GTA lose customers to competitors with better online presence. Pure Marketing works exclusively with local service businesses to build marketing systems that generate consistent, measurable growth.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="hidden lg:block lg:w-1/3 relative">
            <div className="sticky top-32">

              {/* Table of Contents */}
              <div className="border-t-2 border-[#0d0d0d] pt-5 mb-10">
                <h4 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#777] mb-4">In this article</h4>
                <ul className="space-y-3 text-sm text-text-secondary">
                  {post.toc.map((item) => (
                    <li key={item} className="text-[#333] leading-snug">{item}</li>
                  ))}
                </ul>
              </div>

              {/* CTA Card */}
              <div className="bg-[#0b0b0b] text-white rounded-xl p-6 mb-10">
                <p className="eyebrow mb-3">Free strategy call</p>
                <h4 className="text-[22px] font-bold leading-tight mb-3 text-white">See What&apos;s Possible for Your Business</h4>
                <p className="text-sm text-white/60 mb-5 leading-relaxed">We will review your current online presence and show you where the biggest lead opportunities are.</p>
                <Link href="/contact" className="block w-full text-center bg-[#E62222] text-white rounded-md px-5 py-3 font-semibold text-[14px] hover:bg-[#C41C1C] transition-colors">Book a Free Consultation</Link>
              </div>

              {/* Our services */}
              <div className="border-t-2 border-[#0d0d0d] pt-5">
                <h4 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#777] mb-2">Our services</h4>
                <ul>
                  {CORE_SERVICES.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={s.href}
                        className="group flex items-center justify-between gap-3 border-b border-[#e6e6e6] py-3 text-[15px] font-medium text-[#222] hover:text-[#E62222] transition-colors"
                      >
                        {s.shortName}
                        <ArrowUpRight className="w-4 h-4 text-[#bbb] group-hover:text-[#E62222] transition-colors flex-shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        </div>
      </div>

      <CTABanner />
    </div>
  );
}
