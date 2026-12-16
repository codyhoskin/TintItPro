import Image from "next/image";
import Link from "next/link";
import { FiCalendar, FiDroplet, FiLayers, FiGrid, FiCloudRain } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import StructuredData from "@/components/StructuredData";
import { createPageMetadata, createServiceStructuredData } from "@/lib/seo";
import { coatingsBooking } from "@/lib/coatings";
import styles from "../tuffskin/page.module.css";
import local from "./page.module.css";
import Tracking from "./Tracking";

const path = "/glass-surface-coatings";
const photo = "/images/service01.webp";
const description = "Professional protective coatings for shower glass, railings, glass walls, tile, porcelain, quartz and polished granite in Calgary. Request a consultation.";
export const metadata = {
  ...createPageMetadata({
    title: "Glass Protection & Surface Coatings Calgary",
    description, path,
    image: { path: photo, width: 900, height: 1350, alt: "Water droplets on a frameless glass shower enclosure" },
  }),
  keywords: null,
};

const questions = [
  ["What is a protective glass coating?","It is a very thin, transparent treatment designed to bond to suitable glass, help repel water and reduce the adhesion of contaminants so cleaning becomes easier."],
  ["Can a glass coating help with Calgary’s hard water?","Yes. It helps reduce the adhesion of mineral deposits and makes routine cleaning easier. It does not remove minerals from the water supply or prevent every water spot."],
  ["Will I still need to clean my shower glass?","Yes. The coating makes maintenance easier, not unnecessary. Rinse and wipe the glass regularly and follow the care instructions provided after installation."],
  ["Is this a conventional ceramic coating?","Our advanced, patented coating technology is professionally applied and designed for long-term use rather than routine reapplication. Follow the applicable manufacturer care requirements."],
  ["How long does the coating last?","It is designed for long-term performance. Coverage depends on the approved surface and application; we confirm the applicable warranty before installation. On compatible glass, the coating bonds on application without a separate curing interval; follow installer care guidance."],
  ["Can existing shower glass or railings be treated?","Yes, suitable new and existing glass can be treated following assessment. Existing mineral buildup or damage may need preparation before coating; some permanent damage cannot be reversed."],
  ["Does a protective coating change the appearance of glass?","The coating is transparent and is intended to preserve the clear appearance of compatible glass. We assess existing finishes and treatments before application."],
  ["Can the coating be used on tile, porcelain, quartz and polished granite?","These surfaces may be suitable, depending on their material, finish, condition and previous treatments. We review compatibility before recommending the coating."],
  ["Does the coating make countertops stain-proof?","No. It helps improve stain resistance and ease of cleaning on compatible surfaces. Wipe spills promptly and follow the manufacturer care instructions."],
  ["Can it go over a prior coating or sealer?","A previous coating or sealer may prevent proper bonding. We assess the surface first; some previously treated surfaces are not suitable."],
  ["What is covered by the warranty?","Eligible applications include a manufacturer-backed warranty. Coverage differs by surface and use; we provide the applicable official terms and care instructions."],
  ["How much does glass or countertop coating cost in Calgary?","Pricing depends on the scope, dimensions, compatibility, condition and access. Send us photos and measurements for a preliminary estimate or request a consultation."],
];

const applications = [
  { icon: FiDroplet, title: "Shower glass & enclosures", text: "A coating helps reduce hard water spots, soap residue and mineral buildup on compatible new or existing shower doors and enclosures." },
  { icon: FiLayers, title: "Interior & exterior glass railings", text: "Water-repellent treatment makes it easier to wipe down glass along staircases, decks and balconies, including surfaces exposed to rain." },
  { icon: FiGrid, title: "Glass walls & partitions", text: "A transparent coating helps everyday marks release more easily from office partitions and interior glass walls without adding tint or privacy." },
  { icon: FiCloudRain, title: "Glass canopies & architectural glazing", text: "On suitable overhead glass, a coating helps reduce rainwater deposits and environmental buildup. We assess access, equipment needs and glass condition before quoting." },
];

function inquiry(commercial = false) {
  return "https://wa.me/14034701687?text=" + encodeURIComponent([
    "Hi Tint It Pro, I’d like to discuss " + (commercial ? "a commercial glass coating project." : "glass and surface coatings."),
    "Location:", "Material and surface:", "Approximate dimensions:", "Existing stains or coatings:", "Access requirements:",
  ].join("\n"));
}

function Actions() {
  return <div className={styles.actions}>
    <a className={styles.button} href={coatingsBooking}><FiCalendar aria-hidden="true" size={20}/>Request a consultation</a>
    <a href={inquiry()}><FaWhatsapp aria-hidden="true" size={20}/>Send us your project details</a>
  </div>;
}

