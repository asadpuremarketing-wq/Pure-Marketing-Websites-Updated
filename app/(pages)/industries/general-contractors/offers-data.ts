/** Contractor offer content, shared by the page (metadata, schema) and the client sections. */

export type OfferKey = "appointments" | "monthly" | "premium";

export interface Offer {
  key: OfferKey;
  id: string;
  /** Recorded as the "Service" on inquiries; keep short and unique. */
  formValue: string;
  option: string;
  name: string;
  shortName: string;
  price: string;
  priceUnit: string;
  /** One-line price summary used on the inquiry form and in the lead email. */
  priceLine: string;
  /** Monthly programs: fee and ad budget, shown as separate lines. */
  breakdown?: { label: string; amount: string }[];
  target?: string;
  summary: string;
  includesIntro?: string;
  includes: readonly string[];
  terms?: readonly string[];
  note?: string;
  cta: string;
  highlight?: string;
}

export const OFFERS: Record<OfferKey, Offer> = {
  appointments: {
    key: "appointments",
    id: "pay-per-appointment",
    formValue: "Pay Per Qualified Appointment",
    option: "Option 1",
    name: "Pay Per Qualified Appointment",
    shortName: "Pay per appointment",
    price: "$250",
    priceUnit: "CAD per attended, qualified in-home estimate",
    priceLine: "$250 CAD per qualified, attended appointment",
    breakdown: [
      { label: "Management fee", amount: "None" },
      { label: "Advertising budget", amount: "Included in price" },
    ],
    summary: "You pay only when a qualified homeowner actually attends the estimate. We cover the advertising.",
    includes: [
      "Advertising and customer acquisition",
      "Exclusive homeowner leads",
      "Customer qualification",
      "Project requirements and budget verification",
      "Appointment scheduling directly into your calendar",
      "Appointment confirmations and reminders",
    ],
    terms: [
      "No monthly management fee",
      "No separate advertising budget",
      "No shared appointments",
      "No charge for customer no-shows",
      "You pay only for qualified, attended appointments",
    ],
    cta: "Get Qualified Appointments",
  },
  monthly: {
    key: "monthly",
    id: "monthly-program",
    formValue: "Affordable Monthly Program",
    option: "Option 2",
    name: "Affordable Monthly Program",
    shortName: "Affordable monthly",
    price: "$1,200",
    priceUnit: "CAD total per month",
    priceLine: "$1,200 CAD/month ($500 management fee + $700 advertising budget)",
    breakdown: [
      { label: "Management fee", amount: "$500 CAD/month" },
      { label: "Advertising budget", amount: "$700 CAD/month" },
    ],
    target: "Target: 5–6 qualified, attended in-home estimates per month",
    summary: "A complete acquisition program run on advertising accounts you own, with a CRM and booking calendar built in.",
    includes: [
      "Advertising strategy and management",
      "Ad creative production",
      "Campaign optimization",
      "Lead generation and qualification",
      "Customer follow-ups",
      "Appointment scheduling and reminders",
      "Dedicated CRM and booking calendar",
      "Performance and revenue tracking",
    ],
    note: "You keep ownership of your marketing assets and advertising accounts.",
    cta: "Start My Monthly Program",
  },
  premium: {
    key: "premium",
    id: "premium-program",
    formValue: "Premium Monthly Program",
    option: "Option 3",
    name: "Premium Monthly Program",
    shortName: "Premium monthly",
    price: "$1,700",
    priceUnit: "CAD total per month",
    priceLine: "$1,700 CAD/month ($1,000 management fee + $700 advertising budget)",
    breakdown: [
      { label: "Management fee", amount: "$1,000 CAD/month" },
      { label: "Advertising budget", amount: "$700 CAD/month" },
    ],
    target: "Target: a customized monthly appointment target, agreed with you based on your service area, competition, advertising requirements and capacity",
    summary: "Designed for contractors requiring more extensive customer acquisition campaigns.",
    includesIntro: "Everything in the Affordable Monthly Program, plus:",
    includes: [
      "More comprehensive campaign management",
      "Creative testing and optimization",
      "Support for multiple services or service areas where appropriate",
      "More detailed performance monitoring and reporting",
      "A customized monthly appointment target",
    ],
    note: "You keep ownership of your marketing assets and advertising accounts.",
    cta: "Start My Premium Program",
    highlight: "Most comprehensive",
  },
};

