import React from "react";
import Image from "next/image";

// Custom MDX styling components
const MDXComponents = {
  h1: (props: any) => (
    <h1 className="font-heading font-bold text-3xl md:text-4xl text-text-primary mt-10 mb-6 leading-tight" {...props} />
  ),
  h2: (props: any) => (
    <h2 className="font-heading font-bold text-2xl md:text-3xl text-text-primary mt-8 mb-4 pb-2 border-b border-border-default/60 leading-tight" {...props} />
  ),
  h3: (props: any) => (
    <h3 className="font-heading font-bold text-xl md:text-2xl text-text-primary mt-6 mb-3" {...props} />
  ),
  p: (props: any) => (
    <p className="text-text-secondary text-base leading-relaxed mb-6 font-normal" {...props} />
  ),
  a: (props: any) => (
    <a
      className="text-accent-purple hover:text-accent-cyan underline underline-offset-4 transition-colors duration-200"
      target={props.href?.startsWith("http") ? "_blank" : undefined}
      rel={props.href?.startsWith("http") ? "noopener noreferrer" : undefined}
      {...props}
    />
  ),
  ul: (props: any) => (
    <ul className="list-disc list-outside pl-6 text-text-secondary leading-relaxed mb-6 space-y-2" {...props} />
  ),
  ol: (props: any) => (
    <ol className="list-decimal list-outside pl-6 text-text-secondary leading-relaxed mb-6 space-y-2" {...props} />
  ),
  li: (props: any) => <li className="pl-1" {...props} />,
  blockquote: (props: any) => (
    <blockquote className="border-l-4 border-accent-purple bg-accent-purple/5 pl-5 pr-4 py-4 my-8 rounded-r-xl italic text-text-secondary leading-relaxed font-normal" {...props} />
  ),
  pre: (props: any) => (
    <pre className="bg-bg-surface border border-border-default rounded-xl p-5 overflow-x-auto my-8 scrollbar-thin shadow-sm font-mono text-sm leading-relaxed" {...props} />
  ),
  code: (props: any) => (
    <code className="bg-bg-elevated text-accent-cyan font-mono text-xs md:text-sm px-1.5 py-0.5 rounded border border-border-default/20 select-all" {...props} />
  ),
  img: (props: any) => (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden my-8 border border-border-default/45">
      <Image
        src={props.src}
        alt={props.alt || "MDX Image"}
        fill
        className="object-cover"
        unoptimized // Necessary for static builds
      />
    </div>
  ),
  hr: () => <hr className="border-border-default/50 my-10" />,
  table: (props: any) => (
    <div className="w-full overflow-x-auto my-8 rounded-xl border border-border-default/60">
      <table className="w-full border-collapse text-left" {...props} />
    </div>
  ),
  thead: (props: any) => <thead className="bg-bg-elevated/80 border-b border-border-default/70" {...props} />,
  tbody: (props: any) => <tbody className="divide-y divide-border-default/30" {...props} />,
  tr: (props: any) => <tr className="hover:bg-bg-elevated/20 transition-colors" {...props} />,
  th: (props: any) => <th className="p-4 font-heading font-semibold text-text-primary text-sm uppercase tracking-wider" {...props} />,
  td: (props: any) => <td className="p-4 text-text-secondary text-sm" {...props} />,
};

export default MDXComponents;
