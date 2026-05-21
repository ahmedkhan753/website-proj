"use client";

import React, { useState } from "react";
import { FORMSPREE_ENDPOINT, SITE_NAME, SOCIAL_LINKS } from "@/lib/constants";
import GradientButton from "@/components/shared/GradientButton";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
      {/* Background decorations */}
      <div className="absolute top-[20%] right-[15%] w-80 h-80 rounded-full bg-accent-purple/5 blur-3xl -z-10 animate-float" />
      <div className="absolute bottom-[10%] left-[10%] w-96 h-96 rounded-full bg-accent-cyan/5 blur-3xl -z-10 animate-float-slow" />

      {/* Header */}
      <div className="max-w-3xl mb-12">
        <h1 className="font-heading font-bold text-4xl md:text-5xl text-text-primary tracking-tight mb-4">
          Work <span className="gradient-text">With Us</span>
        </h1>
        <p className="text-text-secondary text-base md:text-lg max-w-2xl leading-relaxed">
          Have an AI tool you want reviewed, sponsored content questions, or general feedback? We'd love to hear from you. Send us a message and we'll reply shortly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        {/* Left Column: Form Card */}
        <div className="lg:col-span-7 glass rounded-2xl p-6 md:p-8 shadow-xl shadow-glow-purple/5">
          <h2 className="font-heading font-bold text-2xl text-text-primary mb-6">
            Send a <span className="gradient-text">Message</span>
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Name Input */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-semibold text-text-primary tracking-wide">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full bg-bg-elevated/70 border border-border-default/60 rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple/50 transition-all text-sm"
              />
            </div>

            {/* Email Input */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-semibold text-text-primary tracking-wide">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="w-full bg-bg-elevated/70 border border-border-default/60 rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple/50 transition-all text-sm"
              />
            </div>

            {/* Subject Input */}
            <div className="flex flex-col gap-2">
              <label htmlFor="subject" className="text-sm font-semibold text-text-primary tracking-wide">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Partnership Opportunities / Tool Review"
                className="w-full bg-bg-elevated/70 border border-border-default/60 rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple/50 transition-all text-sm"
              />
            </div>

            {/* Message Area */}
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-semibold text-text-primary tracking-wide">
                Message Content
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell us about your project or tool details..."
                className="w-full bg-bg-elevated/70 border border-border-default/60 rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple/50 transition-all text-sm resize-none"
              />
            </div>

            {/* Status alerts */}
            {status === "success" && (
              <div className="bg-accent-green/10 border border-accent-green/30 text-accent-green rounded-xl p-4 text-sm font-semibold">
                ✓ Message sent successfully! We will get back to you shortly.
              </div>
            )}
            {status === "error" && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl p-4 text-sm font-semibold">
                ⚠ Failed to send message. Please verify your fields or contact hello@exploretooltech.com.
              </div>
            )}

            {/* Action */}
            <div className="mt-2">
              <GradientButton
                onClick={() => {}}
                variant="primary"
                size="lg"
                className="w-full"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending Message..." : "Send Message"}
              </GradientButton>
            </div>
          </form>
        </div>

        {/* Right Column: Contact Details Cards */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Card 1: Direct contact */}
          <div className="bg-bg-surface/65 border border-border-default rounded-2xl p-6 glow-border">
            <span className="text-3xl mb-4 block">✉</span>
            <h3 className="font-heading font-bold text-lg text-text-primary mb-2">Direct Contact</h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-4">
              Prefer direct email instead of our contact form? Reach out directly, and we will route it to the appropriate column lead.
            </p>
            <a
              href="mailto:hello@exploretooltech.com"
              className="text-accent-cyan font-heading font-semibold hover:underline text-base select-all"
            >
              hello@exploretooltech.com
            </a>
          </div>

          {/* Card 2: Partnerships */}
          <div className="bg-bg-surface/65 border border-border-default rounded-2xl p-6 glow-border">
            <span className="text-3xl mb-4 block">💼</span>
            <h3 className="font-heading font-bold text-lg text-text-primary mb-2">Work & Sponsorships</h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              We offer sponsored reviews, banner ads, and custom column partnerships for software and hardware products. Let us know your goals!
            </p>
          </div>

          {/* Card 3: Social details */}
          <div className="bg-bg-surface/65 border border-border-default rounded-2xl p-6 glow-border">
            <span className="text-3xl mb-4 block">📡</span>
            <h3 className="font-heading font-bold text-lg text-text-primary mb-2">Social Columns</h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-4">
              Catch daily tool breakdowns, quick video reviews, and news bulletins across our platforms:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {Object.entries(SOCIAL_LINKS).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 rounded-full border border-border-default hover:border-accent-purple hover:bg-bg-elevated text-xs font-semibold text-text-secondary hover:text-accent-purple transition-all duration-200 uppercase"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
