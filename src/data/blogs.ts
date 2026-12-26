// Most posts are served from the API (admin panel). Posts written in code are in ./localBlogs,
// and ./blogExtras adds content to admin posts; the sitemap reads this list.
import { localBlogs } from "./localBlogs";
import { blogExtras } from "./blogExtras";

export const blogs = [...localBlogs.map((b) => b.slug), ...Object.keys(blogExtras)].map((slug) => ({ slug }));
