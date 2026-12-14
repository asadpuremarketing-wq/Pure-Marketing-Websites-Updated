import type { Metadata } from "next";
import { Inter, Barlow_Semi_Condensed } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Script from "next/script";
import { CORE_SERVICES } from "@/lib/services";
import ClickTracker from "@/components/ui/ClickTracker";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Display face for headings: a sturdy condensed sans that echoes the PURE wordmark.
const display = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const BASE = "https://www.puremarketing.ca";

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "Pure Marketing | Lead Generation, Social Media & AI Automation Agency",
    template: "%s | Pure Marketing",
  },
  description:
    "Pure Marketing is a results-driven marketing and AI automation agency helping contractors and service businesses acquire customers, build stronger brands and automate customer communication.",
  keywords: [
    "lead generation for contractors",
    "customer acquisition for service businesses",
    "social media management",
    "AI receptionist",
    "AI automation agency",
    "AI call answering for contractors",
    "lead generation for local businesses",
    "home service lead generation",
    "contractor marketing",
    "local customer acquisition",
    "Google Maps optimization for contractors",
    "local SEO for service businesses",
    "Google Ads for contractors",
    "electrician marketing",
    "plumber marketing",
    "HVAC marketing",
    "Pure Marketing",
  ],
  authors: [{ name: "Pure Marketing", url: BASE }],
  creator: "Pure Marketing",
  publisher: "Pure Marketing",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: BASE,
    siteName: "Pure Marketing",
    title: "Pure Marketing | Lead Generation, Social Media & AI Automation Agency",
    description:
      "We help service businesses acquire more customers, build a stronger brand and automate customer communication with AI.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Pure Marketing - Lead Generation, Social Media & AI Automation Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pure Marketing | Lead Generation, Social Media & AI Automation Agency",
    description:
      "We help service businesses acquire more customers, build a stronger brand and automate customer communication with AI.",
    images: ["/opengraph-image"],
  },
  alternates: {
    canonical: BASE,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "",
  },
};

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "MarketingAgency"],
  "@id": `${BASE}/#organization`,
  name: "Pure Marketing",
  url: BASE,
  logo: `${BASE}/favicon.svg`,
  image: `${BASE}/opengraph-image`,
  description:
    "Pure Marketing is a Hamilton, Ontario based marketing and AI automation agency. It helps contractors, electricians, plumbers, HVAC companies, roofers and other service businesses acquire customers through lead generation, build their brand through social media management, and automate customer communication with AI receptionists.",
  telephone: "+16479512786",
  email: "info@puremarketing.ca",
  address: {
    "@type": "PostalAddress",
    streetAddress: "870 Queenston Rd",
    postalCode: "L8G 0B9",
    addressLocality: "Hamilton",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 43.2557,
    longitude: -79.8711,
  },
  areaServed: [
    { "@type": "City", name: "Hamilton", addressRegion: "ON" },
    { "@type": "City", name: "Toronto", addressRegion: "ON" },
    { "@type": "City", name: "Mississauga", addressRegion: "ON" },
    { "@type": "City", name: "Brampton", addressRegion: "ON" },
    { "@type": "Country", name: "Canada" },
    { "@type": "Country", name: "United States" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "20:00",
    },
  ],
  founder: {
    "@type": "Person",
    "@id": `${BASE}/#founder`,
    name: "Asad",
    jobTitle: "Founder & Digital Marketing Specialist",
    worksFor: { "@id": `${BASE}/#organization` },
    url: BASE,
  },
  knowsAbout: [
    "Lead Generation for Contractors",
    "Customer Acquisition",
    "Google Ads",
    "Meta Ads",
    "Local SEO",
    "Google Maps Optimization",
    "AI Search Optimization",
    "Conversion Rate Optimization",
    "Social Media Management",
    "Short-Form Video Content",
    "AI Receptionists",
    "AI Call Automation",
    "CRM Integration",
  ],
  sameAs: [
    "https://www.instagram.com/puremarketing0",
    "https://www.facebook.com/profile.php?id=61576684511407",
    "https://www.linkedin.com/company/pure-marketing0/",
    "https://maps.app.goo.gl/a1Rx6gwFfTPTayaN9",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Pure Marketing Services",
    itemListElement: CORE_SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", "@id": `${BASE}${s.href}#service`, name: s.name, url: `${BASE}${s.href}` },
    })),
  },
};

const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${BASE}/#founder`,
  name: "Asad",
  jobTitle: "Founder & Digital Marketing Specialist",
  worksFor: { "@id": `${BASE}/#organization` },
  url: BASE,
  knowsAbout: [
    "Lead Generation for Contractors",
    "Customer Acquisition",
    "Social Media Management",
    "AI Automation",
  ],
  sameAs: [
    "https://www.linkedin.com/company/pure-marketing0/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.youtube-nocookie.com" />
        <link rel="dns-prefetch" href="https://img.youtube.com" />
        <link rel="dns-prefetch" href="https://tracker.metricool.com" />
      </head>
      <body
        className={`${inter.variable} ${display.variable} font-sans antialiased bg-background-primary text-text-primary min-h-screen flex flex-col`}
      >
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-00Y9QWYSJJ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-00Y9QWYSJJ');
          `}
        </Script>
        <script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA) }}
        />
        <script
          id="person-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_SCHEMA) }}
        />
        {/* Metricool */}
        <Script id="metricool" strategy="afterInteractive">
          {`function loadScript(a){var b=document.getElementsByTagName("head")[0],c=document.createElement("script");c.type="text/javascript",c.src="https://tracker.metricool.com/resources/be.js",c.onreadystatechange=a,c.onload=a,b.appendChild(c)}loadScript(function(){beTracker.t({hash:"5a37a45ea1e90be624523d5e245e75b0"})});`}
        </Script>
        <ClickTracker />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
