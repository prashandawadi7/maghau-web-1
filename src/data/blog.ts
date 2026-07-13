export interface BlogPostStub {
  id: string;
  title: string;
  excerpt: string;
}

/**
 * MAGHAU doesn't have a blog yet — this is placeholder content so the
 * global search can demonstrate searching across a "Blog" content type
 * as specified. Entries intentionally don't link anywhere real yet;
 * GlobalSearch renders them as non-navigable "Coming soon" results.
 */
export const blogPostStubs: BlogPostStub[] = [
  {
    id: "b1",
    title: "How MAGHAU delivers groceries in under 20 minutes",
    excerpt: "A behind-the-scenes look at our dark-store and rider dispatch model.",
  },
  {
    id: "b2",
    title: "Supporting local stores in Bharatpur",
    excerpt: "Why MAGHAU partners with neighborhood shops instead of building warehouses.",
  },
  {
    id: "b3",
    title: "A day in the life of a MAGHAU rider",
    excerpt: "What it's actually like delivering for MAGHAU across Chitwan.",
  },
];
