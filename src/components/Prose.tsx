import React from "react";
import { twMerge } from "tailwind-merge";

export function Prose({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={twMerge(
        "article-body prose prose-neutral max-w-none dark:prose-invert sm:prose-lg",
        "prose-headings:font-semibold prose-headings:tracking-tight",
        "prose-a:font-normal prose-a:decoration-accent prose-a:underline-offset-4",
        "prose-code:rounded prose-code:bg-surface prose-code:px-1.5 prose-code:py-0.5 prose-code:font-medium",
        "prose-code:before:content-none prose-code:after:content-none",
        "prose-pre:border prose-pre:border-border prose-pre:bg-[#15181b] prose-pre:text-[#e6e9e8]",
        "prose-blockquote:border-accent prose-blockquote:font-normal",
        "prose-img:rounded-lg",
        className
      )}
    >
      {children}
    </div>
  );
}
