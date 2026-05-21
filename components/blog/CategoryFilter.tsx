"use client";

import React from "react";

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  // Sort categories alphabetically
  const sortedCategories = ["All", ...categories.filter(c => c !== "All").sort()];

  return (
    <div className="w-full overflow-x-auto pb-4 scrollbar-thin select-none">
      <div className="flex gap-3 md:gap-4 px-1 min-w-max">
        {sortedCategories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide border transition-all duration-300 font-heading cursor-pointer hover:-translate-y-0.5 active:translate-y-0 ${
                isActive
                  ? "gradient-bg text-white border-transparent shadow-md shadow-glow-purple/20"
                  : "bg-bg-surface border-border-default text-text-secondary hover:border-accent-purple hover:text-accent-purple"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}
