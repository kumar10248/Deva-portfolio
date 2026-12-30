"use client";

import React, { useEffect, useRef, useState } from "react";

export const CodeWindow = ({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) => {
  const content = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    if (!content.current) return;
    try {
      await navigator.clipboard.writeText(content.current.innerText);
      setCopied(true);
    } catch (error) {
      console.error("Could not copy the code:", error);
    }
  };

  return (
    <div className="my-8 overflow-hidden rounded-lg border border-border bg-[#15181b] text-[#e6e9e8]">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4">
        <span className="py-3 text-sm text-[#a9b2b0]">{title}</span>
        <button
          type="button"
          onClick={copy}
          className="min-h-[2.75rem] shrink-0 text-sm font-medium text-white underline-offset-4 hover:underline"
        >
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <div
        ref={content}
        className="[&_pre]:my-0 [&_pre]:rounded-none [&_pre]:border-0"
      >
        {children}
      </div>
    </div>
  );
};
