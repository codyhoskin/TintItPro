"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
import MovieViewingComponent from "@/components/MovieComponent2";
import { motion, useReducedMotion } from "framer-motion";

import Inquiry from "./Inquiry";

const booking = "https://tintitpro.setmore.com/book?products=36313560-64bb-4834-b488-5387d1cbc551&staff=8e93b868-8097-400a-815e-d55d1a47ab9c&staffSelected=false&step=additional-products&type=service";
const questions = [
  ["Can you prevent marble from etching and staining?", "TuffSkin® provides a protective barrier that helps prevent acid etching and staining on suitable, covered natural stone surfaces. Its performance is subject to proper installation, care and the manufacturer’s warranty terms."],
  ["What is the difference between TuffSkin® and a liquid stone sealer?", "A penetrating sealer reduces absorption but does not stop acid etching. TuffSkin® is a replaceable protective laminate applied to the stone surface."],
  ["Does TuffSkin® change the appearance of marble?", "It is transparent, but the Satin and Gloss finishes can change the sheen or appearance of the stone. We recommend looking at samples on your own surface before choosing."],
  ["Is TuffSkin® scratch-proof?", "No. It is designed to help protect the underlying stone, but the film itself can show scratches and wear. Use cutting boards, trivets and appropriate cleaning products."],
  ["Can I put hot cookware directly on TuffSkin®?", "We recommend using trivets or heat-resistant pads under hot cookware. Follow the current manufacturer care instructions rather than treating the film or stone as heatproof."],
  ["How long does TuffSkin® last, and can it be replaced?", "Its appearance and usable life depend on the type and intensity of use. It is designed to be professionally removed and replaced when wear becomes cosmetically noticeable. Replacement timing is not guaranteed."],
  ["What surfaces are best suited to TuffSkin®?", "Our specialty is marble, onyx and other suitable natural stone. We assess the surface, finish and condition before recommending a film. Quartz may be considered case by case, but it is not our primary focus."],
  ["Can TuffSkin® be installed on existing or damaged marble?", "Yes, if the stone is suitable and properly prepared. Existing etches, stains or damage may require restoration first; the film is not a restoration product and does not conceal all imperfections."],
  ["Does the film cover edges and waterfalls?", "Suitable flat waterfall faces and slab backsplashes can be protected separately. Standard TuffSkin® is not wrapped around rounded edges or corners."],
  ["What is covered by the TuffSkin® warranty?", "The manufacturer offers 10-year coverage for qualifying interior applications, including etching and staining of the protected surface and specified product defects. Scratching and peeling are excluded. Refer to the current written warranty for complete terms."],
  ["How much does TuffSkin® cost in Calgary?", "Pricing depends on the stone, measurements, amount of film required and complexity of installation. Send us photos and dimensions to discuss your project, or book a consultation for a custom estimate."],
  ["Where can I get TuffSkin® installed in Calgary?", "Tint It Pro supplies and installs TuffSkin® in Calgary and the surrounding communities for qualifying residential and commercial natural stone projects. Request a consultation to discuss your surface."],
];

const projects = [
  ["TuffSkin11.jpg", "Kitchen island", "Light stone island with veining continuing down the end panel", "The veining continues from the worktop down the waterfall face. Each flat plane needs its own measurement and separate piece of film."],
  ["TuffSkin40.JPG", "Bathroom vanity", "Pale stone vanity with two inset basins", "The narrow strips of stone around the two basins are part of the layout. Include both sink openings in your photos and measure the full counter."],
  ["IMG_1588.JPG", "Bar counter", "Veined bar counter with a dark sink and tiled backsplash", "The sink and tap interrupt the work surface. A photo from above helps us plan the cuts around these fixtures."],
];

