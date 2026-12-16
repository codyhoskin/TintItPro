import type { Metadata } from "next";
import Link from "next/link";
import EstimatorPro from "@/components/EstimatorPro";
import StructuredData from "@/components/StructuredData";
import { SITE_URL } from "@/lib/seo";
import styles from "./page.module.css";

const url = new URL("/estimator", SITE_URL).href;
const title = "Window Film & TuffSkin Cost Estimator Calgary";
const description = "Estimate the cost of architectural window film or TuffSkin natural stone protection in Calgary. Enter your measurements for a preliminary project budget.";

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
      </div>
      <EstimatorPro standalone />
      <section className={styles.copy}>
        <h2>What affects window film and TuffSkin pricing in Calgary?</h2>
        <p>Every project is different. Window film pricing depends on the glass type, film selection, measurements and access requirements. TuffSkin protection depends on the stone surface, dimensions, material requirements and installation complexity. Estimator Pro provides a preliminary budget; we confirm your options and final pricing through a project review or consultation.</p>
        <h2>Frequently asked questions</h2>
        <details><summary>How much does window film cost in Calgary?</summary><p>Pricing depends on your window sizes, film type and installation access. Use Estimator Pro to calculate a preliminary budget for your project.</p></details>
        <details><summary>How much does TuffSkin countertop protection cost?</summary><p>Costs depend on the stone surfaces, dimensions, material usage and installation details. Enter your measurements for an approximate project total.</p></details>
        <details><summary>Is my online estimate a final quote?</summary><p>No. We confirm the measurements, product suitability and site conditions before providing final pricing.</p></details>
        <details><summary>Can I get a rough estimate before a consultation?</summary><p>Yes. Send photos, approximate measurements and a description of your project so we can review the scope.</p></details>
        <p>Explore <Link href="/windowfilm">residential window film</Link>, <Link href="/commercial-films">commercial film</Link> or <Link href="/tuffskin">TuffSkin® stone protection</Link>.</p>
      </section>
    </main>
  );
}
