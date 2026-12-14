"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Site-wide listener that sends GA4 events for phone and email link clicks,
 * so every tel:/mailto: link is tracked without wiring each one by hand.
 */
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) trackEvent("phone_click", { link_text: link.textContent?.trim().slice(0, 60) });
      else if (href.startsWith("mailto:")) trackEvent("email_click", { link_text: link.textContent?.trim().slice(0, 60) });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
