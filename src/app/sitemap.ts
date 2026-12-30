import type { MetadataRoute } from "next";
import { products } from "@/constants/products";
import { siteUrl } from "@/constants/profile";
import { getAllBlogs } from "../../lib/getAllBlogs";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = await getAllBlogs();

  return [
    ...["", "/projects", "/blog", "/about", "/resume", "/contact"].map((path) => ({
      url: `${siteUrl}${path}`,
    })),
    ...products.map(({ slug }) => ({ url: `${siteUrl}/projects/${slug}` })),
    ...blogs.map(({ slug, date }) => ({
      url: `${siteUrl}/blog/${slug}`,
      lastModified: date,
    })),
  ];
}
