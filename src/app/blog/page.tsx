import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts, displayDate } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";
import StructuredData from "@/components/StructuredData";
import { resourcePostMap } from "@/lib/resources";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import s from "./blog.module.css";

const picks = [
  ["best-window-film-heat-glare-calgary", "/images/hero/lightWindow.webp"],
  ["tuffskin-vs-sealer-marble-countertops", "/images/tuffskin/IMG_2177.JPG"],
  ["privacy-window-film-day-night-calgary", "/images/hero/darkWindow.webp"],
  ["tuffskin-hotel-restaurant-counter-protection-calgary", "/images/tuffskin/TuffSkin3.jpeg"],
].map(([slug, image]) => ({ ...resourcePostMap[slug], image, href: "/resources/" + slug }));

const articles = blogPosts.map(post => ({
  ...post, href: "/blog/" + post.slug, image: post.cover.src,
}));
const featured = articles[0] ?? picks[0];
const guides = articles.length ? picks.slice(0, 3) : picks.slice(1);
const url = SITE_URL + "/blog";
const title = "Calgary Window Film & Stone Protection Blog";
const description = "Practical guides from Tint It Pro on window film, privacy, glare and protecting marble countertops in Calgary homes and businesses.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  robots: { index: blogPosts.length > 0, follow: true },
  openGraph: { title, description, url, type: "website", images: [featured.image] },
  twitter: { card: "summary_large_image", title, description, images: [featured.image] },
};

export default function Blog() {
  return <main className={s.page}>
    <StructuredData data={{
      "@context": "https://schema.org", "@type": "Blog", url, name: title, description,
      blogPost: blogPosts.map(post => ({ "@id": url + "/" + post.slug + "#article" })),
    }} />
    <header className={s.masthead}>
      <div>
        <p className={s.label}>Tint It Pro · Calgary</p>
        <h1>Field <em>notes</em></h1>
      </div>
      <p className={s.deck}>Practical advice on window film, glass care and stone protection for Calgary homes and businesses.</p>
    </header>
    <article>
      <Link className={s.lead} href={featured.href}>
        <Image fill preload sizes="(max-width: 1250px) 90vw, 1120px" src={featured.image} alt="" />
        <div>
          <span className={s.kicker}>{articles.length ? "Latest story" : "Featured guide"}</span>
          <h2>{featured.title}</h2>
          <span className={s.read}>Read {articles.length ? "story" : "guide"} <FiArrowRight aria-hidden="true" /></span>
        </div>
      </Link>
    </article>
    {articles.length > 1 && <section>
      <h2 className={s.sectionTitle}>More field notes</h2>
      <div className={s.grid}>{articles.slice(1).map(post =>
        <Entry key={post.slug} {...post} meta={displayDate(post.published)} />
      )}</div>
    </section>}
    <section>
      <div className={s.sectionHeading}>
        <h2 className={s.sectionTitle}>Selected guides</h2>
        <Link href="/resources">All guides <FiArrowRight aria-hidden="true" /></Link>
      </div>
      <div className={s.grid}>{guides.map(guide =>
        <Entry key={guide.slug} {...guide} meta={guide.readTime} />
      )}</div>
    </section>
  </main>;
}

function Entry({ href, title, image, category, meta }: {
  href: string; title: string; image: string; category: string; meta: string;
}) {
  return <article>
    <Link href={href} className={s.entry}>
      <div className={s.photo}><Image fill sizes="(max-width: 700px) 90vw, 360px" src={image} alt="" /></div>
      <span>{category} · {meta}</span>
      <h3>{title} <FiArrowUpRight aria-hidden="true" /></h3>
    </Link>
  </article>;
}
