import { Author, NavLink } from "@/types/post";

export const SITE_NAME = "Explore Tool Tech";
export const SITE_URL = "https://exploretooltech.com";
export const SITE_DESCRIPTION =
  "Your ultimate source for tech news, in-depth tool reviews, gadget breakdowns, and step-by-step tutorials. Stay ahead of the curve with Explore Tool Tech.";
export const SITE_TAGLINE = "Explore the Future of Technology";

export const DEFAULT_OG_IMAGE = "/images/og-default.png";

export const POSTS_PER_PAGE = 9;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog/" },
  { label: "Latest TechNews", href: "/news/" },
  { label: "Contact", href: "/contact/" },
];

export const DEFAULT_AUTHOR: Author = {
  name: "Explore Tool Tech",
  avatar: "/images/author-avatar.webp",
  bio: "Tech enthusiast, reviewer, and writer covering the latest in AI, gadgets, and software tools.",
  social: {
    twitter: "https://twitter.com/exploretooltech",
    github: "https://github.com/exploretooltech",
    linkedin: "https://linkedin.com/company/exploretooltech",
  },
};

export const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

export const SOCIAL_LINKS = {
  twitter: "https://twitter.com/exploretooltech",
  github: "https://github.com/exploretooltech",
  linkedin: "https://linkedin.com/company/exploretooltech",
  youtube: "https://youtube.com/@exploretooltech",
};
