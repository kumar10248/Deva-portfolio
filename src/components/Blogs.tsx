import Link from "next/link";
import { plainTitle } from "@/lib/metadata";
import type { Blog } from "@/types/blog";
import { formatDate } from "../../lib/formatDate";

export const Blogs = ({
  blogs,
  headingLevel: Heading = "h2",
}: {
  blogs: Blog[];
  headingLevel?: "h2" | "h3";
}) => (
  <ul>
    {blogs.map((blog) => (
      <li
        key={blog.slug}
        className="group relative border-t border-border py-6 first:border-t-0 first:pt-0"
      >
        <Heading className="text-xl font-semibold leading-snug tracking-tight">
          <Link
            href={`/blog/${blog.slug}`}
            className="transition-colors after:absolute after:inset-0 group-hover:text-accent"
          >
            {plainTitle(blog.title)}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-2 max-w-2xl leading-relaxed text-muted">
          {blog.description}
        </p>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
          <time dateTime={blog.date}>{formatDate(blog.date)}</time>
          <span>{blog.readingTime} min read</span>
          {blog.tags?.[0] && <span>{blog.tags[0]}</span>}
        </p>
      </li>
    ))}
  </ul>
);
