import type { Metadata } from "next";
import ServicePageTemplate, { type ServicePageConfig } from "@/components/templates/ServicePageTemplate";
import { BASE_URL, buildServiceSchemas, JsonLd } from "@/lib/seo";
import { getService } from "@/lib/services";

const URL = `${BASE_URL}/services/social-media-management`;
const TITLE = "Social Media Management Services | Pure Marketing";
const DESCRIPTION =
  "Done-for-you social media management: strategy, short-form video, graphic design, copywriting, scheduling and reporting. Book a free consultation.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "social media management",
    "social media management Hamilton",
    "social media agency Ontario",
    "short-form video content",
    "Instagram management for businesses",
    "social media for contractors",
    "content creation agency Canada",
  ],
  alternates: { canonical: URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pure Marketing: Lead Generation, Social Media & AI Automation" }], url: URL, title: TITLE, description: DESCRIPTION },
  twitter: {
    images: ["/og-image.png"], card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const config: ServicePageConfig = {
  slug: "social-media-management",
  hero: {
    label: "Social Media Management",
    title: "Social Media Management",
    accent: "That Builds Your Brand",
    subtitle:
      "A professional, consistent presence on the platforms your customers use, planned, created, published and reported on for you.",
  },
  intro: {
    heading: "Your Social Media Is Often Your First Impression",
    paragraphs: [
      "Before customers call, many of them check your Instagram or Facebook. An inactive or inconsistent page makes an established business look smaller than it is, and a strong one builds trust before the first conversation.",
      "We handle your social media from strategy to reporting: short-form video, graphics and photo content, captions and copy, scheduling and publishing, so your brand stays visible and professional while you focus on running the business.",
    ],
  },
  highlights: [
    { value: "6", label: "Parts of the process handled for you" },
    { value: "100%", label: "Content approved by you first" },
    { value: "0", label: "Long-term contracts" },
  ],
  visual: "social",
  componentsLabel: "What's Included",
  componentsHeading: "Everything You Need to Show Up Consistently",
  componentsIntro:
    "From the plan to the post to the report, we take social media off your plate and make sure every piece of content reflects the quality of your business.",
  components: [
    { icon: "Target", title: "Social Media Strategy", desc: "A clear plan for which platforms to focus on, who you're speaking to, the content themes that fit your brand and the goals each month should move toward." },
    { icon: "Video", title: "Short-Form Video Creation & Editing", desc: "Reels, TikToks and Shorts filmed or edited for you, from project showcases and behind-the-scenes clips to tips and team introductions." },
    { icon: "ImageIcon", title: "Graphic Design & Photo Content", desc: "On-brand graphics, carousels and photo content that look professional and stay consistent across every platform." },
    { icon: "PenLine", title: "Content Planning & Copywriting", desc: "A monthly content calendar with captions and copy written in your brand voice, reviewed and approved by you before anything goes live." },
    { icon: "CalendarClock", title: "Scheduling & Publishing", desc: "Posts scheduled and published on time across Instagram, Facebook, TikTok, LinkedIn and other platforms that suit your business." },
    { icon: "BarChart3", title: "Performance Reporting", desc: "Regular reports on reach, engagement and audience growth, with clear notes on what's working and what we'll adjust next." },
  ],
  benefitsLabel: "Why It Matters",
  benefitsHeading: "A Stronger Brand That Supports Every Other Channel",
  benefits: [
    { icon: "ShieldCheck", title: "Build Credibility", desc: "A consistent, professional feed shows prospects you're established, active and proud of your work." },
    { icon: "Eye", title: "Increase Brand Awareness", desc: "Regular short-form video and posts keep your business in front of your local community and past customers." },
    { icon: "Repeat", title: "Stay Consistent", desc: "A planned calendar means your accounts never go quiet during busy season, when you have the least time to post." },
    { icon: "Clock", title: "Save Your Time", desc: "Hand off planning, creation and publishing so you and your team can focus on serving customers." },
  ],
  proof: "social",
  audienceHeading: "For Businesses and Brands That Want to Look Their Best Online",
  audienceIntro:
    "We work with service businesses, contractors and local brands that want a consistent, professional presence without managing it themselves.",
  audience: [
    { name: "Contractors & Trades", href: "/industries/general-contractors" },
    { name: "Home Service Companies" },
    { name: "Local Brands" },
    { name: "Restaurants & Food Businesses" },
    { name: "Professional Services" },
    { name: "Growing Small Businesses" },
  ],
  process: [
    { title: "Free Consultation", desc: "We learn about your business, brand, audience and goals, and review your current social media presence." },
    { title: "Custom Proposal & Strategy", desc: "You receive a tailored plan covering platforms, content mix, posting frequency and how we'll measure progress." },
    { title: "Create & Approve", desc: "We plan the month, produce the video, graphics and copy, and share everything with you for approval." },
    { title: "Publish & Report", desc: "We schedule and publish your content, then report on performance and refine the plan based on what resonates." },
  ],
  faqs: [
    { q: "What does your social media management service include?", a: "Social media strategy, short-form video creation and editing, graphic design and photo content, content planning and copywriting, scheduling and publishing, and performance reporting." },
    { q: "Which platforms do you manage?", a: "Typically Instagram, Facebook, TikTok and LinkedIn. We recommend the platforms that make the most sense for your audience and goals rather than spreading you across every network." },
    { q: "Do I get to approve content before it's posted?", a: "Yes. Content is planned in advance and shared with you for review and approval before it's published." },
    { q: "Do you create video content?", a: "Yes. Short-form video is a core part of the service. We can edit footage you capture, and film content on-site depending on your location and plan." },
    { q: "How much does social media management cost?", a: "We don't publish pricing because scope depends on platforms, posting frequency and how much video production you need. We'll cover this in your free consultation and outline it in a custom proposal." },
    { q: "Will social media generate leads for my business?", a: "Social media's main role is building trust, awareness and a professional presence, which supports every other channel. If your primary goal is generating leads, we recommend pairing it with our Lead Generation & Customer Acquisition service." },
    { q: "Is there a long-term contract?", a: "No. We work month-to-month." },
  ],
};

const service = getService("social-media-management");
const schemas = buildServiceSchemas({
  slug: "social-media-management",
  name: service.name,
  serviceType: "Social Media Management",
  description: DESCRIPTION,
  offers: service.components,
  audience: "Businesses and brands",
  faqs: config.faqs,
  breadcrumbName: service.shortName,
});

export default function SocialMediaManagementPage() {
  return (
    <>
      {schemas.map((s, i) => <JsonLd key={i} id={`social-media-schema-${i}`} data={s} />)}
      <ServicePageTemplate config={config} />
    </>
  );
}
