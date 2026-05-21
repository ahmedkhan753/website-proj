import React from "react";

interface CategoryTagProps {
  name: string;
  color: string;
  size?: "sm" | "md";
}

export default function CategoryTag({ name, color, size = "sm" }: CategoryTagProps) {
  const sizeClasses = size === "sm" ? "px-3 py-1 text-xs" : "px-4 py-1.5 text-sm";
  
  // Custom styling with transparency using the hex color
  const bgStyle = {
    backgroundColor: `${color}1a`, // Adds 10% opacity in hex format (1a = ~10%)
    color: color,
    borderColor: `${color}33`, // Adds 20% opacity in hex format for subtle border
  };

  return (
    <span
      style={bgStyle}
      className={`inline-block rounded-full font-semibold border tracking-wider uppercase font-heading ${sizeClasses}`}
    >
      {name}
    </span>
  );
}
