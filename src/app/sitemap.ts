import type { MetadataRoute } from "next";
import { resourcePosts } from "@/lib/resources";
import { blogPosts } from "@/lib/blog";

const SITE_URL = "https://tintitpro.ca";

const serviceUrls = [
  "/",
  "/commercial-films",
  "/estimator",
  "/glass-surface-coatings",
  "/image-gallery",
  "/resources",
  "/tuffskin",
  "/tuffskin-image-gallery",
  "/windowfilm",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const services: MetadataRoute.Sitemap = serviceUrls.map((path) => ({
    url: `${SITE_URL}${path}`,
    ...(path === "/tuffskin" && { lastModified: "2026-12-15" }),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));

  const resources: MetadataRoute.Sitemap = resourcePosts.map((post) => ({
    url: `${SITE_URL}/resources/${post.slug}`,
    lastModified: post.modifiedTime,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blog = blogPosts.map(post => ({
    url: SITE_URL + "/blog/" + post.slug,
    lastModified: post.updated ?? post.published,
  }));
  if (blog.length) services.push({ url: SITE_URL + "/blog" });
  return [...services, ...resources, ...blog];
}
