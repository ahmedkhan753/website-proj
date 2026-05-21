import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Post } from "@/types/post";
import GlowCard from "@/components/shared/GlowCard";
import CategoryTag from "@/components/shared/CategoryTag";
import AuthorCard from "@/components/shared/AuthorCard";
import { getCategoryColor } from "@/lib/categories";

interface ArticleCardProps {
  post: Post;
}

export default function ArticleCard({ post }: ArticleCardProps) {
  const categoryColor = getCategoryColor(post.category);

  return (
    <GlowCard className="h-full flex flex-col">
      <Link href={`/blog/${post.slug}/`} className="flex flex-col h-full group">
        {/* Cover Image Area */}
        <div className="relative w-full h-48 overflow-hidden bg-bg-elevated">
          <Image
            src={post.coverImage}
            alt={post.title}
            width={600}
            height={340}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            unoptimized // Since static export doesn't support built-in next/image optimization
          />
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-surface/80 via-transparent to-transparent opacity-60" />
        </div>

        {/* Card Content Area */}
        <div className="p-5 flex flex-col flex-grow justify-between gap-4">
          <div className="flex flex-col gap-2">
            {/* Category Tag */}
            <div>
              <CategoryTag name={post.category} color={categoryColor} size="sm" />
            </div>

            {/* Title */}
            <h3 className="font-heading font-bold text-lg md:text-xl text-text-primary line-clamp-2 group-hover:text-accent-purple transition-colors duration-200 mt-1 leading-snug">
              {post.title}
            </h3>

            {/* Description */}
            <p className="text-text-secondary text-sm line-clamp-2 leading-relaxed font-normal">
              {post.description}
            </p>
          </div>

          {/* Author/Date Row */}
          <div className="border-t border-border-default/40 pt-4 mt-auto">
            <AuthorCard author={post.author} date={post.date} readingTime={post.readingTime} />
          </div>
        </div>
      </Link>
    </GlowCard>
  );
}
