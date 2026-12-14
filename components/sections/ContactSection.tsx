"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SERVICE_FORM_OPTIONS } from "@/lib/services";
import { HoneypotField, spamFields, useFormStartedAt } from "@/components/ui/SpamGuard";
import { trackLead } from "@/lib/analytics";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay },
});

export default function ContactSection({ defaultService = "" }: { defaultService?: string }) {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const startedAt = useFormStartedAt();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      industry: (form.elements.namedItem("industry") as HTMLSelectElement).value,
      service: (form.elements.namedItem("service") as HTMLSelectElement).value,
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
        trackLead("contact_section", data.service);
        setFormStatus("success");
        form.reset();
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

  return (
    <section className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end mb-12">
          <div>
            <SectionLabel className="mb-4">Get in touch</SectionLabel>
            <h2 className="text-[38px] md:text-[54px] font-bold text-[#0d0d0d] leading-[1.02]">
              Tell us about your business.
            </h2>
          </div>
          <p className="text-[16px] text-[#5c5c5c] leading-relaxed md:pb-2 max-w-[440px]">
            A few details is all we need. We&apos;ll review where you are today and follow up with a customized proposal.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 xl:gap-10">
          {/* Form */}
          <motion.div {...fadeUp(0)} className="w-full lg:flex-[3] min-w-0">
            <div className="bg-white border border-[#dedede] rounded-xl p-6 sm:p-8 relative overflow-hidden">
              <h3 className="text-[24px] font-bold text-[#0d0d0d] mb-6">Send us a message</h3>

              <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                <HoneypotField />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm text-[#333] font-medium block mb-2">Your Name</label>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="First and last name"
                      className="w-full bg-white border border-[#ddd] rounded-xl px-4 py-3.5 text-base text-[#080808] focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-[#333] font-medium block mb-2">Phone Number</label>
                    <input
                      required
                      name="phone"
                      type="tel"
                      placeholder="(647) 555-0100"
                      className="w-full bg-white border border-[#ddd] rounded-xl px-4 py-3.5 text-base text-[#080808] focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm text-[#333] font-medium block mb-2">Email Address</label>
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-white border border-[#ddd] rounded-xl px-4 py-3.5 text-base text-[#080808] focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="section-service" className="text-sm text-[#333] font-medium block mb-2">Service You&apos;re Interested In</label>
                  <select
                    required
                    name="service"
                    id="section-service"
                    defaultValue={defaultService}
                    className="w-full bg-white border border-[#ddd] rounded-xl px-4 py-3.5 text-base text-[#080808] focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all appearance-none"
                  >
                    <option value="" disabled>Select a service...</option>
                    {SERVICE_FORM_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="section-industry" className="text-sm text-[#333] font-medium block mb-2">Type of Business</label>
                  <select
                    required
                    name="industry"
                    id="section-industry"
                    defaultValue=""
                    className="w-full bg-white border border-[#ddd] rounded-xl px-4 py-3.5 text-base text-[#080808] focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all appearance-none"
                  >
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

                <div>
                  <label className="text-sm text-[#333] font-medium block mb-2">Tell us about your goals</label>
                  <textarea
                    required
                    name="message"
                    rows={5}
                    placeholder="What are your goals? e.g. more booked jobs, a stronger social presence, never missing a call"
                    className="w-full bg-white border border-[#ddd] rounded-xl px-4 py-3.5 text-base text-[#080808] focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all resize-none"
                  />
                </div>

                <div className="flex items-center mt-2">
                  <input
                    type="checkbox"
                    name="strategy_call"
                    id="strategy-section"
                    className="w-4 h-4 text-accent-primary border-[#ddd] rounded focus:ring-accent-primary"
                  />
                  <label htmlFor="strategy-section" className="text-sm text-[#555] ml-2 cursor-pointer">
                    Please send me a customized proposal
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  className="w-full bg-accent-primary text-white rounded-md px-6 py-4 font-semibold text-base hover:bg-accent-hover transition-colors duration-300 mt-6 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {formStatus === "submitting"
                    ? "Sending..."
                    : formStatus === "error"
                    ? "Something went wrong, try again"
                    : "Book My Free Consultation"}
                </button>

                <p className="text-xs text-[#999] mt-3 text-center">
                  We typically respond within 2 hours during business hours.
                </p>
              </form>

              {/* Success Overlay */}
              <AnimatePresence>
                {formStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#0d0d0d]/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-center p-8 rounded-2xl"
                  >
                    <div className="w-16 h-16 bg-accent-primary rounded-full flex items-center justify-center mb-4 shadow-xl shadow-accent-primary/30">
                      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-[24px] font-black text-white mb-2">Thanks for reaching out!</h3>
                    <p className="text-[#aaa] text-sm">We have received your message and will be in touch soon.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Contact details */}
          <motion.div {...fadeUp(0.1)} className="w-full lg:flex-[2] min-w-0">
            <div className="bg-[#0b0b0b] text-white rounded-xl p-7 sm:p-8">
              <p className="eyebrow mb-6">Prefer to talk?</p>
              <dl className="divide-y divide-white/10 border-y border-white/10">
                <div className="py-5">
                  <dt className="text-[12px] uppercase tracking-[0.14em] text-white/45 mb-1.5 flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> Phone</dt>
                  <dd>
                    <a href="tel:+16479512786" className="text-[24px] font-display font-bold hover:text-[#E62222] transition-colors">647-951-2786</a>
                    <p className="text-[13.5px] text-white/55 mt-1">Monday to Friday, 8am to 8pm ET</p>
                  </dd>
                </div>
                <div className="py-5">
                  <dt className="text-[12px] uppercase tracking-[0.14em] text-white/45 mb-1.5 flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> Email</dt>
                  <dd>
                    <a href="mailto:info@puremarketing.ca" className="text-[20px] font-display font-bold hover:text-[#E62222] transition-colors break-all">info@puremarketing.ca</a>
                    <p className="text-[13.5px] text-white/55 mt-1">We reply to all emails within 24 hours</p>
                  </dd>
                </div>
                <div className="py-5">
                  <dt className="text-[12px] uppercase tracking-[0.14em] text-white/45 mb-1.5 flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> Office</dt>
                  <dd>
                    <a
                      href="https://maps.google.com/?q=870+Queenston+Rd,+Stoney+Creek,+ON+L8G+0B9"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[20px] font-display font-bold hover:text-[#E62222] transition-colors"
                    >
                      870 Queenston Rd
                    </a>
                    <p className="text-[13.5px] text-white/55 mt-1">Stoney Creek, ON L8G 0B9</p>
                  </dd>
                </div>
              </dl>
              <p className="mt-6 text-[13.5px] text-white/55 leading-relaxed">
                Month-to-month, no long-term contracts. You keep ownership of your accounts and data.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
