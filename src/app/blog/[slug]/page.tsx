import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata, plainTitle } from "@/lib/metadata";
import { getAllBlogs } from "../../../../lib/getAllBlogs";

type Props = {
  params: { slug: string };
};

const getBlog = async (slug: string) =>
  (await getAllBlogs()).find((blog) => blog.slug === slug);

export async function generateStaticParams() {
  const blogs = await getAllBlogs();
  return blogs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const blog = await getBlog(params.slug);
  if (!blog) return { title: "Article not found" };

  const title = plainTitle(blog.title);
  return pageMetadata({
    title,
    description: blog.description,
    path: `/blog/${blog.slug}`,
    image: { url: blog.image, alt: title },
    publishedTime: blog.date,
    tags: blog.tags,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const blog = await getBlog(params.slug);
  if (!blog) notFound();

  const Post = blog.component;
  return <Post slug={blog.slug} readingTime={blog.readingTime} />;
}
