/** Contractor offer content, shared by the page (FAQ schema) and the client sections. */

export const OFFERS = {
  appointments: {
    id: "pay-per-appointment",
    formValue: "Pay Per Qualified Appointment",
    name: "Pay Per Qualified Appointment",
    price: "$250",
    priceUnit: "CAD per attended, qualified in-home estimate",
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
    id: "monthly-program",
    formValue: "Monthly Customer Acquisition",
    name: "Monthly Customer Acquisition",
    price: "$1,200",
    priceUnit: "CAD total monthly investment",
    breakdown: ["$500 CAD/month management fee", "$700 CAD/month advertising budget"],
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
    ownership: "You keep ownership of your marketing assets and advertising accounts.",
    cta: "Start My Monthly Program",
  },
} as const;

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
    q: "What's the difference between the two programs?",
    a: "Pay Per Qualified Appointment has no monthly fee or ad budget: we fund the advertising and you pay $250 CAD for each qualified homeowner who attends an in-home estimate. Monthly Customer Acquisition is a fixed $1,200 CAD per month ($500 management plus $700 advertising budget) that runs a complete program on accounts you own, targeting 5–6 qualified, attended estimates per month.",
  },
  {
    q: "What counts as a qualified appointment?",
    a: "The appointment must be with the homeowner or an authorized decision-maker, within your service area, for services you offer, with a genuine project requirement that meets the agreed budget criteria, and with a confirmed date and time.",
  },
  {
    q: "What happens if the homeowner doesn't show up?",
    a: "On Pay Per Qualified Appointment you aren't charged for no-shows. You only pay for qualified appointments that are attended. On the monthly program, only qualified, attended estimates count toward the monthly target.",
  },
  {
    q: "Are the leads and appointments exclusive?",
    a: "Yes on Pay Per Qualified Appointment: leads are exclusive and appointments are never shared with other contractors. On the monthly program, campaigns run in advertising accounts that you own.",
  },
  {
    q: "Are 5–6 appointments a month guaranteed?",
    a: "No. 5–6 qualified, attended in-home estimates per month is the target for the monthly program, a performance objective rather than a guarantee. Results depend on your service area, services, season, competition and offer. If you want to pay strictly per result, Pay Per Qualified Appointment is the better fit.",
  },
  {
    q: "Who pays for the advertising?",
    a: "On Pay Per Qualified Appointment, advertising is included in the $250 CAD per appointment and there's no separate ad budget. On the monthly program, $700 CAD of the $1,200 CAD monthly investment is the advertising budget.",
  },
  {
    q: "Do I own the ad accounts and marketing assets?",
    a: "On the Monthly Customer Acquisition program, yes. You retain ownership of your marketing assets and advertising accounts.",
  },
  {
    q: "How do appointments get booked?",
    a: "We qualify each homeowner, verify the project requirements and budget, and schedule the estimate directly into your calendar. Homeowners receive confirmations and reminders before the visit.",
  },
];
