import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { posts } from "@/lib/blog-data";
import { getBlogImage } from "@/lib/blog-images";
import Image from "next/image";

const featuredPosts = posts.slice(0, 4);

export default function HomeLatestArticles() {
  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="home-blog-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="home-blog-title" className="font-display text-4xl font-black leading-none text-[#0b1f33] sm:text-5xl">
              Latest Articles From Blog
            </h2>
          </div>
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-[#0b1f33] hover:text-[#2f6fed]">
            See all articles
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {featuredPosts.map((post) => {
            const image = getBlogImage(post.slug);

            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col bg-white transition-opacity duration-300 hover:opacity-95"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#edf2f7]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col py-5">
                  <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    <span className="text-[#2f6fed]">{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-[1.05rem] font-bold leading-snug text-[#0b1f33] transition-colors group-hover:text-[#2f6fed]">
                    {post.title}
                  </h3>
                  <p className="mt-3 line-clamp-4 text-sm leading-6 text-[#4a5a6a]">{post.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#2f6fed]">
                    Read article
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
