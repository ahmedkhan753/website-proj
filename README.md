# Explore Tool Tech

Explore Tool Tech is a fast, SEO-optimized, content-driven tech news and blog platform designed for publishing software reviews, technical guides, and industry announcements. 

Built using **Next.js 15 (App Router)** with **TypeScript**, **Tailwind CSS v4**, and **MDX/Markdown**, it is configured for **Static HTML Export**, allowing it to be hosted on any cPanel shared hosting plan via FTP, or deployed seamlessly to platforms like Vercel.

---

## 🚀 Getting Started

### 1. Installation
Install the project dependencies locally:
```bash
npm install
```

### 2. Run Local Development Server
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the live site.

### 3. Build Static HTML/CSS (Static Export)
To generate the static build:
```bash
npm run build
```
This command compiles the entire project, runs type checks, and outputs static pages under the `/out` directory. Additionally, a post-build script automatically generates `sitemap.xml` and `robots.txt` directly inside the `/out` folder.

---

## 📝 How to Add a New Blog Post

All columns and blog posts are stored as files in the `content/posts/` directory. To write a new post, create a `.mdx` file (e.g. `content/posts/my-awesome-tool-review.mdx`) and add the frontmatter metadata block at the top:

```markdown
---
title: "How to Choose the Best Developer Tooling in 2025"
description: "A comprehensive breakdown of key performance indicators, pricing models, and security questions when vetting tool pipelines."
date: "2025-05-21"
author: "Explore Tool Tech"
category: "Tutorials"
coverImage: "/images/posts/default-cover.png"
tags: ["DevOps", "Tools", "Software", "Guide"]
---

Write your article content here in standard Markdown.

## This is a Heading
You can write bullet points:
- Point 1
- Point 2

Include comparison tables:
| Metric | Tool A | Tool B |
| :--- | :--- | :--- |
| Speed | 10ms | 100ms |

Add blockquotes:
> "This is a quote from a tech lead."
```

### 📂 Cover Images
Place cover images in the `public/images/posts/` folder, and reference them in the frontmatter `coverImage` attribute (e.g., `/images/posts/your-image.png`).

---

## ⚡ Deployment Guide

### Option 1: Deploy to cPanel Shared Hosting (FTP)
Because this project uses static export (`output: 'export'`), Next.js renders everything into plain HTML, CSS, and JS files, making it completely independent of Node.js servers on hosting platforms like HostGator, Bluehost, or GoDaddy.

1. Run the static build locally:
   ```bash
   npm run build
   ```
2. Open your FTP client (like FileZilla) or log into your cPanel File Manager.
3. Upload the **entire contents** of the generated `/out/` folder into your domain's public folder (usually `public_html/` or a subdomain folder).
4. Verify your site at `https://exploretooltech.com/`.

*Note: Since the configuration enforces trailing slashes, directories will contain an `index.html` file (e.g. `/blog/index.html`), allowing servers to route clean URLs natively.*

### Option 2: Deploy to Vercel
To deploy to Vercel:
1. Push your code to a GitHub, GitLab, or Bitbucket repository.
2. Import the project in Vercel.
3. Vercel will automatically detect Next.js, run the build command, and deploy. (Note: Vercel supports both static exports and server-rendered components. If you choose to host on Vercel, it will host the static export assets automatically).

---

## 🛠 Project Configuration

- **Contact Form**: Wire the form submissions to a real email service by creating a free account at [Formspree](https://formspree.io) and replacing the placeholder endpoint in [lib/constants.ts](file:///lib/constants.ts):
  ```typescript
  export const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";
  ```
- **Site Metadata**: Edit [lib/constants.ts](file:///lib/constants.ts) to update the default site description, tagline, social link handles, or default author profile.
- **Site Categories**: Customize categorizations (icons, colors, and descriptions) inside [lib/categories.ts](file:///lib/categories.ts).
- **Static Export**: Controlled via `output: "export"` and `trailingSlash: true` inside [next.config.ts](file:///next.config.ts).
- **SEO & Sitemap**: Configured inside [next-sitemap.config.js](file:///next-sitemap.config.js) to automate sitemap indexing.
