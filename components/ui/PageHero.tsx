"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import BrandMark from "@/components/ui/BrandMark";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  label?: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  /** @deprecated No longer used: the hero now ends with a hard edge. Kept so existing callers compile. */
  fadeToColor?: string;
  /** Optional call-to-action buttons rendered under the subtitle. */
  actions?: ReactNode;
}

export default function PageHero({
  label,
  title,
  titleAccent,
  subtitle,
  breadcrumbs,
  actions,
}: PageHeroProps) {
  return (
    <section className="relative bg-[#0b0b0b] pt-32 pb-14 md:pb-16 overflow-hidden border-b border-white/[0.06]">
      {/* Brand diamond, cropped off the right edge as a quiet watermark */}
      <BrandMark className="hidden md:block absolute -right-24 top-1/2 -translate-y-1/2 w-[420px] text-white/[0.035] pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 w-full">

        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-1.5 text-xs text-white/45 mb-8"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight className="w-3 h-3 text-white/25" />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/75">{crumb.label}</span>
                )}
              </span>
            ))}
          </motion.nav>
        )}

        {label && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="eyebrow mb-5"
          >
            {label}
          </motion.p>
        )}

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="text-[42px] md:text-[64px] font-bold text-white leading-[1.0] max-w-[820px]"
        >
          {titleAccent ? (
            <>
              {title}{" "}
              <span className="text-[#E62222]">{titleAccent}</span>
            </>
          ) : (
            title
          )}
        </motion.h1>

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-6 text-[17px] text-white/65 max-w-[600px] leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}

        {actions && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-8 flex flex-col sm:flex-row gap-3"
          >
            {actions}
          </motion.div>
        )}
      </div>
    </section>
  );
}
