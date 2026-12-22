import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SECTION, SectionHead, WRAP } from "@/components/redesign/Section";
import { BlogPost } from "@/data/blog";

interface BlogInsightsProps {
  posts: BlogPost[];
}

export default function BlogInsights({ posts }: BlogInsightsProps) {
  const latestPosts = posts || [];

  return (
    <section className={`${SECTION} border-y border-(--rd-line) bg-(--rd-surface)`}>
      <div className={WRAP}>
        <SectionHead
          label="Latest from Blog"
          title="Insights, strategies & industry trends"
          intro="Stay ahead with expert perspectives on digital marketing, web development, and business growth."
        />
        <div className="grid gap-5 xl:grid-cols-2 xl:gap-6">
          {latestPosts.map((post, i) => {
            const lead = i === 0;
            const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            });

            return (
              <Link key={post.id} href={`/blog/${post.slug}`} className={`group ${lead ? "xl:row-span-2" : ""}`}>
                <article className={`h-full overflow-hidden rounded-lg bg-(--rd-bg) md:flex ${lead ? "xl:flex-col" : ""}`}>
                  <div className={`relative aspect-video shrink-0 overflow-hidden md:w-2/5 md:self-center ${lead ? "xl:w-full xl:self-auto" : "xl:ml-5 xl:rounded-md"}`}>
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes={lead ? "(max-width: 768px) 100vw, (max-width: 1280px) 40vw, 50vw" : "(max-width: 768px) 100vw, 40vw"}
                      className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex min-w-0 grow flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-(--rd-muted)">
                      <span className="font-semibold text-(--rd-brand-text)">{post.category}</span>
                      <span>{formattedDate}</span>
                      <span>{post.readTime} min read</span>
                    </div>
                    <h3 className={`mt-3 text-[1.375rem] underline-offset-4 line-clamp-3 group-hover:underline ${lead ? "xl:text-[2.25rem]" : ""}`}>{post.title}</h3>
                    <p className="mt-2 mb-5 grow text-[0.9375rem] text-(--rd-muted)"><span className="line-clamp-2">{post.excerpt}</span></p>
                    <div className="flex items-center justify-between gap-3 border-t border-(--rd-line) pt-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                          <Image src={post.author.image} alt={post.author.name} fill sizes="40px" className="object-cover" />
                        </div>
                        <div className="min-w-0 leading-snug">
                          <p className="text-sm font-semibold">{post.author.name}</p>
                          <p className="text-sm text-(--rd-muted)">{post.author.title}</p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-1 text-sm font-semibold text-(--rd-brand-text)">
                        Read
                        <ArrowRight size={16} aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
        <Link href="/blog" className="rd-btn rd-btn-plain mt-8 w-full sm:w-auto md:mt-10">
          View all articles
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
