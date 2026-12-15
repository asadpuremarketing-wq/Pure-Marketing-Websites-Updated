"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const PREVIEW_TIMES = ["8:00 AM", "10:00 AM", "2:00 PM", "6:00 PM"];

export function getNextFiveWeekdays() {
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
 * The next five weekdays, worked out in the visitor's browser after the page loads.
 * Computing them during server rendering would use the server's clock and time zone (UTC),
 * which can disagree with the visitor's date and cause a React hydration error.
 * Returns an empty list until then; callers render placeholders of the same size.
 */
export function useNextWeekdays() {
  const [dates, setDates] = useState<Date[]>([]);
  useEffect(() => setDates(getNextFiveWeekdays()), []);
  return dates;
}

/** Same-size stand-ins for the date buttons, shown until the dates are known. */
export function DatePlaceholders() {
  return (
    <>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="h-[66px] rounded-md border border-white/10" aria-hidden />
      ))}
    </>
  );
}

/**
 * Compact booking preview: a dark card with the next five weekdays and a few
 * sample times. Clicking anything opens the real booking modal.
 * `onRed` swaps the red highlights for white so the card sits on a red band.
 */
export default function BookingPreviewCard({
  onPickDate,
  onOpen,
  onRed = false,
}: {
  onPickDate: (d: Date) => void;
  onOpen: () => void;
  onRed?: boolean;
}) {
  const dates = useNextWeekdays();
  const hi = onRed
    ? { day: "bg-white border-white text-[#E62222]", btn: "bg-white text-[#E62222] hover:bg-white/90" }
    : { day: "bg-[#E62222] border-[#E62222] text-white", btn: "bg-[#E62222] text-white hover:bg-[#C41C1C]" };

  return (
    <div className="bg-[#0b0b0b] border border-white/10 rounded-xl text-white">
      <div className="px-6 md:px-7 py-5 border-b border-white/10 flex items-baseline justify-between gap-4">
        <p className="text-[17px] font-display font-bold">Book a free strategy call</p>
        <p className="text-white/45 text-[12px] whitespace-nowrap">30 min · Google Meet</p>
      </div>

      <div className="px-6 md:px-7 pt-6 pb-7">
        <p className="text-white/50 text-[12px] mb-3">Pick a date</p>
        <div className="grid grid-cols-5 gap-2 mb-6">
          {dates.length === 0 && <DatePlaceholders />}
          {dates.map((d, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onPickDate(d)}
              className={`flex flex-col items-center py-3 rounded-md border transition-colors ${
                i === 0 ? hi.day : "border-white/10 text-white/70 hover:border-white/40"
              }`}
            >
              <span className="text-[10px] font-semibold uppercase tracking-wider opacity-70">{DAYS_SHORT[d.getDay()]}</span>
              <span className="font-display text-[22px] font-bold leading-none mt-1">{d.getDate()}</span>
              <span className="text-[10px] mt-1 opacity-60">{MONTHS_SHORT[d.getMonth()]}</span>
            </button>
          ))}
        </div>

        <p className="text-white/50 text-[12px] mb-3">Sample times · Eastern Time</p>
        <div className="grid grid-cols-2 gap-2 mb-6">
          {PREVIEW_TIMES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={onOpen}
              className="py-2.5 rounded-md border border-white/10 text-[13px] text-white/70 hover:border-white/40 hover:text-white transition-colors"
            >
              {t}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpen}
          className={`w-full rounded-md py-3.5 font-semibold text-[15px] transition-colors flex items-center justify-center gap-2 ${hi.btn}`}
        >
          Pick your time <ArrowRight className="w-4 h-4" />
        </button>
        <p className="text-white/40 text-[12px] text-center mt-3">Free · 30 minutes · No obligation</p>
      </div>
    </div>
  );
}
