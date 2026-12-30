import { readdir, readFile } from "fs/promises";
import * as path from "path";
import type { BlogWithComponent } from "@/types/blog";

const blogDirectory = path.join(process.cwd(), "src/app/blog");
const WORDS_PER_MINUTE = 200;

/** Counts readable words, ignoring imports, the meta export and JSX tags. */
async function getReadingTime(slug: string): Promise<number> {
  const source = await readFile(path.join(blogDirectory, slug, "content.mdx"), "utf8");
  const text = source
    .replace(/^import .*$/gm, "")
    .replace(/^export const meta = \{[\s\S]*?^\};?$/m, "")
    .replace(/^export default .*$/gm, "")
    .replace(/<[^>]+>/g, " ");
  const words = text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

async function importBlog(slug: string): Promise<BlogWithComponent> {
  const [{ meta, default: component }, readingTime] = await Promise.all([
    import(`src/app/blog/${slug}/content.mdx`),
    getReadingTime(slug),
  ]);
  return {
    ...meta,
    slug,
    readingTime,
    component,
  };
}

/** All posts, newest first. A post is a folder containing content.mdx. */
export async function getAllBlogs(): Promise<BlogWithComponent[]> {
  const entries = await readdir(blogDirectory, { withFileTypes: true });
  const slugs = entries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("["))
    .map((entry) => entry.name);
  const blogs = await Promise.all(slugs.map(importBlog));
  return blogs.sort(
    (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
  );
}
