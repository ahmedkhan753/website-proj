import { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import BlogPageClient from "./BlogPageClient";

export const metadata: Metadata = {
  title: "Blog Feed",
  description:
    "Explore in-depth tutorials, developer guides, reviews, and tech insights on the Explore Tool Tech blog.",
};

export default function BlogPage() {
  const posts = getAllPosts();
  
  // Extract unique categories directly from files
  const categories = Array.from(new Set(posts.map((post) => post.category)));

  return <BlogPageClient posts={posts} categories={categories} />;
}
