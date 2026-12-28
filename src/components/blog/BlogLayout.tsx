// Common layout for every blog post: route ticket header and a contents list
// beside one continuous article.
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { Container } from "@/src/components/common/Container";
import { ScrollButton } from "@/src/components/blog/ScrollButton";
import { siteConfig } from "@/src/config/site";

export interface LayoutBlog {
  title: string;
  content: string;
  excerpt?: string;
  coverImage?: string;
  /** Shows a smaller cover beside the introduction instead of across the full width. */
  coverBeside?: boolean;
  author?: string;
  tags?: string[];
  faqs?: { question: string; answer: string }[];
  route: { from: string; to: string; facts?: [string, string][] };
}

// On phones each table row is shown as a card (see globals.css), so every cell
// needs its column heading as a label.
export function labelTables(html: string) {
  return html.replace(/<table\b[\s\S]*?<\/table>/g, (table) => {
    const head = table.match(/<tr\b[\s\S]*?<\/tr>/)?.[0];
    if (!head || !head.includes("<th")) return table;
    const labels = [...head.matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/g)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").replace(/"/g, "&quot;").trim(),
    );
    let row = 0;
    return table
      .replace("<table", "<table data-stack")
      .replace(/<tr\b[\s\S]*?<\/tr>/g, (tr) => {
        if (row++ === 0) return tr.replace("<tr", "<tr data-head");
        let cell = 0;
        return tr.replace(/<t([hd])\b/g, (_, tag: string) => `<t${tag} data-label="${labels[cell++] ?? ""}"`);
      });
  });
}

export function BlogLayout({ blog, date }: { blog: LayoutBlog; date?: string }) {
  // One continuous article; each heading only gets an id for the contents list.
  const sections: { id: string; title: string }[] = [];
  const html = blog.content.replace(/<h[12]\b[^>]*>([\s\S]*?)<\/h[12]>/g, (_, inner: string) => {
    const id = `part-${sections.length + 1}`;
    sections.push({ id, title: inner.replace(/<[^>]+>/g, "").trim() });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  const { route } = blog;
  const faqs = blog.faqs ?? [];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div className="min-h-screen bg-white">
      {faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
        />
      )}

      {/* The taxi on the ticket drives from the start city to the destination, then starts again. */}
      <style>{`
        .route-taxi { left: 0; animation: route-drive 6s linear infinite; }
        @keyframes route-drive { to { left: calc(100% - 3.5rem); } }
        @media (prefers-reduced-motion: reduce) { .route-taxi { animation: none; left: calc(50% - 1.75rem); } }
      `}</style>

      <header className="bg-dark text-white">
        <Container className="py-8 md:py-12">
          <div className="rounded-2xl bg-white px-4 pt-3 [&>div]:mb-0 [&>div]:pb-2">
            <Breadcrumb items={[{ label: "Blogs", href: "/blogs" }, { label: blog.title }]} />
          </div>
          <h1 className="mt-5 max-w-4xl text-2xl font-semibold leading-tight md:text-4xl">{blog.title}</h1>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topics">
            {blog.tags?.map((tag) => (
              <li key={tag} className="rounded-full border border-white/30 px-3 py-1 text-sm font-semibold capitalize text-white/90">
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-3xl border-2 border-dashed border-white/30 bg-white/5 p-5 md:p-7">
            <div className="flex items-center gap-3">
              <p className="text-lg font-semibold md:text-2xl">{route.from}</p>
              <div className="flex flex-1 items-center gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-primary" />
                <span className="relative flex-1 border-t-2 border-dashed border-white/40">
                  <svg viewBox="0 0 64 32" className="route-taxi absolute bottom-0 h-7 w-14">
                    <rect x="27" y="1" width="12" height="5" rx="1" fill="#fff" />
                    <path d="M2 24v-7l9-2 8-9h24l10 9 9 3v6z" fill="#facc15" />
                    <path d="M17 15l5-6h9v6zM34 9h8l7 6H34z" fill="#1e293b" />
                    <circle cx="16" cy="25" r="6" fill="#111827" stroke="#fff" strokeWidth="2" />
                    <circle cx="48" cy="25" r="6" fill="#111827" stroke="#fff" strokeWidth="2" />
                  </svg>
                </span>
                <span className="h-3 w-3 rounded-full bg-primary" />
              </div>
              <p className="text-lg font-semibold md:text-2xl">{route.to}</p>
            </div>
            {route.facts && (
            <dl className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
              {route.facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-white/60">{label}</dt>
                  <dd className="mt-1 text-base font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            )}
          </div>
        </Container>
      </header>

      <Container className="py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <aside>
            <div className="rounded-2xl border border-border bg-white p-4 lg:sticky lg:top-24">
              <nav aria-label="Contents" className="max-h-56 overflow-y-auto lg:max-h-[60vh]">
                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-dark">In this guide</p>
                <ol className="space-y-1">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <ScrollButton target={s.id} className="flex w-full gap-2 rounded-lg px-2 py-1.5 text-sm text-gray-text hover:bg-primary/10 hover:text-primary">
                        <span className="font-bold text-primary">{i + 1}.</span>
                        <span dangerouslySetInnerHTML={{ __html: s.title }} />
                      </ScrollButton>
                    </li>
                  ))}
                </ol>
              </nav>
              <a href={`tel:${siteConfig.phone.booking1}`} className="mt-4 block rounded-xl bg-primary px-4 py-3 text-center text-sm font-bold text-white hover:opacity-90">
                Call {siteConfig.phone.booking1}
              </a>
            </div>
          </aside>

          <article className="min-w-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {blog.coverImage && <img src={blog.coverImage} alt={blog.title} className={`h-auto w-full rounded-2xl ${blog.coverBeside ? "mb-5 sm:float-right sm:ml-6 sm:w-1/2 lg:w-[26rem]" : "mb-6"}`} />}
            <p className="mb-4 text-sm text-gray-text">
              By {blog.author || "GoIndiaCab Team"}
              {date && ` · ${date}`}
            </p>
            {blog.excerpt && (
              <p className="mb-6 rounded-r-xl border-l-4 border-primary bg-primary/5 px-4 py-3 italic text-gray-text">{blog.excerpt}</p>
            )}
            <div className={`blog-content [&_h2]:scroll-mt-24 ${blog.coverBeside ? "[&_h2:first-of-type]:clear-both sm:[&_table]:!table" : ""}`} dangerouslySetInnerHTML={{ __html: labelTables(html) }} />
          </article>
        </div>
      </Container>
    </div>
  );
}
