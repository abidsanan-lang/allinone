import Image from "next/image";
import Link from "next/link";
import { formatDate, type BlogPost } from "@/data/blog";
import { images } from "@/data/images";

export function BlogCard({ post }: { post: BlogPost }) {
  const img = images[post.image];
  return (
    <article className="card group relative">
      <div className="card-photo aspect-[3/2]">
        <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 400px, 90vw" className="object-cover" />
      </div>
      <div className="p-5">
        <p className="text-sm text-ink-soft"><time dateTime={post.published}>{formatDate(post.published)}</time>, {post.readMinutes} min read</p>
        <h3 className="mt-1.5 text-lg leading-snug"><Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-green">{post.title}</Link></h3>
      </div>
    </article>
  );
}
