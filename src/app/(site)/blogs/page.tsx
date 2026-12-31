import { ScrollButton } from "@/src/components/blog/ScrollButton";
import { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/common/Container";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { localBlogs } from "@/src/data/localBlogs";
import { blogExtras } from "@/src/data/blogExtras";

export const metadata: Metadata = {
  title: "Blogs & Travel Guides | GoIndiaCab",
  description: "Read the latest travel guides, tips, and news from Go India Cab to make your next trip across India memorable.",
  alternates: { canonical: `${siteConfig.url}/blogs` },
};

// No cache — presigned R2 URLs must be fresh on every request
// Serve a cached copy and refresh it in the background every 5 minutes.
export const revalidate = 300;

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  author: string;
  tags: string[];
  publishedAt: string | null;
  createdAt: string;
}

async function fetchBlogs(): Promise<BlogPost[]> {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    const res = await fetch(`${apiUrl}/api/blogs?limit=24`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

function fmtDate(iso: string | null | undefined) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  });
}

export default async function BlogsPage() {
  const when = (b: BlogPost) => new Date(b.publishedAt || b.createdAt).getTime();
  const blogs: BlogPost[] = [...localBlogs, ...(await fetchBlogs()).map((b) => ({ ...b, title: blogExtras[b.slug]?.title ?? b.title, excerpt: blogExtras[b.slug]?.excerpt ?? b.excerpt }))].sort((a, b) => when(b) - when(a));

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary/10 via-gray-light to-white py-10 md:py-16 border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: "Blogs" }]} />
          <div className="mt-6 max-w-3xl">
            <div>
              <p className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">
                Road trip notes from Go India Cab
              </p>
              <h1 className="mt-4 text-3xl md:text-4xl font-semibold leading-tight text-dark">
                Travel <span className="text-primary">Blogs & Guides</span>
              </h1>
              <p className="mt-4 max-w-xl text-lg text-gray-text">
                Routes, fares, stopovers and temple or monument tips to read before you book your cab from Delhi.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ScrollButton target="latest-posts" className="rounded-xl bg-primary px-5 py-3 font-semibold text-white hover:opacity-90">
                  Read latest guides
                </ScrollButton>
                <Link href="/" className="rounded-xl border border-primary px-5 py-3 font-semibold text-primary hover:bg-primary/5">
                  Book a cab
                </Link>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2 text-sm font-medium text-dark">
                {["Agra & Taj Mahal", "Pilgrimage trips", "Hill stations", "Outstation fares"].map((topic) => (
                  <li key={topic} className="rounded-full border border-border bg-white px-3 py-1">{topic}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <span id="latest-posts" className="block scroll-mt-24" />
        {blogs.length === 0 ? (
          <div className="text-center py-20 text-gray-text">
            <p className="text-lg">No blog posts published yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <Link
                key={blog._id}
                href={`/blog/${blog.slug}`}
                className="group bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                {/* Cover Image */}
                <div className="relative aspect-[2/1] w-full overflow-hidden bg-gray-100">
                  {blog.coverImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100">
                      <span className="text-gray-400 text-sm">No image</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1 gap-2">
                  {/* Tags */}
                  {blog.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {blog.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full capitalize">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <h2 className="font-semibold text-dark text-base leading-snug group-hover:text-primary transition-colors line-clamp-2">
                    {blog.title}
                  </h2>

                  {blog.excerpt && (
                    <p className="text-sm text-gray-text line-clamp-2 flex-1">{blog.excerpt}</p>
                  )}

                  <div className="flex items-center justify-between text-xs text-gray-400 mt-auto pt-3 border-t border-border">
                    <span>{blog.author || "GoIndiaCab Team"}</span>
                    <span>{fmtDate(blog.publishedAt || blog.createdAt)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
