import React from "react";
import { Post } from "@/types/post";
import ArticleCard from "./ArticleCard";

interface ArticleGridProps {
  posts: Post[];
}

export default function ArticleGrid({ posts }: ArticleGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {posts.map((post, idx) => (
        <div
          key={post.slug}
          className="animate-slide-up"
          style={{
            animationDelay: `${idx * 100}ms`,
            animationFillMode: "both",
          }}
        >
          <ArticleCard post={post} />
        </div>
      ))}
    </div>
  );
}
