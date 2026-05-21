"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Scroll detection to update styles
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when pathname changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-bg-primary/80 backdrop-blur-xl border-border-default py-4"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center select-none group">
            <span className="font-heading font-bold text-xl md:text-2xl tracking-tight gradient-text group-hover:brightness-110 transition-all">
              {SITE_NAME}
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide transition-colors duration-200 hover:text-accent-purple ${
                    isActive ? "text-accent-purple font-semibold" : "text-text-secondary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact/"
              className="gradient-bg text-white font-medium text-sm px-5 py-2.5 rounded-full hover:shadow-lg hover:shadow-glow-purple/40 hover:-translate-y-0.5 transition-all duration-300 active:scale-95"
            >
              Work With Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 rounded-lg border border-border-default/50 hover:border-accent-purple hover:bg-bg-elevated/50 transition-colors p-1"
            aria-label="Toggle navigation menu"
          >
            <div
              className={`w-5 h-0.5 bg-text-primary rounded transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-1.5" : "mb-1"
              }`}
            />
            <div
              className={`w-5 h-0.5 bg-text-primary rounded transition-all duration-300 ${
                isOpen ? "opacity-0" : "mb-1"
              }`}
            />
            <div
              className={`w-5 h-0.5 bg-text-primary rounded transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 top-[73px] bg-bg-primary/95 backdrop-blur-2xl border-t border-border-default/50 z-40 transition-all duration-300 md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-[calc(100vh-73px)] gap-8 px-6 pb-20">
          {NAV_LINKS.map((link, idx) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-2xl font-heading font-semibold transition-all duration-300 hover:text-accent-purple ${
                pathname === link.href ? "text-accent-purple scale-105" : "text-text-primary"
              }`}
              style={{
                transitionDelay: `${idx * 50}ms`,
                transform: isOpen ? "translateY(0)" : "translateY(20px)",
                opacity: isOpen ? 1 : 0,
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact/"
            className="gradient-bg text-white font-heading font-semibold text-lg px-8 py-3.5 rounded-full hover:shadow-lg hover:shadow-glow-purple/40 active:scale-95 transition-all mt-4 w-full max-w-xs text-center"
            style={{
              transitionDelay: `${NAV_LINKS.length * 50}ms`,
              transform: isOpen ? "translateY(0)" : "translateY(20px)",
              opacity: isOpen ? 1 : 0,
            }}
          >
            Work With Us
          </Link>
        </div>
      </div>
    </header>
  );
}
