import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import { getAllSlugs, getPostBySlug, getRelatedPosts } from "@/lib/posts";
import MDXComponents from "@/components/mdx/MDXComponents";
import CategoryTag from "@/components/shared/CategoryTag";
import AuthorCard from "@/components/shared/AuthorCard";
import ArticleCard from "@/components/blog/ArticleCard";
import { getCategoryColor } from "@/lib/categories";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

type Props = {
  params: Promise<{ slug: string }>;
};

// Generates static HTML paths for all slugs at build time
export function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

// Custom Metadata for per-post SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  const ogImage = post.coverImage.startsWith("http")
    ? post.coverImage
    : `${SITE_URL}${post.coverImage}`;

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `${SITE_URL}/blog/${slug}/`,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Compile MDX with custom styled elements
  const { content } = await compileMDX({
    source: post.content,
    options: {
      parseFrontmatter: false,
    },
    components: MDXComponents,
  });

  const categoryColor = getCategoryColor(post.category);
  const relatedPosts = getRelatedPosts(post.slug, post.category, 3);

  // JSON-LD structured data for articles
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description,
    "image": `${SITE_URL}${post.coverImage}`,
    "datePublished": post.date,
    "author": {
      "@type": "Person",
      "name": post.author,
    },
    "publisher": {
      "@type": "Organization",
      "name": SITE_NAME,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/favicon.ico`,
      },
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${slug}/`,
    },
  };

  return (
    <article className="relative pb-24">
      {/* JSON-LD injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Decorative background lights */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 rounded-full bg-accent-purple/5 blur-3xl -z-10" />

      {/* Hero Banner Area */}
      <div className="relative w-full h-[40vh] md:h-[55vh] bg-bg-surface overflow-hidden border-b border-border-default/40">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority
          className="object-cover"
          unoptimized
        />
        {/* Dark overlay with dynamic accents */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/40 to-transparent" />
      </div>

      {/* Content Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 -mt-24 md:-mt-32">
        <div className="glass rounded-2xl p-6 md:p-10 mb-12 shadow-xl shadow-glow-purple/5">
          {/* Category Tag */}
          <div className="mb-4">
            <CategoryTag name={post.category} color={categoryColor} size="md" />
          </div>

          {/* Heading */}
          <h1 className="font-heading font-bold text-3xl md:text-5xl text-text-primary tracking-tight mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="border-y border-border-default/30 py-4 flex flex-wrap items-center justify-between gap-4">
            <AuthorCard author={post.author} date={post.date} readingTime={post.readingTime} />
            
            {/* Share buttons placeholder */}
            <div className="flex items-center gap-2">
              <span className="text-text-muted text-xs uppercase tracking-wider font-semibold">Share:</span>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`${SITE_URL}/blog/${slug}/`)}&text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full border border-border-default/60 hover:border-accent-purple hover:bg-bg-elevated flex items-center justify-center text-text-secondary hover:text-accent-purple text-xs transition-colors"
                title="Share on X"
              >
                X
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${SITE_URL}/blog/${slug}/`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full border border-border-default/60 hover:border-accent-purple hover:bg-bg-elevated flex items-center justify-center text-text-secondary hover:text-accent-purple text-xs transition-colors"
                title="Share on Facebook"
              >
                F
              </a>
            </div>
          </div>

          {/* Compiled MDX Content */}
          <div className="prose-dark my-10 leading-relaxed font-body">
            {content}
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="border-t border-border-default/40 pt-6 mt-10">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-text-muted text-xs uppercase tracking-wider font-bold mr-2">Tags:</span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-bg-elevated border border-border-default/50 text-text-secondary text-xs rounded-full px-3.5 py-1 font-medium hover:border-accent-purple hover:text-accent-purple transition-all duration-200"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Back Link */}
        <div className="mb-16">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-accent-purple transition-colors duration-200"
          >
            &larr; Back to all columns
          </Link>
        </div>

        {/* SECTION: RELATED POSTS */}
        {relatedPosts.length > 0 && (
          <div className="border-t border-border-default/45 pt-12">
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-text-primary tracking-tight mb-8">
              Related <span className="gradient-text">Articles</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rPost) => (
                <ArticleCard key={rPost.slug} post={rPost} />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
