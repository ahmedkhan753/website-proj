import React from "react";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { CATEGORIES } from "@/lib/categories";
import ArticleCard from "@/components/blog/ArticleCard";
import GradientButton from "@/components/shared/GradientButton";
import { SITE_NAME, SITE_TAGLINE, SITE_DESCRIPTION } from "@/lib/constants";

export default function HomePage() {
  const allPosts = getAllPosts();
  const latestPosts = allPosts.slice(0, 6);

  return (
    <div className="flex flex-col gap-20 overflow-hidden relative">
      {/* SECTION 1: HERO */}
      <section className="hero-gradient relative min-h-[85vh] flex items-center pt-8 pb-16 md:py-24">
        {/* Animated background gradient orbs */}
        <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-accent-purple/15 blur-3xl animate-float-slow -z-10" />
        <div className="absolute top-1/3 right-1/10 w-96 h-96 rounded-full bg-accent-blue/10 blur-3xl animate-float -z-10" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-1/10 left-1/3 w-80 h-80 rounded-full bg-accent-cyan/10 blur-3xl animate-pulse-glow -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl flex flex-col items-start text-left">
            {/* Promo Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-purple/10 border border-accent-purple/20 text-accent-purple text-xs md:text-sm font-semibold tracking-wider uppercase mb-6 animate-slide-up select-none shadow-sm shadow-glow-purple/5">
              🚀 Your Source for Tech Intelligence
            </div>

            {/* Heading */}
            <h1 className="font-heading font-bold text-4xl md:text-6xl lg:text-7.5xl leading-tight md:leading-none text-text-primary tracking-tight mb-6 animate-slide-up-delay-1 select-none">
              Explore the Future of{" "}
              <span className="gradient-text block mt-2 md:mt-3 pb-1">
                Technology
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-text-secondary text-base md:text-xl leading-relaxed max-w-2xl mb-8 animate-slide-up-delay-2">
              {SITE_DESCRIPTION}
            </p>

            {/* Actions */}
            <div className="flex flex-wrap gap-4 items-center w-full sm:w-auto animate-slide-up-delay-3">
              <GradientButton href="/blog/" variant="primary" size="lg" className="w-full sm:w-auto">
                Read Latest Articles
              </GradientButton>
              <GradientButton href="#categories" variant="outline" size="lg" className="w-full sm:w-auto">
                Browse Categories
              </GradientButton>
            </div>

            {/* Quick stats counter */}
            <div className="grid grid-cols-3 gap-6 md:gap-12 mt-16 border-t border-border-default/45 pt-8 w-full max-w-lg select-none animate-slide-up-delay-3">
              <div>
                <div className="text-2xl md:text-3xl font-heading font-bold gradient-text">5+</div>
                <div className="text-text-muted text-xs md:text-sm mt-1 uppercase tracking-wider font-medium">Articles</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-heading font-bold gradient-text">5</div>
                <div className="text-text-muted text-xs md:text-sm mt-1 uppercase tracking-wider font-medium">Categories</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-heading font-bold gradient-text">10K+</div>
                <div className="text-text-muted text-xs md:text-sm mt-1 uppercase tracking-wider font-medium">Readers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: LATEST ARTICLES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
          <div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-text-primary tracking-tight mb-2">
              Latest <span className="gradient-text">Articles</span>
            </h2>
            <p className="text-text-secondary text-base">
              Stay ahead of the curve with our most recent updates, reviews, and insights.
            </p>
          </div>
          <GradientButton href="/blog/" variant="outline" size="sm" className="hidden md:inline-flex">
            View All Posts
          </GradientButton>
        </div>

        {latestPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {latestPosts.map((post, idx) => (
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
        ) : (
          <div className="text-center py-20 bg-bg-surface border border-border-default/50 rounded-2xl">
            <p className="text-text-secondary text-lg">No articles published yet. Check back soon!</p>
          </div>
        )}

        <div className="mt-12 text-center md:hidden">
          <GradientButton href="/blog/" variant="outline" size="md" className="w-full">
            View All Posts
          </GradientButton>
        </div>
      </section>

      {/* SECTION 3: BROWSE BY CATEGORY */}
      <section id="categories" className="bg-bg-surface/50 border-y border-border-default py-20 w-full relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-text-primary tracking-tight mb-3">
              Browse by <span className="gradient-text">Category</span>
            </h2>
            <p className="text-text-secondary text-base">
              Filter down to your exact interest area and explore curated columns of technical insights.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blog/?category=${cat.slug}`}
                className="bg-bg-surface border border-border-default rounded-xl p-6 text-center card-hover glow-border group flex flex-col justify-between items-center h-full"
              >
                <div className="text-4xl mb-4 select-none group-hover:scale-110 transition-transform duration-300">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-text-primary group-hover:text-accent-purple transition-colors mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-text-muted text-xs leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                </div>
                <div
                  className="w-8 h-8 rounded-full border border-border-default/50 flex items-center justify-center text-text-muted mt-5 group-hover:bg-accent-purple group-hover:text-white group-hover:border-transparent transition-all duration-300"
                >
                  &rarr;
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: NEWSLETTER / START READING CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-12 relative z-10">
        <div className="glass rounded-2xl p-8 md:p-16 text-center relative overflow-hidden max-w-5xl mx-auto">
          {/* Background decorative blob */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-accent-purple/10 blur-3xl -z-10" />

          <h2 className="font-heading font-bold text-3xl md:text-5xl text-text-primary tracking-tight mb-4">
            Stay Ahead of the <span className="gradient-text">Curve</span>
          </h2>
          <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Join thousands of technologists subscribing to the Explore Tool Tech blog columns. Dive in and start reading our deep reviews and guides today.
          </p>
          <GradientButton href="/blog/" variant="primary" size="lg">
            Start Reading Now
          </GradientButton>
        </div>
      </section>
    </div>
  );
}
