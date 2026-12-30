import React from "react";
import { twMerge } from "tailwind-merge";

export const Container = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={twMerge("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>
    {children}
  </div>
);
