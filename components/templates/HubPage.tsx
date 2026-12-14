import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/sections/CTABanner";

/** Simple, server-rendered index page linking to a set of child pages (industries, locations). */
export default function HubPage({
  label,
  title,
  accent,
  subtitle,
  breadcrumb,
  intro,
  items,
  footer,
}: {
  label: string;
  title: string;
  accent: string;
  subtitle: string;
  breadcrumb: string;
  intro: string;
  items: { name: string; href: string; desc: string }[];
  footer?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHero label={label} title={title} titleAccent={accent} subtitle={subtitle} breadcrumbs={[{ label: breadcrumb }]} />
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-[19px] md:text-[21px] text-[#222] leading-relaxed max-w-[760px] mb-14">{intro}</p>
          <ol className="border-t-2 border-[#0d0d0d]">
            {items.map((it, i) => (
              <li key={it.href} className="border-b border-[#dedede]">
                <Link
                  href={it.href}
                  className="group grid grid-cols-[40px_1fr_auto] md:grid-cols-[64px_minmax(0,0.9fr)_minmax(0,1.1fr)_auto] gap-x-4 md:gap-x-8 items-start py-7"
                >
                  <span className="font-display text-[15px] font-bold text-[#E62222] tabular-nums pt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-[22px] md:text-[26px] font-bold text-[#0d0d0d] leading-tight group-hover:text-[#E62222] transition-colors">
                    {it.name}
                  </h2>
                  <p className="hidden md:block text-[15px] text-[#555] leading-relaxed pt-1">{it.desc}</p>
                  <span className="w-10 h-10 rounded-full border border-[#0d0d0d]/20 flex items-center justify-center group-hover:bg-[#E62222] group-hover:border-[#E62222] group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <p className="md:hidden col-start-2 col-span-2 mt-2 text-[15px] text-[#555] leading-relaxed">{it.desc}</p>
                </Link>
              </li>
            ))}
          </ol>
          {footer && <div className="mt-10 text-[15px] text-[#555]">{footer}</div>}
        </div>
      </section>
      <CTABanner />
    </div>
  );
}
