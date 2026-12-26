import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/BlogCard";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { formatDate, getPost, posts } from "@/data/blog";
import { images } from "@/data/images";
import { siteConfig } from "@/lib/config";
import { articleSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.seoTitle, description: p.description, path: `/blog/${p.slug}`, image: images[p.image], type: "article", publishedTime: p.published, modifiedTime: p.updated });
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const image = images[p.image];
  return (
    <>
      <PageHero title={p.title} crumbs={[{ name: "Blog", href: "/blog" }, { name: p.title, href: `/blog/${p.slug}` }]} image={image} />
      <JsonLd data={articleSchema({ title: p.title, slug: p.slug, description: p.description, image: image.src, published: p.published, updated: p.updated })} />
      <article className="wrap py-9 sm:py-11">
        <div className="mx-auto max-w-[44rem]">
          <p className="text-ink-soft">By {siteConfig.name}, <time dateTime={p.published}>{formatDate(p.published)}</time>, {p.readMinutes} min read</p>
          <p className="mt-4 text-xl leading-relaxed text-navy">{p.intro}</p>
          {p.sections.map((s) => (
            <section key={s.heading} className="mt-8">
              <h2 className="text-2xl sm:text-[1.75rem]">{s.heading}</h2>
              {s.paragraphs.map((t) => <p key={t} className="mt-3 text-[1.0625rem] leading-[1.75]">{t}</p>)}
              {s.list && <ul className="mt-3 grid list-disc gap-1.5 pl-5 text-[1.0625rem] leading-relaxed marker:text-green">{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            </section>
          ))}
          <nav aria-label="Related links" className="mt-9 rounded-lg bg-leaf-tint p-5">
            <p className="font-semibold text-navy">Plan the next step</p>
            <ul className="mt-1.5">{p.links.map((l) => <li key={l.href}><Link href={l.href} className="link inline-block py-1">{l.label}</Link></li>)}</ul>
          </nav>
        </div>
      </article>
      <section className="section border-t border-line" aria-labelledby="more">
        <div className="wrap">
          <h2 id="more" className="h2">More articles</h2>
          <div className="mt-5 grid gap-6 md:grid-cols-3">{posts.filter((x) => x.slug !== p.slug).slice(0, 3).map((x) => <BlogCard key={x.slug} post={x} />)}</div>
        </div>
      </section>
      <CTA />
    </>
  );
}
