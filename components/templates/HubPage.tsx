import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
      <PageHero label={label} title={title} titleAccent={accent} subtitle={subtitle} breadcrumbs={[{ label: breadcrumb }]} fadeToColor="#ffffff" />
      <section className="bg-white py-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <p className="text-[17px] text-[#555] leading-relaxed max-w-[760px] mx-auto text-center mb-12">{intro}</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((it) => (
              <li key={it.href}>
                <Link
                  href={it.href}
                  className="group flex flex-col h-full rounded-2xl border border-[#e8e8e8] bg-white p-6 hover:border-accent-primary/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <h2 className="text-[18px] font-black text-[#0d0d0d] mb-2 group-hover:text-accent-primary transition-colors">{it.name}</h2>
                  <p className="text-sm text-[#666] leading-relaxed flex-grow">{it.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-accent-primary group-hover:gap-3 transition-all">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {footer && <div className="mt-12 text-center text-[15px] text-[#555]">{footer}</div>}
        </div>
      </section>
      <CTABanner />
    </div>
  );
}
