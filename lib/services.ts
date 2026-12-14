/**
 * Single source of truth for Pure Marketing's three core services.
 * Used by the navbar, footer, homepage, services hub, city/industry
 * templates, and contact forms so service names and URLs never drift.
 *
 * Plain data only (icon keys are strings) so it can be imported from
 * both server and client components.
 */

export type ServiceSlug = "lead-generation" | "social-media-management" | "ai-automation";

export interface CoreService {
  slug: ServiceSlug;
  href: string;
  /** Full service name. */
  name: string;
  /** Short label for navigation and compact UI. */
  shortName: string;
  /** Value sent with contact form submissions. */
  formValue: string;
  /** One-line benefit statement. */
  tagline: string;
  /** Two-sentence summary for cards and AI/LLM summaries. */
  summary: string;
  /** What's included. Shown as bullets on cards. */
  components: string[];
  icon: "TrendingUp" | "Share2" | "Bot";
  flagship?: boolean;
}

export const CORE_SERVICES: CoreService[] = [
  {
    slug: "lead-generation",
    href: "/services/lead-generation",
    name: "Lead Generation & Customer Acquisition",
    shortName: "Lead Generation",
    formValue: "Lead Generation & Customer Acquisition",
    tagline: "A complete customer acquisition system that turns local searches into calls, estimates and booked jobs.",
    summary:
      "Our flagship service for contractors, electricians, plumbers, HVAC companies, roofers and other local service businesses. Websites, ads, local SEO, AI search optimization and conversion tracking work together as one system built to bring in more qualified leads and customers.",
    components: [
      "Lead generation websites & landing pages",
      "Google Ads & Meta Ads",
      "Local SEO & Google Maps optimization",
      "Organic lead generation",
      "AI search optimization",
      "Conversion tracking & optimization",
    ],
    icon: "TrendingUp",
    flagship: true,
  },
  {
    slug: "social-media-management",
    href: "/services/social-media-management",
    name: "Social Media Management",
    shortName: "Social Media Management",
    formValue: "Social Media Management",
    tagline: "A professional, consistent social media presence that builds trust and keeps your brand top of mind.",
    summary:
      "Strategy, short-form video, graphic design, copywriting, scheduling and reporting handled for you, so your business shows up consistently and professionally on the platforms your customers use.",
    components: [
      "Social media strategy",
      "Short-form video creation & editing",
      "Graphic design & photo content",
      "Content planning & copywriting",
      "Scheduling & publishing",
      "Performance reporting",
    ],
    icon: "Share2",
  },
  {
    slug: "ai-automation",
    href: "/services/ai-automation",
    name: "AI Automation & AI Receptionist",
    shortName: "AI Automation",
    formValue: "AI Automation / AI Receptionist",
    tagline: "An AI receptionist that answers every call, qualifies the lead and books the appointment, 24/7.",
    summary:
      "AI-powered call answering and customer communication that handles inquiries, qualifies leads, books appointments and transfers urgent calls to your team, connected to your calendar and CRM.",
    components: [
      "24/7 AI-powered call answering",
      "Automated appointment booking",
      "Customer inquiry handling",
      "Lead qualification",
      "Intelligent call transfers",
      "CRM & calendar integrations",
    ],
    icon: "Bot",
  },
];

export const getService = (slug: ServiceSlug) =>
  CORE_SERVICES.find((s) => s.slug === slug)!;

export const INDUSTRY_LINKS = [
  { name: "Electricians", href: "/industries/electricians" },
  { name: "Plumbers", href: "/industries/plumbers" },
  { name: "HVAC", href: "/industries/hvac" },
  { name: "Roofing", href: "/industries/roofing" },
  { name: "Painters", href: "/industries/painters" },
  { name: "Exterior & Siding", href: "/industries/exterior-services" },
  { name: "Locksmiths", href: "/industries/locksmiths" },
  { name: "General Contractors", href: "/industries/general-contractors" },
];

/** Options for the "Which service are you interested in?" form field. */
export const SERVICE_FORM_OPTIONS = [
  ...CORE_SERVICES.map((s) => ({ value: s.formValue, label: s.name, slug: s.slug as string })),
  { value: "Not sure yet", label: "Not sure yet / a combination", slug: "" },
];
