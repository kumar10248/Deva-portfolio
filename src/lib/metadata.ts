import type { Metadata } from "next";
import { profile, siteUrl } from "@/constants/profile";

type PageMetadata = {
  /** Page title without the site name. Omit on the home page. */
  title?: string;
  description: string;
  path: string;
  image?: { url: string; width?: number; height?: number; alt: string };
  /** ISO date. Marks the page as an article. */
  publishedTime?: string;
  tags?: string[];
};

const defaultTitle = `${profile.name} | ${profile.role}`;

const defaultImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: defaultTitle,
};

export function pageMetadata({
  title,
  description,
  path,
  image = defaultImage,
  publishedTime,
  tags,
}: PageMetadata): Metadata {
  const fullTitle = title ? `${title} | ${profile.name}` : defaultTitle;
  const shared = {
    title: fullTitle,
    description,
    url: path,
    siteName: profile.name,
    locale: "en_US",
    images: [image],
  };

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: publishedTime
      ? { ...shared, type: "article", publishedTime, authors: [siteUrl], tags }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
      creator: "@kumarDe10248",
    },
  };
}

/** Post titles may start with an emoji. Headings and metadata show the text only. */
export function plainTitle(title: string): string {
  return title.replace(/^[^\p{L}\p{N}'"“‘]+/u, "");
}