export const OFFER_ORDER: OfferKey[] = ["appointments", "monthly", "premium"];

export const QUALIFICATION_CRITERIA = [
  { title: "Decision-maker", desc: "With the homeowner or an authorized decision-maker." },
  { title: "In your service area", desc: "Located within the area you serve." },
  { title: "Matches your services", desc: "For work you actually offer." },
  { title: "Genuine project", desc: "A real project the homeowner plans to have done." },
  { title: "Meets your budget criteria", desc: "Fits the budget range we agree on with you." },
  { title: "Confirmed date and time", desc: "A confirmed appointment on your calendar." },
] as const;

export const TARGET_DISCLAIMER =
  "Appointment targets are performance objectives, not guaranteed results. Actual volume depends on your service area, services, season, competition and offer.";

export const CONTRACTOR_FAQS: { q: string; a: string }[] = [
  {
    q: "What's the difference between the three options?",
    a: "Pay Per Qualified Appointment has no monthly fee or ad budget: we fund the advertising and you pay $250 CAD for each qualified homeowner who attends an in-home estimate. The two monthly programs are a fixed monthly investment made up of a management fee plus a separate advertising budget, run on accounts you own. The Affordable Monthly Program is $1,200 CAD per month ($500 management fee plus $700 advertising budget). The Premium Monthly Program is $1,700 CAD per month ($1,000 management fee plus $700 advertising budget).",
  },
  {
    q: "How is Premium different from the Affordable Monthly Program?",
    a: "Both monthly programs have the same $700 CAD monthly advertising budget. Premium has a higher management fee ($1,000 CAD instead of $500 CAD) because it's designed for contractors who need more extensive customer acquisition campaigns: more comprehensive campaign management, creative testing and optimization, support for multiple services or service areas where appropriate, and more detailed performance monitoring and reporting.",
  },
  {
    q: "What counts as a qualified appointment?",
    a: "The appointment must be with the homeowner or an authorized decision-maker, within your service area, for services you offer, with a genuine project requirement that meets the agreed budget criteria, and with a confirmed date and time.",
  },
  {
    q: "What happens if the homeowner doesn't show up?",
    a: "On Pay Per Qualified Appointment you aren't charged for no-shows. You only pay for qualified appointments that are attended. On both monthly programs, only qualified, attended estimates count toward the monthly target.",
  },
  {
    q: "Are the leads and appointments exclusive?",
    a: "Yes on Pay Per Qualified Appointment: leads are exclusive and appointments are never shared with other contractors. On the monthly programs, campaigns run in advertising accounts that you own.",
  },
  {
    q: "Are appointment numbers guaranteed?",
    a: "No. On the Affordable Monthly Program the target is 5–6 qualified, attended in-home estimates per month. On the Premium Monthly Program the target is customized and agreed with you. Both are performance objectives rather than guarantees, and results depend on your service area, services, season, competition and offer. If you want to pay strictly per result, Pay Per Qualified Appointment is the better fit.",
  },
  {
    q: "How is the Premium appointment target set?",
    a: "There's no fixed number for Premium. We agree on a monthly appointment target with you based on your service area, competition, advertising requirements and capacity. Like every target, it's a performance objective, not a guarantee.",
  },
  {
    q: "Who pays for the advertising?",
    a: "On Pay Per Qualified Appointment, advertising is included in the $250 CAD per appointment and there's no separate ad budget. On both monthly programs, the advertising budget is $700 CAD per month and is separate from the management fee ($500 CAD on Affordable, $1,000 CAD on Premium).",
  },
  {
    q: "Do I own the ad accounts and marketing assets?",
    a: "On both monthly programs, yes. You retain ownership of your marketing assets and advertising accounts.",
  },
  {
    q: "How do appointments get booked?",
    a: "We qualify each homeowner, verify the project requirements and budget, and schedule the estimate directly into your calendar. Homeowners receive confirmations and reminders before the visit.",
  },
];
