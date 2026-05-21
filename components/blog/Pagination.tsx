"use client";

import React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  // Generate page numbers array
  const pages: (number | string)[] = [];
  const maxVisiblePages = 5;

  if (totalPages <= maxVisiblePages) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else {
    // Complex paging with ellipsis
    pages.push(1);
    
    if (currentPage > 3) {
      pages.push("...");
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      if (i > 1 && i < totalPages) {
        pages.push(i);
      }
    }

    if (currentPage < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);
  }

  return (
    <div className="flex items-center justify-center gap-2 md:gap-3 py-8 select-none">
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-4 h-10 flex items-center justify-center rounded-lg text-sm border font-medium transition-all cursor-pointer ${
          currentPage === 1
            ? "border-border-default/40 bg-bg-surface/30 text-text-muted cursor-not-allowed opacity-50"
            : "border-border-default bg-bg-surface text-text-secondary hover:border-accent-purple hover:text-accent-purple"
        }`}
      >
        &larr; Prev
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1.5 md:gap-2">
        {pages.map((page, idx) => {
          if (page === "...") {
            return (
              <span
                key={`ellipsis-${idx}`}
                className="w-10 h-10 flex items-center justify-center text-text-muted select-none"
              >
                ...
              </span>
            );
          }

          const pageNum = page as number;
          const isActive = currentPage === pageNum;

          return (
            <button
              key={`page-${pageNum}`}
              onClick={() => onPageChange(pageNum)}
              className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm font-semibold border transition-all cursor-pointer ${
                isActive
                  ? "gradient-bg text-white border-transparent shadow-sm shadow-glow-purple/20"
                  : "border-border-default bg-bg-surface text-text-secondary hover:border-accent-purple hover:text-accent-purple"
              }`}
            >
              {pageNum}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-4 h-10 flex items-center justify-center rounded-lg text-sm border font-medium transition-all cursor-pointer ${
          currentPage === totalPages
            ? "border-border-default/40 bg-bg-surface/30 text-text-muted cursor-not-allowed opacity-50"
            : "border-border-default bg-bg-surface text-text-secondary hover:border-accent-purple hover:text-accent-purple"
        }`}
      >
        Next &rarr;
      </button>
    </div>
  );
}
