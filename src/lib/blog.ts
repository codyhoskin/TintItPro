export type BlogPhoto = { src: string; alt: string; caption?: string };
export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  published: string;
  updated?: string;
  draft?: boolean;
  cover: BlogPhoto;
  sections: { heading: string; paragraphs: string[]; photo?: BlogPhoto }[];
  service: "/windowfilm" | "/commercial-films" | "/tuffskin";
};

// Use ISO dates and images from public/images. Set draft: true until approved.
const posts: BlogPost[] = [];

export const blogPosts = posts.filter(post => !post.draft)
  .sort((a, b) => b.published.localeCompare(a.published));

export function displayDate(date: string) {
  return new Date(date).toLocaleDateString("en-CA", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}
