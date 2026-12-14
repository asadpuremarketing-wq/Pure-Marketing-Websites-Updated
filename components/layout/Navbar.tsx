"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Calendar, TrendingUp, Share2, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { CORE_SERVICES, INDUSTRY_LINKS } from "@/lib/services";

const BookCallModal = dynamic(() => import("@/components/ui/BookCallModal"), { ssr: false });

const SERVICE_ICONS = { TrendingUp, Share2, Bot };

const NAV_ITEMS = [
  { label: "Results", href: "/results" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

// Pages with a dark hero - navbar text should be white when at top
const DARK_HERO_PATHS = ["/"];

type MenuKey = "services" | "industries" | null;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState<MenuKey>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const pathname = usePathname();

  const isDarkHero = DARK_HERO_PATHS.includes(pathname ?? "");
  const textColor = !isScrolled && isDarkHero ? "text-white" : "text-text-primary";
  const hoverColor = "hover:text-accent-primary";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeAll = () => { setOpenMenu(null); setIsMobileMenuOpen(false); };

  const linkClass = (href: string) =>
    `text-sm font-medium transition-colors duration-200 ${hoverColor} relative pb-0.5 ${
      pathname === href || (href !== "/" && pathname?.startsWith(href))
        ? "text-accent-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-accent-primary after:rounded-full"
        : textColor
    }`;

  const dropdownTrigger = (key: Exclude<MenuKey, null>, label: string, activePrefix: string) => (
    <button
      onClick={() => setOpenMenu(openMenu === key ? null : key)}
      onFocus={() => setOpenMenu(key)}
      onKeyDown={(e) => {
        if (e.key === "ArrowDown") { e.preventDefault(); setOpenMenu(key); }
        if (e.key === "Escape") setOpenMenu(null);
      }}
      aria-expanded={openMenu === key}
      aria-haspopup="menu"
      className={`flex items-center gap-1 text-sm font-medium transition-colors duration-200 ${hoverColor} py-2 cursor-pointer ${
        pathname?.startsWith(activePrefix) ? "text-accent-primary" : textColor
      }`}
    >
      {label}
      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openMenu === key ? "rotate-180" : ""}`} aria-hidden="true" />
    </button>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div
        className={`flex items-center justify-between px-6 h-[68px] transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-md border-b border-border"
            : isDarkHero
            ? "bg-transparent"
            : "bg-white border-b border-border"
        }`}
      >
        <div className="max-w-[1200px] w-full mx-auto flex items-center justify-between">
          <Link href="/" aria-label="Pure Marketing home" className="flex-shrink-0">
            <Image
              src={!isScrolled && isDarkHero ? "/brand/logo-horizontal-white.png" : "/brand/logo-horizontal.png"}
              alt="Pure Marketing"
              width={352}
              height={125}
              priority
              className="h-10 md:h-11 w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center space-x-7">
            {/* Services dropdown */}
            <div className="relative" onMouseEnter={() => setOpenMenu("services")} onMouseLeave={() => setOpenMenu(null)}>
              {dropdownTrigger("services", "Services", "/services")}
              <AnimatePresence>
                {openMenu === "services" && (
                  <div className="absolute top-full -left-4 w-[380px] pt-1">
                    <motion.div
                      role="menu"
                      aria-label="Services"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="bg-white border border-border rounded-xl shadow-xl p-2"
                      onKeyDown={(e) => { if (e.key === "Escape") setOpenMenu(null); }}
                    >
                      {CORE_SERVICES.map((s) => {
                        const Icon = SERVICE_ICONS[s.icon];
                        return (
                          <Link
                            key={s.slug}
                            href={s.href}
                            role="menuitem"
                            onClick={() => setOpenMenu(null)}
                            className={`flex items-start gap-3 rounded-lg px-3 py-3 transition-colors hover:bg-background-secondary ${
                              pathname === s.href ? "bg-background-secondary" : ""
                            }`}
                          >
                            <span className="w-9 h-9 rounded-lg bg-accent-primary/10 flex items-center justify-center flex-shrink-0">
                              <Icon className="w-4 h-4 text-accent-primary" />
                            </span>
                            <span className="min-w-0">
                              <span className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                                {s.shortName}
                                {s.flagship && (
                                  <span className="text-[9px] font-black uppercase tracking-wider text-accent-primary bg-accent-primary/10 rounded-full px-2 py-0.5">Flagship</span>
                                )}
                              </span>
                              <span className="block text-xs text-text-muted leading-snug mt-0.5">{s.tagline}</span>
                            </span>
                          </Link>
                        );
                      })}
                      <Link
                        href="/services"
                        role="menuitem"
                        onClick={() => setOpenMenu(null)}
                        className="block border-t border-border mt-1 px-3 pt-3 pb-2 text-xs font-semibold text-accent-primary hover:underline"
                      >
                        View all services →
                      </Link>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Industries dropdown */}
            <div className="relative" onMouseEnter={() => setOpenMenu("industries")} onMouseLeave={() => setOpenMenu(null)}>
              {dropdownTrigger("industries", "Industries", "/industries")}
              <AnimatePresence>
                {openMenu === "industries" && (
                  <div className="absolute top-full left-0 w-52 pt-1">
                    <motion.div
                      role="menu"
                      aria-label="Industry pages"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="bg-white border border-border rounded-xl shadow-xl py-2"
                      onKeyDown={(e) => { if (e.key === "Escape") setOpenMenu(null); }}
                    >
                      {INDUSTRY_LINKS.map((industry) => (
                        <Link
                          key={industry.name}
                          href={industry.href}
                          role="menuitem"
                          onClick={() => setOpenMenu(null)}
                          className={`block px-4 py-2.5 text-sm transition-colors hover:bg-background-secondary hover:text-accent-primary ${
                            pathname === industry.href ? "text-accent-primary font-semibold" : "text-text-primary"
                          }`}
                        >
                          {industry.name}
                        </Link>
                      ))}
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </div>

            {NAV_ITEMS.map(({ label, href }) => (
              <Link key={href} href={href} className={linkClass(href)}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setBookingOpen(true)}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg border transition-all duration-200 ${
                !isScrolled && isDarkHero
                  ? "border-white/20 text-white/80 hover:border-white/40 hover:text-white"
                  : "border-border text-text-secondary hover:border-accent-primary hover:text-accent-primary"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              Book a Call
            </button>
            <Link href="/contact?request=proposal" className="btn-primary text-sm">
              Request a Proposal
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className={`lg:hidden p-2 transition-colors ${!isScrolled && isDarkHero ? "text-white" : "text-text-primary"}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-border shadow-lg overflow-y-auto"
            style={{ maxHeight: "calc(100vh - 68px)" }}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-border">
              <Link href="/" onClick={closeAll} className={`px-6 py-4 text-[15px] font-medium ${pathname === "/" ? "text-accent-primary" : "text-text-primary"}`}>
                Home
              </Link>

              {(
                [
                  { key: "services" as const, label: "Services", prefix: "/services", links: [...CORE_SERVICES.map((s) => ({ name: s.shortName, href: s.href })), { name: "All Services", href: "/services" }] },
                  { key: "industries" as const, label: "Industries", prefix: "/industries", links: INDUSTRY_LINKS },
                ]
              ).map((group) => (
                <div key={group.key}>
                  <button
                    onClick={() => setMobileOpen(mobileOpen === group.key ? null : group.key)}
                    aria-expanded={mobileOpen === group.key}
                    className="w-full flex items-center justify-between px-6 py-4 text-[15px] font-medium text-text-primary"
                  >
                    <span className={pathname?.startsWith(group.prefix) ? "text-accent-primary" : ""}>{group.label}</span>
                    <ChevronDown className={`w-4 h-4 text-text-muted transition-transform duration-200 ${mobileOpen === group.key ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {mobileOpen === group.key && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden bg-[#fafafa]"
                      >
                        {group.links.map((l) => (
                          <Link
                            key={l.href}
                            href={l.href}
                            onClick={closeAll}
                            className={`block px-8 py-3 text-sm border-b border-border last:border-0 transition-colors ${
                              pathname === l.href ? "text-accent-primary font-semibold" : "text-text-secondary"
                            }`}
                          >
                            {l.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {[...NAV_ITEMS, { label: "Contact", href: "/contact" }].map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closeAll}
                  className={`px-6 py-4 text-[15px] font-medium transition-colors ${
                    pathname === href ? "text-accent-primary" : "text-text-primary"
                  }`}
                >
                  {label}
                </Link>
              ))}

              <div className="px-6 py-5 space-y-3">
                <button
                  onClick={() => { setBookingOpen(true); setIsMobileMenuOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 border border-border rounded-lg py-3 text-[15px] font-semibold text-text-primary hover:border-accent-primary hover:text-accent-primary transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  Book a Free Call
                </button>
                <Link href="/contact?request=proposal" onClick={closeAll} className="btn-primary text-center block w-full">
                  Request a Proposal
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <BookCallModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </header>
  );
}
