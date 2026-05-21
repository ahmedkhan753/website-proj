import React from "react";
import Link from "next/link";

interface GradientButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
}

export default function GradientButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
}: GradientButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-full font-heading font-medium tracking-wide transition-all duration-300 active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100";
  
  const sizeClasses = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  }[size];

  const variantClasses = {
    primary:
      "gradient-bg text-white hover:shadow-lg hover:shadow-glow-purple/40 hover:-translate-y-0.5 disabled:hover:translate-y-0 disabled:hover:shadow-none",
    outline:
      "border border-accent-purple/50 text-accent-purple bg-transparent hover:bg-accent-purple/10 hover:border-accent-purple hover:shadow-sm hover:shadow-glow-purple/20 disabled:hover:bg-transparent disabled:hover:border-accent-purple/50 disabled:hover:shadow-none",
  }[variant];

  const combinedClasses = `${baseClasses} ${sizeClasses} ${variantClasses} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combinedClasses} disabled={disabled}>
      {children}
    </button>
  );
}
