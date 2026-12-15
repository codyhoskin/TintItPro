import type { Metadata } from "next";
import Link from "next/link";
import EstimatorPro from "@/components/EstimatorPro";
import StructuredData from "@/components/StructuredData";
import { SITE_URL } from "@/lib/seo";
import styles from "./page.module.css";

const url = new URL("/estimator", SITE_URL).href;
const title = "Calgary Window Tinting & TuffSkin Cost Calculator";
const description = "Estimate window film costs for Calgary homes and businesses or TuffSkin® protection for stone countertops. Enter dimensions in inches for a preliminary price in CAD.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Tint It Pro", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function EstimatorPage() {
  return (
    <main id="main" className={styles.page}>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Estimator Pro",
        url,
        description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        provider: { "@id": new URL("/#business", SITE_URL).href },
      }} />
      <div className={styles.copy}>
        <Link href={SITE_URL} className={styles.home}>
          <span aria-hidden="true">←</span> Back to Tint It Pro
        </Link>
        <h1>Calgary window tinting &amp; TuffSkin® cost calculator</h1>
        <p>Enter your window or countertop measurements in inches for a preliminary estimate in Canadian dollars.</p>
      </div>
      <EstimatorPro />
      <section className={styles.copy}>
        <h2>What should I measure?</h2>
        <p>For windows, measure the visible glass inside the frame. Group identical panes together and add a card for each different size or film. For stone countertops, measure each rectangular section separately and count shared corners only once.</p>
        <h2>How is the price calculated?</h2>
        <p>Estimator Pro multiplies each surface’s area by the film rate and quantity, then adds any selected equipment. A $349 minimum applies to the entire project. For examples, see our guides to <Link href="/resources/residential-window-tinting-cost-calgary">home window tinting costs</Link> and <Link href="/resources/tuffskin-countertop-protection-cost-calgary">TuffSkin countertop pricing</Link>.</p>
        <h2>Is this a final quote?</h2>
        <p>No. An on-site consultation lets us confirm measurements, surface suitability and access. It costs $75 plus GST, fully credited toward your project if you proceed.</p>
      </section>
    </main>
  );
}
