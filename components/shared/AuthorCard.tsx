import React from "react";

interface AuthorCardProps {
  author: string;
  date: string;
  readingTime: string;
}

export default function AuthorCard({ author, date, readingTime }: AuthorCardProps) {
  // Format the date to look clean (e.g. May 21, 2026)
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Get first letter of author for placeholder avatar
  const initials = author.charAt(0).toUpperCase();

  return (
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-sm shadow-sm select-none shadow-glow-purple/25">
        {initials}
      </div>
      <div>
        <div className="text-text-primary text-sm font-semibold tracking-wide leading-none mb-1">
          {author}
        </div>
        <div className="text-text-muted text-xs leading-none">
          {formattedDate} <span className="mx-1">·</span> {readingTime}
        </div>
      </div>
    </div>
  );
}