const TuffSkinPage: React.FC = () => {

  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.16 },
      };
  const revealTransition = { duration: 0.6, ease: "easeOut" as const };

  return (
    <main className={styles.pageWrapper}>
      <section className={styles.heroSection}>
        {/* Pre-sized files let the browser fetch the hero without waiting for image conversion. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.cover}
          src="/images/tuffskin/island-1080.webp"
          srcSet="/images/tuffskin/island-750.webp 750w, /images/tuffskin/island-1080.webp 1080w, /images/tuffskin/island-1920.webp 1920w, /images/tuffskin/island-3024.webp 3024w"
          sizes="100vw"
          fetchPriority="high"
          alt="Veined stone kitchen island and matching backsplash"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        />
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> &nbsp; / &nbsp; TuffSkin®</nav>
        <div className={styles.heroCopy}>
          <Image src="/images/TuffSkin-logo-whtpurp.png" alt="TuffSkin® Surface Protection" width={300} height={90} className={styles.themedLogo}/>
          <h1><span>TuffSkin®</span> Marble &amp; Natural Stone<br/> Countertop Protection <em>in Calgary</em></h1>
          <p>Tint It Pro professionally installs TuffSkin® to help protect marble, onyx and other natural stone from etching and staining.</p>
          <div className={styles.actions}>
            <a className={styles.button} href={booking}>Request a consultation <span aria-hidden="true">↗</span></a>
            <Link href="#projects">View our projects ↓</Link>
          </div>
        </div>
      </section>
      <section className={styles.overview}>
        <div className={styles.introPanel}>
          <small>Surface protection</small>
          <h2>What is TuffSkin® countertop protection?</h2>
        <p>TuffSkin® is a transparent, professionally installed protective laminate designed for suitable natural stone surfaces. Unlike a penetrating liquid sealer, it creates a physical barrier between the stone and everyday spills, helping prevent acid etching and staining. It is designed to be removed and replaced when its appearance changes through normal use.</p>

        </div>
        <figure>
          <MovieViewingComponent />
          <figcaption>See how TuffSkin® is applied to natural stone.</figcaption>
        </figure>
      </section>
      <motion.section className={styles.content} {...reveal}>
        
        <h2>Why marble countertops need protection</h2>
        <p>Acidic foods and drinks can react with marble, leaving dull marks known as etching. Wine, oil and coffee can also stain the stone. A penetrating sealer can reduce absorption, but it won’t stop acid etching. TuffSkin® puts a protective layer between spills and the surface while keeping the stone’s natural character visible.</p>
        <ul className={styles.benefits}>
      <li>Helps prevent etching and staining</li><li>Keeps natural veining visible</li>
      <li>Can reduce the need for restoration</li><li>Professionally removable and replaceable</li>
    </ul>
    <div className={styles.split}>
      <div>
        <Image className={styles.sample} src="/images/tuffskin/TuffSkin3.jpeg" width={640} height={360} sizes="(max-width: 760px) 90vw, (max-width: 1244px) 43vw, 530px" fetchPriority="low" alt="Long stone dining table with dark veining" />
        <h2>Which surfaces can TuffSkin® protect?</h2>
        <p>Our primary focus is protecting delicate natural stone, including marble, onyx and travertine. We assess the stone type, finish, condition and intended use before recommending protection. TuffSkin® can be considered for suitable flat stone surfaces throughout residential and commercial spaces.</p>
        <h3>Residential</h3><p>Kitchen islands, countertops, bathroom vanities, dining tables and bar tops.</p>
        <h3>Commercial</h3><p>Restaurant tables, hotel vanities, reception desks, feature counters and bar tops.</p>
        <p>Flat waterfall faces and slab backsplashes can be assessed separately. We don’t wrap curved edges or install this film on floors. Existing damage may need restoration first.</p>
      </div>
      <div>
        <Image className={styles.sample} src="/images/tuffskin/IMG_0413.JPG" width={640} height={360} sizes="(max-width: 760px) 90vw, (max-width: 1244px) 43vw, 530px" fetchPriority="low" alt="Close-up of natural veining across a countertop" />
        <h2>Satin or Gloss – which finish is right for your stone?</h2>
        <h3>Satin</h3><p>A softer, lower-sheen appearance, especially suited to honed marble and often preferred for everyday use.</p>
        <h3>Gloss</h3><p>A polished, reflective appearance that may complement polished stone. Surface scratches can be more noticeable on high-gloss finishes.</p>
        <p>During your consultation, we compare finishes on your actual stone whenever possible so you can choose the appearance that works best for your space.</p>
        <p>Both finishes may change the sheen of untreated stone and show abrasion over time. Each piece is applied individually, so edges and seams may be visible.</p>
      </div>
    </div>

      </motion.section>
      <section id="projects" className={styles.projects}>
        <h2>Recent TuffSkin® installations in Calgary</h2>
        <div className={styles.visualStack}>
          {projects.map(([file,title,alt,caption], i) => (
            <motion.div key={file} {...reveal} transition={{ ...revealTransition, delay: i * 0.08 }}>
              <Image className={styles.detailImage} src={"/images/tuffskin/" + file} alt={alt} width={800} height={600} sizes="(max-width: 760px) 94vw, 32vw" />
              <h3>{title}</h3><p>{caption}</p>
            </motion.div>
          ))}
        </div>
      </section>
      <div className={styles.actions}><Link className={styles.button} href="/tuffskin-image-gallery">Explore the full gallery ↗</Link></div>
      <motion.section className={styles.content} {...reveal}>
        
<h2>How our TuffSkin® installation process works</h2>
        <ol>
          <li><strong>Tell us about your project.</strong> Share the stone type, photos, approximate dimensions and location.</li>
          <li><strong>Schedule an in-person consultation.</strong> We inspect the surface, discuss protection needs, review finish samples and take measurements.</li>
          <li><strong>Receive a custom estimate.</strong> Pricing is based on coverage, material requirements, surface condition and installation complexity.</li>
          <li><strong>Professional installation and care guidance.</strong> We prepare suitable stone surfaces, install the film and explain how to care for it.</li>
        </ol>
        <p>In Calgary, consultations cost $75 + GST, fully credited toward your project if you proceed. Additional travel charges may apply outside Calgary.</p>
        <Link href="/resources/tuffskin-countertop-protection-cost-calgary">What affects TuffSkin® pricing in Calgary?</Link>
        <p><Link href="/estimator">Estimate your stone protection project</Link></p>
        <Inquiry booking={booking} />
      </motion.section>

      {/* FAQ Section */}
      <motion.section className={styles.faqSection} {...reveal}>
        <h2>Frequently asked questions about marble protection</h2>
        {questions.map(([question,answer]) => <details key={question}>
        <summary>{question}</summary><p>{answer}</p>
        {question.includes("warranty") && <a href="https://www.tuffskin.com/wp-content/uploads/2026/01/TuffSkin-Care-and-Warranty-2026-1.pdf">TuffSkin® care and warranty (PDF)</a>}
      </details>)}

      </motion.section>
      <motion.section className={styles.relatedServices} {...reveal}>
        <div><h2>Calgary’s local TuffSkin® installation specialists</h2>
        <p>Tint It Pro is a Calgary-based architectural window film and surface protection company specializing in protecting natural stone in homes and commercial spaces. We work with homeowners, builders, interior designers and stone fabricators to help clients select protection suited to their surfaces.</p>
        <p>Planning a project outside Calgary? <a href="tel:+14034701687">Call 403-470-1687</a> to confirm service in your area and any travel charges.</p>
        <Link href="/#reviews">Read customer reviews</Link>
      </div>
      <div><h3>Designers, builders &amp; fabricators</h3>
        <p><a href="#inquiry">Contact us</a> to discuss TuffSkin® specifications, finish samples and upcoming natural stone projects.</p>
        <p>For glass protection, explore <Link href="/windowfilm">residential window tinting</Link> or <Link href="/commercial-films">commercial window film</Link>.</p>
      </div>

      </motion.section>
      <section className={styles.end}>
      <h2>Protect your natural stone with confidence</h2>
      <p>Considering marble protection for your home or commercial project? We can help you determine if TuffSkin® is the right solution for your stone.</p>
      <div className={styles.actions}><a className={styles.button} href={booking}>Request a TuffSkin® Consultation</a><a href="#inquiry">Send project photos</a></div>
    </section>
  </main>
  );
}

export default TuffSkinPage;
