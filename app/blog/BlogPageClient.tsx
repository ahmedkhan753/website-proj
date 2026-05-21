"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Post } from "@/types/post";
import ArticleGrid from "@/components/blog/ArticleGrid";
import CategoryFilter from "@/components/blog/CategoryFilter";
import Pagination from "@/components/blog/Pagination";
import { POSTS_PER_PAGE } from "@/lib/constants";

interface BlogPageClientProps {
  posts: Post[];
  categories: string[];
}

function BlogContent({ posts, categories }: BlogPageClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Get active filters from URL parameters or local state
  const categoryParam = searchParams.get("category") || "All";
  const pageParam = parseInt(searchParams.get("page") || "1", 10);

  const [activeCategory, setActiveCategory] = useState(categoryParam);
  const [currentPage, setCurrentPage] = useState(pageParam);

  // Sync state with URL params
  useEffect(() => {
    setActiveCategory(categoryParam);
  }, [categoryParam]);

  useEffect(() => {
    setCurrentPage(pageParam);
  }, [pageParam]);

  // Update query params when filter changes
  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(1); // Reset page to 1 on category change
    
    const params = new URLSearchParams(searchParams.toString());
    if (category === "All") {
      params.delete("category");
    } else {
      params.set("category", category.toLowerCase().replace(/\s+/g, "-"));
    }
    params.delete("page"); // Reset page parameter in URL
    router.push(`/blog/?${params.toString()}`);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    
    const params = new URLSearchParams(searchParams.toString());
    if (page === 1) {
      params.delete("page");
    } else {
      params.set("page", page.toString());
    }
    router.push(`/blog/?${params.toString()}`);

    // Scroll to top of listing
    window.scrollTo({ top: 180, behavior: "smooth" });
  };

  // Convert categories array to match slug format
  const getCategorySlug = (catName: string) => catName.toLowerCase().replace(/\s+/g, "-");

  // Filter posts
  const filteredPosts = posts.filter((post) => {
    if (activeCategory === "All") return true;
    return getCategorySlug(post.category) === activeCategory.toLowerCase() || 
           post.category.toLowerCase() === activeCategory.toLowerCase();
  });

  // Paginate posts
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 relative">
      {/* Decorative glows */}
      <div className="absolute top-10 left-1/4 w-96 h-96 rounded-full bg-accent-purple/5 blur-3xl -z-10" />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 rounded-full bg-accent-blue/5 blur-3xl -z-10" />

      {/* Header */}
      <div className="max-w-3xl mb-12">
        <h1 className="font-heading font-bold text-4xl md:text-5xl text-text-primary tracking-tight mb-4">
          The <span className="gradient-text">Blog Column</span>
        </h1>
        <p className="text-text-secondary text-base md:text-lg max-w-2xl leading-relaxed">
          Comprehensive guides, tool reviews, and columns covering development, design, and artificial intelligence tools.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-10">
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory === "All" ? "All" : categories.find(c => getCategorySlug(c) === activeCategory.toLowerCase()) || activeCategory}
          onCategoryChange={handleCategoryChange}
        />
      </div>

      {/* Grid */}
      {paginatedPosts.length > 0 ? (
        <div className="flex flex-col gap-12">
          <ArticleGrid posts={paginatedPosts} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      ) : (
        <div className="text-center py-24 bg-bg-surface border border-border-default/50 rounded-2xl glow-border">
          <span className="text-4xl mb-4 block">🔍</span>
          <h3 className="font-heading font-bold text-lg text-text-primary mb-2">No articles found</h3>
          <p className="text-text-secondary text-sm max-w-md mx-auto mb-6">
            We couldn't find any articles matching this category filter. Try browsing our other topics instead.
          </p>
          <button
            onClick={() => handleCategoryChange("All")}
            className="gradient-bg text-white font-medium text-sm px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-glow-purple/20 transition-all cursor-pointer"
          >
            Clear Filter
          </button>
        </div>
      )}
    </div>
  );
}

export default function BlogPageClient({ posts, categories }: BlogPageClientProps) {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-text-secondary">
        Loading articles...
      </div>
    }>
      <BlogContent posts={posts} categories={categories} />
    </Suspense>
  );
}
