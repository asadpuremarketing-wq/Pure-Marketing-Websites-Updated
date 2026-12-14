"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import { ALL_POSTS } from "@/lib/blog-posts";

const BASE = "https://www.puremarketing.ca";

const BLOG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${BASE}/blog`,
  name: "Marketing Blog: Pure Marketing",
  url: `${BASE}/blog`,
  description:
    "Local lead generation tips, Google Ads strategies, and customer acquisition tactics for local service businesses.",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog` },
    ],
  },
  mainEntity: { "@id": `${BASE}/#organization` },
};

export default function BlogPage() {
  const featured = ALL_POSTS[0];
  const remaining = ALL_POSTS.slice(1);

  return (
    <div className="flex flex-col min-h-screen">
      <script id="blog-collection-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BLOG_SCHEMA) }} />

      <PageHero
        label="Blog"
        title="Marketing Insights for"
        titleAccent="Local Businesses"
        subtitle="Strategies and case studies to help you grow your business."
        breadcrumbs={[{ label: "Blog" }]}
      />

      {/* Featured post */}
      <section className="bg-white pt-20 md:pt-24 pb-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="eyebrow mb-6">Latest article</p>
          <Link href={`/blog/${featured.slug}`} className="group grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#dedede]"
            >
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
                priority
              />
            </motion.div>

            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E62222] mb-4">{featured.category}</p>
              <h2 className="text-[34px] md:text-[44px] font-bold text-[#0d0d0d] leading-[1.03] mb-5 group-hover:text-[#E62222] transition-colors">
                {featured.title}
              </h2>
              <p className="text-[16.5px] text-[#555] leading-relaxed mb-6">{featured.excerpt}</p>
              <p className="text-[13.5px] text-[#777] mb-7">
                {featured.author} · {featured.date} · {featured.readTime}
              </p>
              <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#0d0d0d] border-b-2 border-[#E62222] pb-0.5">
                Read the article <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* All posts */}
      <section className="bg-white pb-24 flex-grow">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="border-t-2 border-[#0d0d0d] pt-8 mb-10 flex items-baseline justify-between gap-4">
            <h2 className="text-[30px] md:text-[36px] font-bold text-[#0d0d0d] leading-tight">All articles</h2>
            <span className="text-[14px] text-[#777]">{ALL_POSTS.length} articles</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {remaining.map((p) => (
              <Link href={`/blog/${p.slug}`} key={p.slug} className="group flex flex-col">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#dedede]">
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E62222] mt-5 mb-2">{p.category}</p>
                <h3 className="text-[22px] font-bold text-[#0d0d0d] leading-[1.15] mb-3 group-hover:text-[#E62222] transition-colors">{p.title}</h3>
                <p className="text-[15px] text-[#555] leading-relaxed line-clamp-2 mb-4">{p.excerpt}</p>
                <p className="text-[13px] text-[#888] mt-auto">
                  {p.author} · {p.date} · {p.readTime}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Follow / contact */}
      <section className="bg-[#0b0b0b] text-white py-20">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-end">
          <div>
            <p className="eyebrow mb-4">Want this for your business?</p>
            <h2 className="text-[34px] md:text-[44px] font-bold leading-[1.03]">
              Reading is good. A plan built for your market is better.
            </h2>
          </div>
          <div className="md:pb-2">
            <p className="text-[16px] text-white/60 leading-relaxed mb-6 max-w-[440px]">
              Book a free 30-minute consultation and we&apos;ll show you which of these ideas fit your business, or follow
              us on Instagram for new tips.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#E62222] text-white rounded-md px-6 py-3.5 font-semibold text-[15px] hover:bg-[#C41C1C] transition-colors"
              >
                Book a Free Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://www.instagram.com/puremarketing0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/25 text-white rounded-md px-6 py-3.5 font-semibold text-[15px] hover:border-white/60 transition-colors"
              >
                Follow on Instagram <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
