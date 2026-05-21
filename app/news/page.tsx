import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getPostsByCategory } from "@/lib/posts";
import CategoryTag from "@/components/shared/CategoryTag";
import AuthorCard from "@/components/shared/AuthorCard";
import { getCategoryColor } from "@/lib/categories";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Latest TechNews",
  description:
    "Get your daily dose of technology news, announcements, and coverage of AI, gadgets, and computing.",
};

export default function TechNewsPage() {
  // Extract posts categorized under Tech News
  const newsPosts = getPostsByCategory("Tech News");
  const categoryColor = getCategoryColor("Tech News");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 relative">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-[10%] left-[20%] w-72 h-72 rounded-full bg-accent-blue/5 blur-3xl -z-10 animate-float" />
      <div className="absolute bottom-[20%] right-[10%] w-80 h-80 rounded-full bg-accent-purple/5 blur-3xl -z-10 animate-float-slow" />

      {/* Page Header */}
      <div className="mb-12 border-b border-border-default/45 pb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-semibold uppercase tracking-wider mb-4 select-none">
          📡 Real-Time Columns
        </div>
        <h1 className="font-heading font-bold text-4xl md:text-5xl text-text-primary tracking-tight mb-4">
          Latest <span className="gradient-text">TechNews</span>
        </h1>
        <p className="text-text-secondary text-base md:text-lg max-w-2xl leading-relaxed">
          Stay informed on breaking industry updates, software releases, hardware launches, and market developments.
        </p>
      </div>

      {/* News Feed */}
      {newsPosts.length > 0 ? (
        <div className="flex flex-col gap-6">
          {newsPosts.map((post, idx) => (
            <div
              key={post.slug}
              className="animate-slide-up"
              style={{
                animationDelay: `${idx * 100}ms`,
                animationFillMode: "both",
              }}
            >
              <Link
                href={`/blog/${post.slug}/`}
                className="bg-bg-surface/50 border border-border-default rounded-xl p-4 md:p-6 flex flex-col md:flex-row gap-6 card-hover glow-border group"
              >
                {/* News Image */}
                <div className="relative w-full md:w-56 h-40 md:h-auto md:min-h-[140px] rounded-lg overflow-hidden bg-bg-elevated flex-shrink-0">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-103"
                    loading="lazy"
                    unoptimized
                  />
                  {/* Category overlay */}
                  <div className="absolute top-3 left-3 md:hidden">
                    <CategoryTag name={post.category} color={categoryColor} size="sm" />
                  </div>
                </div>

                {/* News Details */}
                <div className="flex flex-col justify-between flex-grow gap-3">
                  <div className="flex flex-col gap-2">
                    {/* Category Label (Desktop only) */}
                    <div className="hidden md:block">
                      <CategoryTag name={post.category} color={categoryColor} size="sm" />
                    </div>

                    {/* Title */}
                    <h2 className="font-heading font-bold text-xl text-text-primary group-hover:text-accent-purple transition-colors duration-200 mt-1 leading-snug">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-text-secondary text-sm line-clamp-2 leading-relaxed">
                      {post.description}
                    </p>
                  </div>

                  {/* Metadata Row */}
                  <div className="border-t border-border-default/30 pt-3 flex justify-between items-center mt-auto">
                    <AuthorCard author={post.author} date={post.date} readingTime={post.readingTime} />
                    <span className="text-accent-purple text-xs font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 select-none">
                      Read Column &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-bg-surface border border-border-default/50 rounded-xl glow-border">
          <span className="text-3xl mb-3 block">📡</span>
          <h3 className="font-heading font-bold text-lg text-text-primary mb-2">No news items found</h3>
          <p className="text-text-secondary text-sm max-w-sm mx-auto">
            We haven't published any news articles yet. Check back shortly for our first column!
          </p>
        </div>
      )}
    </div>
  );
}
