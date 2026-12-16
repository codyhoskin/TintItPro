"use client";
import { useEffect } from "react";

export default function Tracking() {
  useEffect(() => {
    function track(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest("a");
      if (!link) return;
      const action = link.hostname === "tintitpro.setmore.com" ? "consultation"
        : link.hostname === "wa.me" ? "whatsapp"
        : link.protocol === "tel:" ? "phone" : null;
      const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
      if (action) analytics.gtag?.("event", "coatings_click", { action });
    }
    document.addEventListener("click", track, true);
    return () => document.removeEventListener("click", track, true);
  }, []);
  return null;
}
