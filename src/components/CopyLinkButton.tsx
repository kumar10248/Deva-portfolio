"use client";

import { useEffect, useState } from "react";

const labels = { idle: "Copy link", copied: "Link copied", failed: "Copy failed" };

export const CopyLinkButton = () => {
  const [status, setStatus] = useState<keyof typeof labels>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <button type="button" onClick={copy} className="text-link min-h-[2.75rem] text-sm font-medium">
      <span aria-live="polite">{labels[status]}</span>
    </button>
  );
};
