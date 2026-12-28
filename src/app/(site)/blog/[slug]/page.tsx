import { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/src/config/site";
import { localBlogs } from "@/src/data/localBlogs";
import { blogExtras } from "@/src/data/blogExtras";
import { BlogLayout } from "@/src/components/blog/BlogLayout";
import { VisitorLinks } from "@/src/components/blog/VisitorLinks";
import { TempoNetwork } from "@/src/components/delhi/TempoNetwork";

export const revalidate = 3600;
export const dynamicParams = true;

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  tags: string[];
  publishedAt: string | null;
  createdAt: string;
}

/** Cities shown on the taxi ticket for admin panel posts about one destination. */
const ROUTES: Record<string, { from: string; to: string; facts?: [string, string][] }> = {
  "places-to-visit-in-chandigarh": {
    from: "Delhi",
    to: "Chandigarh",
    facts: [["Distance", "About 250 km"], ["Drive time", "4 to 5 hours"], ["Sedan one way", "From ₹3,000"], ["Sedan round trip", "₹5,500"]],
  },
  "delhi-to-khatu-shyam-road-trip-by-cab": {
    from: "Delhi",
    to: "Khatu Shyam",
    facts: [["Distance", "260 to 300 km"], ["Drive time", "5 to 7 hours"], ["Sedan rate", "₹11 per km"], ["Trip type", "One way or round trip"]],
  },
};

/** A phrase in an admin panel post that should link to its main service page (first mention only). */
const LEAD_LINKS: Record<string, { phrase: string; href: string }> = {
  "delhi-to-khatu-shyam-road-trip-by-cab": { phrase: "Delhi to Khatu Shyam Ji cab journey", href: "/delhi-to-khatu-shyam-cab-service" },
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function fetchBlog(slug: string): Promise<BlogPost | null> {
  const local = localBlogs.find((b) => b.slug === slug);
  if (local) return local;
  try {
    const res = await fetch(`${API_URL}/api/blogs/${slug}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  const local = localBlogs.map((b) => ({ slug: b.slug }));
  try {
    const res = await fetch(`${API_URL}/api/blogs?limit=100`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return local;
    const json = await res.json();
    return [...local, ...(json.data || []).map((b: BlogPost) => ({ slug: b.slug }))];
  } catch {
    return local;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await fetchBlog(slug);
  if (!blog) return { title: "Blog Not Found" };
  const extra = blogExtras[slug];
  const title = extra?.title ?? blog.title;
  const description = extra?.excerpt ?? (blog.excerpt || blog.title);
  return {
    // Titles that carry a price are kept short, without the site name after them.
    title: extra?.metaTitle ?? `${localBlogs.find((b) => b.slug === slug)?.metaTitle ?? blog.title} | GoIndiaCab Blog`,
    description,
    alternates: { canonical: `${siteConfig.url}/blog/${blog.slug}` },
    openGraph: {
      title,
      description,
      images: blog.coverImage ? [{ url: blog.coverImage }] : [],
    },
  };
}

function fmtDate(iso: string | null | undefined) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  });
}

// Decode double-encoded HTML entities (in case old content was saved encoded)
function decodeHtml(html: string) {
  return html
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

// Some admin panel posts were saved with their HTML pasted as a code block,
// which shows the whole article in a typewriter font. Take the wrapper off.
function unwrapCodeBlock(html: string) {
  return html
    .replace(/<pre[^>]*>\s*<code[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/g, (block, inner: string) => (/<(h[1-6]|p)\b/.test(inner) ? inner : block))
    .replace(/<\/?article[^>]*>/g, "");
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await fetchBlog(slug);
  if (!blog) notFound();

  const guide = localBlogs.find((b) => b.slug === slug);
  if (guide) {
    return (
      <>
        <BlogLayout blog={{ ...guide, excerpt: undefined }} />
        {guide.visitor && <VisitorLinks />}
        {guide.tempo && <TempoNetwork current={`/blog/${slug}`} wide />}
      </>
    );
  }

  // The admin panel text comes first, then the fare and vehicle sections kept in code.
  const extra = blogExtras[slug];
  let body = unwrapCodeBlock(decodeHtml(blog.content || ""));
  const lead = LEAD_LINKS[slug];
  if (lead) body = body.replace(lead.phrase, `<a href="${lead.href}">${lead.phrase}</a>`);
  const content = body + (extra?.html ?? "");

  return (
    <BlogLayout
      blog={{ ...blog, title: extra?.title ?? blog.title, excerpt: extra?.excerpt ?? blog.excerpt, faqs: extra?.faqs, content, route: ROUTES[slug] ?? { from: "Pickup", to: "Drop" } }}
      date={fmtDate(blog.publishedAt || blog.createdAt)}
    />
  );
}
