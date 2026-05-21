import React from "react";
import Link from "next/link";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
}

export default function GlowCard({ children, className = "", href }: GlowCardProps) {
  const baseClasses = "bg-bg-surface/85 rounded-xl border border-border-default overflow-hidden card-hover glow-border block";
  const combinedClasses = `${baseClasses} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return <div className={combinedClasses}>{children}</div>;
}
