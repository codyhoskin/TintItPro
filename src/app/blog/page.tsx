import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts, displayDate } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";
import StructuredData from "@/components/StructuredData";
import s from "./blog.module.css";

const url = SITE_URL + "/blog";
const title = "Calgary Window Film & Stone Protection Blog";
const description = "Calgary project stories and installation notes from Tint It Pro on residential and commercial window film and TuffSkin® countertop protection.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  robots: { index: blogPosts.length > 0, follow: true },
  openGraph: { title, description, url, type: "website", images: [blogPosts[0]?.cover.src ?? "/images/window-tinting.webp"] },
  twitter: { card: "summary_large_image", title, description, images: [blogPosts[0]?.cover.src ?? "/images/window-tinting.webp"] },
};

export default function Blog() {
  return <main className={s.page}>
    <StructuredData data={{
      "@context": "https://schema.org", "@type": "Blog", url, name: title, description,
      blogPost: blogPosts.map(post => ({ "@id": url + "/" + post.slug + "#article" })),
    }} />
    <p className={s.label}>Tint It Pro / Calgary</p>
    <h1>Field notes</h1>
    <p className={s.intro}>Window film and stone protection, from the first measurements to the finished installation.</p>
    {blogPosts.length === 0 && <div className={s.feature}>
      <div className={s.photo}><Image fill sizes="(max-width: 700px) 100vw, 55vw" src="/images/window-tinting.webp" alt="" /></div>
      <div>
        <p className={s.label}>From the blog</p>
        <h2>Our first project story is coming soon.</h2>
        <p>Planning a project now? Compare privacy films, learn what affects installation costs or see how to protect marble from etching.</p>
        <Link href="/resources">Browse the service guides →</Link>
      </div>
    </div>}
    {blogPosts.map(post => <article key={post.slug} className={s.feature}>
      <div className={s.photo}><Image fill sizes="(max-width: 700px) 100vw, 55vw" src={post.cover.src} alt={post.cover.alt} /></div>
      <div>
        <p className={s.label}>{post.category} / <time dateTime={post.published}>{displayDate(post.published)}</time></p>
        <h2><Link href={"/blog/" + post.slug}>{post.title}</Link></h2>
        <p>{post.summary}</p>
      </div>
    </article>)}
  </main>;
}
