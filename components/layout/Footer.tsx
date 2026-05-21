import React from "react";
import Link from "next/link";
import { SITE_NAME, SITE_DESCRIPTION, SOCIAL_LINKS } from "@/lib/constants";
import { CATEGORIES } from "@/lib/categories";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg-surface border-t border-border-default relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Column 1: Brand Info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="inline-block">
              <span className="font-heading font-bold text-2xl gradient-text">
                {SITE_NAME}
              </span>
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed max-w-sm">
              {SITE_DESCRIPTION}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-2">
              {Object.entries(SOCIAL_LINKS).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-border-default hover:border-accent-purple hover:bg-bg-elevated flex items-center justify-center text-text-secondary hover:text-accent-purple transition-all duration-200"
                  title={platform.charAt(0).toUpperCase() + platform.slice(1)}
                >
                  <span className="text-xs uppercase font-bold select-none">{platform.charAt(0)}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-text-primary text-base tracking-wide uppercase mb-4 border-b border-border-default/50 pb-2">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link href="/" className="text-text-secondary text-sm hover:text-accent-purple transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog/" className="text-text-secondary text-sm hover:text-accent-purple transition-colors">
                  Blog Posts
                </Link>
              </li>
              <li>
                <Link href="/news/" className="text-text-secondary text-sm hover:text-accent-purple transition-colors">
                  Latest TechNews
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="text-text-secondary text-sm hover:text-accent-purple transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="text-text-secondary text-sm hover:text-accent-purple transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h4 className="font-heading font-bold text-text-primary text-base tracking-wide uppercase mb-4 border-b border-border-default/50 pb-2">
              Categories
            </h4>
            <ul className="flex flex-col gap-2.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/blog/?category=${cat.slug}`}
                    className="text-text-secondary text-sm hover:text-accent-purple transition-colors flex items-center gap-2"
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & CTA */}
          <div>
            <h4 className="font-heading font-bold text-text-primary text-base tracking-wide uppercase mb-4 border-b border-border-default/50 pb-2">
              Get in touch
            </h4>
            <p className="text-text-secondary text-sm leading-relaxed mb-4">
              Have questions, collaboration ideas, or review requests? Contact us today!
            </p>
            <p className="text-accent-cyan text-sm font-semibold tracking-wider hover:underline select-all mb-4">
              hello@exploretooltech.com
            </p>
            <Link
              href="/contact/"
              className="inline-block text-xs font-semibold uppercase tracking-wider text-accent-purple hover:text-accent-cyan transition-colors"
            >
              Work With Us &rarr;
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border-default/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-text-muted text-sm">
            &copy; {currentYear} {SITE_NAME}. All rights reserved.
          </p>
          <p className="text-text-muted text-xs">
            Powered by Next.js static export. Designed for peak speed and security.
          </p>
        </div>
      </div>
    </footer>
  );
}
