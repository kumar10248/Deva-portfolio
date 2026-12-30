import type { ComponentType } from "react";

export type BlogMeta = {
  title: string;
  description: string;
  date: string;
  image: string;
  tags?: string[];
};

export type Blog = BlogMeta & {
  slug: string;
  /** Estimated minutes. */
  readingTime: number;
};

export type BlogWithComponent = Blog & {
  component: ComponentType<{ slug?: string; readingTime?: number }>;
};
