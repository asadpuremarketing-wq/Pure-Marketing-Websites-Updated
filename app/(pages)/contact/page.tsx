"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import CTABanner from "@/components/sections/CTABanner";
import PageHero from "@/components/ui/PageHero";
import BrandMark from "@/components/ui/BrandMark";
import FAQSection from "@/components/sections/FAQSection";
import { SERVICE_FORM_OPTIONS } from "@/lib/services";
import { HoneypotField, spamFields, useFormStartedAt } from "@/components/ui/SpamGuard";
import { trackLead } from "@/lib/analytics";
import { FAQS } from "@/lib/contact-faqs";

/* ─── Social icon SVGs ─────────────────────────────────────── */
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const startedAt = useFormStartedAt();
  const [service, setService] = useState("");
  const [wantsProposal, setWantsProposal] = useState(false);

  // Pre-select the service (and proposal request) when arriving from a service page CTA.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const match = SERVICE_FORM_OPTIONS.find((o) => o.slug && o.slug === params.get("service"));
    if (match) setService(match.value);
    if (params.get("request") === "proposal") setWantsProposal(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      industry: (form.elements.namedItem("industry") as HTMLSelectElement).value,
      service,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
      strategyCall: (form.elements.namedItem("strategy_call") as HTMLInputElement).checked,
      ...spamFields(form, startedAt.current),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        trackLead("contact_page", data.service);
        setFormStatus("success");
        form.reset();
        setService("");
        setWantsProposal(false);
        setTimeout(() => setFormStatus("idle"), 6000);
      } else {
        setFormStatus("error");
        setTimeout(() => setFormStatus("idle"), 5000);
      }
    } catch {
      setFormStatus("error");
      setTimeout(() => setFormStatus("idle"), 5000);
    }
  };

  const field =
    "w-full bg-white border border-[#d6d6d6] rounded-md px-4 py-3.5 text-base text-[#0d0d0d] placeholder:text-[#9a9a9a] focus:outline-none focus:border-[#0d0d0d] transition-colors";
  const labelCls = "text-[13px] text-[#333] font-semibold block mb-2";

  return (
    <div className="flex flex-col min-h-screen">

      <PageHero
        label="Contact"
        title="Book a Free Consultation"
        titleAccent="or Request a Proposal"
        subtitle="Tell us about your business and goals. We'll recommend the right mix of lead generation, social media and AI automation, and send you a customized proposal."
        breadcrumbs={[{ label: "Contact" }]}
      />

      {/* Form + contact details */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

            {/* Form */}
            <motion.div {...fadeUp(0)} className="w-full lg:flex-[3] min-w-0">
              <div className="relative">
                <p className="eyebrow mb-4">Send us a message</p>
                <h2 className="text-[32px] md:text-[42px] font-bold leading-[1.05] text-[#0d0d0d] mb-8">
                  Tell us where you want your business to be.
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                  <HoneypotField />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className={labelCls}>Your name</label>
                      <input required id="contact-name" name="name" type="text" placeholder="First and last name" className={field} />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className={labelCls}>Phone number</label>
                      <input required id="contact-phone" name="phone" type="tel" placeholder="(647) 555-0100" className={field} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className={labelCls}>Email address</label>
                    <input required id="contact-email" name="email" type="email" placeholder="you@example.com" className={field} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-service" className={labelCls}>Service you&apos;re interested in</label>
                      <select
                        required
                        name="service"
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className={`${field} appearance-none`}
                      >
                        <option value="" disabled>Select a service...</option>
                        {SERVICE_FORM_OPTIONS.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-industry" className={labelCls}>Type of business</label>
                      <select required name="industry" id="contact-industry" defaultValue="" className={`${field} appearance-none`}>
                        <option value="" disabled>Select your industry...</option>
                        <option value="Electrician">Electrician</option>
                        <option value="Plumber">Plumber</option>
                        <option value="HVAC">HVAC</option>
                        <option value="Painter">Painter</option>
                        <option value="Roofing">Roofing</option>
                        <option value="Exterior & Siding">Exterior & Siding</option>
                        <option value="General Contractor">General Contractor</option>
                        <option value="Locksmith">Locksmith</option>
                        <option value="Other Trade or Home Service">Other Trade or Home Service</option>
                        <option value="Other Business or Brand">Other Business or Brand</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className={labelCls}>Tell us about your goals</label>
                    <textarea
                      required
                      id="contact-message"
                      name="message"
                      rows={6}
                      placeholder="What are your goals? e.g. more booked jobs, a stronger social presence, never missing a call"
                      className={`${field} resize-none`}
                    />
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="strategy_call"
                      id="strategy"
                      checked={wantsProposal}
                      onChange={(e) => setWantsProposal(e.target.checked)}
                      className="w-4 h-4 accent-[#E62222]"
                    />
                    <label htmlFor="strategy" className="text-[14px] text-[#444] ml-2.5 cursor-pointer">
                      Please send me a customized proposal
                    </label>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className="bg-[#E62222] text-white rounded-md px-7 py-4 font-semibold text-[15px] hover:bg-[#C41C1C] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {formStatus === "submitting"
                        ? "Sending..."
                        : formStatus === "error"
                        ? "Something went wrong, try again"
                        : "Book My Free Consultation"}
                    </button>
                    <p className="text-[13px] text-[#666]">We typically respond within 2 hours during business hours.</p>
                  </div>
                </form>

                {/* Success overlay */}
                <AnimatePresence>
                  {formStatus === "success" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-[#0b0b0b] z-20 flex flex-col items-start justify-center p-10 rounded-xl"
                    >
                      <BrandMark className="w-10 text-[#E62222] mb-6" />
                      <h3 className="text-[32px] font-bold text-white mb-2">Thanks for reaching out.</h3>
                      <p className="text-white/60 text-[15px]">We have received your message and will be in touch soon.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Contact details */}
            <motion.aside {...fadeUp(0.1)} className="w-full lg:flex-[2] min-w-0">
              <div className="bg-[#0b0b0b] text-white rounded-xl p-8 lg:sticky lg:top-28">
                <h2 className="text-[28px] font-bold leading-tight text-white">Prefer to talk?</h2>
                <p className="text-white/60 text-[15px] mt-2 mb-8">Call us, email us, or drop by the office.</p>

                <dl className="border-t border-white/15">
                  <div className="border-b border-white/15 py-5">
                    <dt className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/45"><Phone className="w-3.5 h-3.5" /> Phone</dt>
                    <dd className="mt-2">
                      <a href="tel:+16479512786" className="font-display text-[24px] font-bold hover:text-[#E62222] transition-colors">+1 647-951-2786</a>
                      <p className="text-[13px] text-white/50 mt-1">Monday to Friday, 8am to 8pm ET</p>
                    </dd>
                  </div>
                  <div className="border-b border-white/15 py-5">
                    <dt className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/45"><Mail className="w-3.5 h-3.5" /> Email</dt>
                    <dd className="mt-2">
                      <a href="mailto:info@puremarketing.ca" className="font-display text-[22px] font-bold hover:text-[#E62222] transition-colors break-all">info@puremarketing.ca</a>
                      <p className="text-[13px] text-white/50 mt-1">We reply to all emails within 24 hours</p>
                    </dd>
                  </div>
                  <div className="border-b border-white/15 py-5">
                    <dt className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/45"><MapPin className="w-3.5 h-3.5" /> Office</dt>
                    <dd className="mt-2">
                      <p className="text-[17px] font-semibold">870 Queenston Rd</p>
                      <p className="text-[14px] text-white/60">Stoney Creek, ON L8G 0B9</p>
                      <a
                        href="https://maps.google.com/?q=870+Queenston+Rd,+Stoney+Creek,+ON+L8G+0B9"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[14px] text-[#E62222] mt-2 hover:underline"
                      >
                        View on Google Maps <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="flex items-center gap-3 pt-6">
                  <span className="text-[13px] text-white/50 mr-1">Follow us</span>
                  {[
                    { href: "https://www.linkedin.com/company/pure-marketing0/", title: "LinkedIn", Icon: LinkedinIcon },
                    { href: "https://www.facebook.com/profile.php?id=61576684511407", title: "Facebook", Icon: FacebookIcon },
                    { href: "https://www.instagram.com/puremarketing0", title: "Instagram", Icon: InstagramIcon },
                  ].map(({ href, title, Icon }) => (
                    <a
                      key={title}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={title}
                      aria-label={title}
                      className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-colors"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white pb-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="rounded-xl border border-[#dedede] overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2904.5!2d-79.7214!3d43.2157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882c9b2c2c2c2c2d%3A0x0!2s870+Queenston+Rd%2C+Stoney+Creek%2C+ON+L8G+0B9!5e0!3m2!1sen!2sca!4v1700000000000"
              width="100%"
              height="380"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pure Marketing Office Location"
            />
          </div>
        </div>
      </section>

      <FAQSection faqs={FAQS} heading="Common questions" />

      <CTABanner />
    </div>
  );
}
