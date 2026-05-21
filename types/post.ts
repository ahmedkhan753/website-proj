export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  category: string;
  coverImage: string;
  tags: string[];
  content: string;
  readingTime: string;
}

export interface Category {
  name: string;
  slug: string;
  color: string;
  description: string;
  icon: string;
}

export interface Author {
  name: string;
  avatar: string;
  bio: string;
  social?: {
    twitter?: string;
    github?: string;
    linkedin?: string;
  };
}

export interface NavLink {
  label: string;
  href: string;
}
