import { Category } from "@/types/post";

export const CATEGORIES: Category[] = [
  {
    name: "AI Tools",
    slug: "ai-tools",
    color: "#8b5cf6",
    description: "Discover the latest AI-powered tools and software revolutionizing productivity.",
    icon: "🤖",
  },
  {
    name: "Gadgets",
    slug: "gadgets",
    color: "#06b6d4",
    description: "In-depth reviews and breakdowns of the newest tech gadgets and devices.",
    icon: "📱",
  },
  {
    name: "Tech News",
    slug: "tech-news",
    color: "#3b82f6",
    description: "Breaking news and updates from the world of technology.",
    icon: "📰",
  },
  {
    name: "Tutorials",
    slug: "tutorials",
    color: "#10b981",
    description: "Step-by-step guides and how-to articles for tech enthusiasts.",
    icon: "📖",
  },
  {
    name: "Reviews",
    slug: "reviews",
    color: "#f59e0b",
    description: "Honest, detailed reviews of software, hardware, and tech products.",
    icon: "⭐",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}

export function getCategoryByName(name: string): Category | undefined {
  return CATEGORIES.find((cat) => cat.name === name);
}

export function getCategoryColor(categoryName: string): string {
  const category = getCategoryByName(categoryName);
  return category?.color ?? "#8b5cf6";
}
