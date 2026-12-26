import { BlogCard } from "@/components/BlogCard";
import { CTA } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { posts } from "@/data/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kashmir Travel Blog: Guides & Tips | All In One Holidays",
  description: "Read practical Kashmir travel guides: when to go, where to stay longer, how the gondola works and what a tour package should include.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero title="Kashmir travel blog" text="Straight answers to the questions people ask before they book." crumbs={[{ name: "Blog", href: "/blog" }]} />
      <section className="section" aria-label="Articles">
        <div className="wrap">
          <h2 className="sr-only">Latest articles</h2>
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">{posts.map((p) => <BlogCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
      <CTA />
    </>
  );
}