export default function CoatingsPage() {
  return <main className={styles.pageWrapper + " " + local.page}>
    <Tracking />
    <StructuredData data={createServiceStructuredData({
      name: "Glass & Surface Protection Coatings in Calgary",
      serviceType: "Professional glass and surface coating application",
      description, path, image: photo,
    })}/>
    <section className={styles.heroSection}>
      <Image className={styles.cover} src={photo} alt="Frameless shower glass with water droplets and brass fixtures" fill sizes="100vw" preload />
      <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / Glass &amp; Surface Coatings</nav>
      <div className={styles.heroCopy}>
        <small>Advanced surface coatings · Calgary</small>
        <h1>Glass &amp; Surface Protection<br/> Coatings <em>in Calgary</em></h1>
        <p>Spend less time scrubbing shower glass and railings. Our professionally applied, transparent coatings help keep water spots, stains and buildup easier to remove.</p>
        <Actions />
      </div>
    </section>
    <section className={styles.overview}>
      <div>
        <small>Professional on-site application</small>
        <h2>How our advanced protective coating works</h2>
        <p>Patented bonding technology creates an exceptionally thin, transparent layer on compatible surfaces. It repels water and helps keep contaminants from sticking, so they’re easier to remove during regular cleaning.</p>
      </div>
      <div>
        <small>Residential &amp; commercial</small>
        <h2>Why glass protection matters in Calgary</h2>
        <p>When Calgary’s hard water dries on glass, it leaves minerals behind. Soap residue can make those spots even harder to clean. A coating helps reduce buildup, but you’ll still need to rinse and wipe the glass regularly.</p>
      </div>
    </section>
    <section className={styles.content}>
      <h2>Protective coatings for residential and commercial glass</h2>
      <div className={local.applications}>{applications.map(({icon: Icon, title, text}) =>
        <div key={title}><Icon size={30} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></div>
      )}</div>
      <a href={inquiry(true)}>Discuss a commercial project ↗</a>
    </section>
    <section className={styles.content}>
      <h2>Protective coatings for tile, porcelain &amp; countertops</h2>
      <div className={styles.split}>
        <div><h3>Tile &amp; porcelain</h3><p>On suitable bathroom wall tile, shower surrounds and kitchen backsplashes, a water- and oil-repellent coating helps loosen everyday spills, soap residue and deposits during cleaning.</p></div>
        <div><h3>Quartz &amp; polished granite countertops</h3><p>Coatings can improve stain resistance on compatible counters. We check the material, finish and condition first. A previous sealer or coating can prevent proper bonding.</p></div>
      </div>
      <p>Protecting marble or onyx from etching? Explore <Link href="/tuffskin">TuffSkin® countertop protection film</Link>.</p>
    </section>
    <section className={styles.content}>
      <h2>Our protective coating installation process</h2>
      <ol>
        <li><strong>Share your project details.</strong>Send photos, material, dimensions, location and any existing stains or coatings.</li>
        <li><strong>Surface assessment.</strong>We review compatibility, access and preparation needs. Some surfaces require an in-person visit.</li>
        <li><strong>Professional application.</strong>We prepare the surface and apply the coating following the manufacturer’s process.</li>
        <li><strong>Ongoing care.</strong>We show you how to maintain the surface and provide care instructions and applicable warranty documents.</li>
      </ol>
      <aside className={styles.inquiry}>
        <h3>Manufacturer-backed protection</h3>
        <p>Warranty coverage varies by surface and application. We confirm eligibility and terms before installation and provide the official documents when the work is complete.</p>
      </aside>
    </section>
    <section className={styles.faqSection}>
      <h2>Frequently asked questions about glass &amp; surface coatings</h2>
      {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    </section>
    <section className={styles.relatedServices}>
      <div><h2>Glass protection for commercial projects</h2>
        <p>We work with builders, designers, glass contractors and property teams. Send the glazing specifications and access details for your new build or renovation so we can assess the project.</p>
        <a href={inquiry(true)}>Discuss a commercial project ↗</a>
      </div>
      <div><h3>Looking for heat or privacy control?</h3><p>Protective coatings make cleaning easier. For glare, heat or privacy, see our <Link href="/windowfilm">residential window film</Link> and <Link href="/commercial-films">commercial window film</Link>.</p>
        <Link href="/#reviews">Read customer reviews</Link>
      </div>
    </section>
    <section className={styles.end}>
      <h2>Request a personalized project estimate</h2>
      <p>Pricing depends on the material, size, surface condition, preparation and access. Attach photos and measurements in WhatsApp for a preliminary estimate, or <a href="tel:+14034701687">call 403-470-1687</a> to discuss your project.</p>
      <Actions />
    </section>
  </main>;
}
