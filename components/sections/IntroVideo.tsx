"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Calendar, Clock, ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";

const BookCallModal = dynamic(() => import("@/components/ui/BookCallModal"), { ssr: false });

const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// 4 representative preview times shown in the card
const PREVIEW_TIMES = ["8:00 AM", "10:00 AM", "2:00 PM", "6:00 PM"];

// What the free consultation covers. Shown until an overview video is configured.
const CALL_AGENDA = [
  { title: "Review your current marketing", desc: "Website, Google Business Profile, ads and social presence." },
  { title: "Check how leads are handled", desc: "What happens when a customer calls, messages or fills a form." },
  { title: "Find the biggest gaps", desc: "Where you're likely losing customers to local competitors." },
  { title: "Follow up with a proposal", desc: "A customized plan and scope, with no obligation to proceed." },
];

function getNextFiveWeekdays() {
  const result: Date[] = [];
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (result.length < 5) {
    if (d.getDay() !== 0 && d.getDay() !== 6) result.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return result;
}

/**
 * VIDEO_CONFIG: set this once a real overview video is ready.
 * Leaving `embedUrl` / `youtubeId` null renders the "coming soon" placeholder below.
 * To wire up a real video later, set either:
 *   - youtubeId: "xxxxxxxxxxx"  (renders a youtube-nocookie embed), or
 *   - embedUrl: "https://..."   (renders any direct embeddable video URL)
 */
const VIDEO_CONFIG: { youtubeId: string | null; embedUrl: string | null; thumbnailUrl: string | null } = {
  youtubeId: null,
  embedUrl: null,
  thumbnailUrl: null,
};

export default function IntroVideo() {
  const [playing, setPlaying] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPreviewDate, setSelectedPreviewDate] = useState<Date | undefined>(undefined);
  const dates = getNextFiveWeekdays();

  const hasVideo = Boolean(VIDEO_CONFIG.youtubeId || VIDEO_CONFIG.embedUrl);
  const embedSrc = VIDEO_CONFIG.youtubeId
    ? `https://www.youtube-nocookie.com/embed/${VIDEO_CONFIG.youtubeId}?autoplay=1&rel=0&playsinline=1`
    : VIDEO_CONFIG.embedUrl ?? "";

  function openWithDate(d: Date) {
    setSelectedPreviewDate(d);
    setBookingOpen(true);
  }

  function openDefault() {
    setSelectedPreviewDate(undefined);
    setBookingOpen(true);
  }

  return (
    <>
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 items-center">

            {/* LEFT: Overview video, or what the free call covers until one exists */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col"
            >
              {hasVideo ? (
                <>
                  <div className="relative aspect-video rounded-2xl border border-black/10 shadow-2xl overflow-hidden bg-[#111]">
                    {playing ? (
                      <iframe
                        src={embedSrc}
                        title="See How We Help Local Businesses Get More Work"
                        allow="autoplay; fullscreen; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full"
                      />
                    ) : (
                      <button
                        onClick={() => setPlaying(true)}
                        className="absolute inset-0 w-full h-full group focus:outline-none"
                        aria-label="Play video"
                      >
                        {VIDEO_CONFIG.thumbnailUrl && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={VIDEO_CONFIG.thumbnailUrl}
                            alt="See How We Help Local Businesses Get More Work"
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                        )}
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-200" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            transition={{ type: "spring", stiffness: 400, damping: 12 }}
                            className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl"
                          >
                            <Play className="w-8 h-8 text-accent-primary ml-1" fill="currentColor" />
                          </motion.div>
                        </div>
                      </button>
                    )}
                  </div>
                  <div className="mt-4 flex items-center gap-3 bg-[#f7f7f7] border border-[#ebebeb] rounded-xl px-5 py-3">
                    <div className="w-8 h-8 rounded-full bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center flex-shrink-0">
                      <Play className="w-3.5 h-3.5 text-accent-primary ml-0.5" fill="currentColor" />
                    </div>
                    <div>
                      <p className="text-sm font-black text-[#0d0d0d]">See How We Help Local Businesses Get More Work</p>
                      <p className="text-xs text-[#777]">
                        Discover how our local lead generation system helps businesses get found, attract qualified customers, and turn inquiries into job opportunities.
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <div>
                  <p className="eyebrow mb-4">Free Consultation</p>
                  <h2 className="text-[38px] md:text-[50px] font-bold text-[#0d0d0d] leading-[1.02] mb-5">
                    30 minutes to see where your next customers will come from.
                  </h2>
                  <p className="text-[#555] text-[16px] leading-relaxed mb-8 max-w-[520px]">
                    A straightforward conversation about your business, not a sales pitch. Here&apos;s what we cover:
                  </p>
                  <ol className="border-t border-[#0d0d0d]">
                    {CALL_AGENDA.map(({ title, desc }, i) => (
                      <li key={title} className="grid grid-cols-[40px_1fr] gap-3 py-4 border-b border-[#e4e4e4]">
                        <span className="text-[14px] font-semibold text-[#E62222] tabular-nums pt-0.5">0{i + 1}</span>
                        <div>
                          <p className="text-[16px] font-semibold text-[#0d0d0d] leading-snug">{title}</p>
                          <p className="text-[14px] text-[#5c5c5c] leading-relaxed mt-0.5">{desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </motion.div>

            {/* RIGHT: Booking card */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-[#0b0b0b] rounded-xl overflow-hidden"
            >
              {/* Card header */}
              <div className="px-7 py-5 border-b border-white/[0.07] flex items-center gap-3">
                <div className="w-9 h-9 rounded-md bg-[#E62222] flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-white text-[15px] font-bold leading-tight">Book a Free Consultation</p>
                  <p className="text-white/50 text-[11px]">30 min · Google Meet · Mon–Fri, 8am–8pm ET</p>
                </div>
              </div>

              <div className="px-7 pt-6 pb-7">
                {/* Date strip: clickable */}
                <p className="text-white/45 text-[10px] uppercase tracking-widest font-semibold mb-3 flex items-center gap-1.5">
                  <Calendar className="w-3 h-3" /> Pick a date
                </p>
                <div className="grid grid-cols-5 gap-2 mb-6">
                  {dates.map((d, i) => (
                    <button
                      key={i}
                      onClick={() => openWithDate(d)}
                      className={`flex flex-col items-center py-3 rounded-md border transition-all duration-200 cursor-pointer ${
                        i === 0
                          ? "bg-[#E62222] border-[#E62222] hover:bg-[#C41C1C]"
                          : "border-white/[0.07] bg-white/[0.02] hover:border-[#E62222]/60 hover:bg-white/[0.05]"
                      }`}
                    >
                      <span className={`text-[9px] font-bold uppercase tracking-wider ${i === 0 ? "text-white/80" : "text-white/40"}`}>
                        {DAYS_SHORT[d.getDay()]}
                      </span>
                      <span className={`text-[20px] font-black mt-0.5 leading-none ${i === 0 ? "text-white" : "text-white/75"}`}>
                        {d.getDate()}
                      </span>
                      <span className={`text-[9px] mt-0.5 ${i === 0 ? "text-white/70" : "text-white/40"}`}>
                        {MONTHS_SHORT[d.getMonth()]}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Time previews: clicking opens the full modal */}
                <p className="text-white/45 text-[10px] uppercase tracking-widest font-semibold mb-3 flex items-center gap-1.5">
                  <Clock className="w-3 h-3" /> Sample times · Eastern Time
                </p>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {PREVIEW_TIMES.map((t, i) => (
                    <button
                      key={i}
                      onClick={openDefault}
                      className={`py-2.5 rounded-md border text-[13px] font-medium text-center transition-all duration-150 cursor-pointer ${
                        i === 0
                          ? "border-[#E62222]/40 text-[#E62222] hover:bg-[#E62222]/10"
                          : "border-white/[0.08] text-white/55 hover:border-[#E62222]/40 hover:text-white/80"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <button
                  onClick={openDefault}
                  className="w-full bg-[#E62222] hover:bg-[#C41C1C] text-white rounded-md py-4 font-semibold text-[15px] transition-colors flex items-center justify-center gap-2"
                >
                  Pick Your Time
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-white/40 text-[11px] text-center mt-3">
                  Free · 30 minutes · No obligation
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      <BookCallModal
        isOpen={bookingOpen}
        onClose={() => { setBookingOpen(false); setSelectedPreviewDate(undefined); }}
        defaultDate={selectedPreviewDate}
      />
    </>
  );
}
