import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { blogPosts, displayDate, type BlogPhoto } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";
import StructuredData from "@/components/StructuredData";
import s from "../blog.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

async function article({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find(item => item.slug === slug);
  if (!post) notFound();
  return { post, url: SITE_URL + "/blog/" + slug };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { post, url } = await article(props);
  const shared = { title: post.title, description: post.summary, images: [{ url: post.cover.src, alt: post.cover.alt }] };
  return {
    ...shared, alternates: { canonical: url },
    openGraph: { ...shared, type: "article", url, publishedTime: post.published, modifiedTime: post.updated },
    twitter: { ...shared, card: "summary_large_image" },
  };
}

function Photo({ photo }: { photo: BlogPhoto }) {
  return <figure>
    <div className={s.photo}><Image fill sizes="(max-width: 1200px) 90vw, 1080px" src={photo.src} alt={photo.alt} /></div>
    {photo.caption && <figcaption>{photo.caption}</figcaption>}
  </figure>;
}

export default async function Post(props: Props) {
  const { post, url } = await article(props);
  const business = { "@id": SITE_URL + "/#business", "@type": "Organization", name: "Tint It Pro", url: SITE_URL };
  return <main className={s.page}>
    <StructuredData data={{
      "@context": "https://schema.org", "@type": "BlogPosting", "@id": url + "#article",
      headline: post.title, description: post.summary, mainEntityOfPage: url,
      image: [post.cover, ...post.sections.flatMap(section => section.photo ? [section.photo] : [])].map(photo => new URL(photo.src, SITE_URL).href),
      author: business, publisher: business, datePublished: post.published,
      dateModified: post.updated ?? post.published, articleSection: post.category,
    }} />
    <article className={s.story}>
      <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link></nav>
      <p className={s.label}>{post.category}</p>
      <h1>{post.title}</h1>
      <p>By Tint It Pro · <time dateTime={post.published}>{displayDate(post.published)}</time>
        {post.updated && <> · Updated <time dateTime={post.updated}>{displayDate(post.updated)}</time></>}
      </p>
      <p className={s.intro}>{post.summary}</p>
      <Photo photo={post.cover} />
      {post.sections.map(section => <section key={section.heading}>
        <h2>{section.heading}</h2>
        {section.paragraphs.map((text, i) => <p key={i}>{text}</p>)}
        {section.photo && <Photo photo={section.photo} />}
      </section>)}
      <aside><Link href={post.service}>Explore {post.service === "/tuffskin" ? "TuffSkin® stone protection" : post.service === "/windowfilm" ? "residential window film" : "commercial window film"}</Link>
        <Link href="/estimator">Estimate your project →</Link></aside>
    </article>
  </main>;
}
