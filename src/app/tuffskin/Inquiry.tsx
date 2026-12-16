"use client";

import { useEffect } from "react";
import { FiCalendar } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import styles from "./page.module.css";

const message = [
  "Hello Tint It Pro, I’d like a TuffSkin® estimate.",
  "Name:",
  "Preferred contact:",
  "Project city:",
  "Stone type (or not sure):",
  "Surfaces to protect:",
  "Approximate dimensions:",
].join("\n");

export default function Inquiry({ booking }: { booking: string }) {
  useEffect(() => {
    function track(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (!link) return;
      const action = link.hostname === "tintitpro.setmore.com" ? "consultation"
        : link.hostname === "wa.me" ? "whatsapp"
        : link.protocol === "tel:" ? "phone"
        : link.hash === "#inquiry" ? "photo_inquiry"
        : link.pathname === "/tuffskin-image-gallery" || link.hash === "#projects" ? "gallery"
        : null;
      const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
      if (action) analytics.gtag?.("event", "tuffskin_click", { action });
    }
    document.addEventListener("click", track, true);
    return () => document.removeEventListener("click", track, true);
  }, []);

  return <aside id="inquiry" className={styles.inquiry}>
    <h3>Send us your project photos</h3>
    <p>Take one wide photo of each surface and a close-up of any marks, edges or cutouts. Include the length and width of each piece and the units you used.</p>
    <p>Open the draft in WhatsApp, fill in your name, contact details, city and stone type, then attach your photos before sending. If you’re unsure what stone you have, just say so.</p>
    <div className={styles.inquiryActions}>
      <a className={styles.button} href={"https://wa.me/14034701687?text=" + encodeURIComponent(message)}>
        <FaWhatsapp size={20} aria-hidden="true" /> Continue in WhatsApp
      </a>
      <a href={booking} className={styles.button} aria-label="Book now: TuffSkin® consultation">
        <FiCalendar size={20} aria-hidden="true" /> Book now
      </a>
    </div>
  </aside>;
}
