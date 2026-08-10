import { getAllBlogs } from "../../../../lib/getAllBlogs";
import { notFound } from "next/navigation";
import { Metadata } from "next";

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  const blogs = await getAllBlogs();
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const blogs = await getAllBlogs();
  const blog = blogs.find((b) => b.slug === params.slug);
  
  if (!blog) {
    return {
      title: "Not Found",
    };
  }
  
  return {
    title: `${blog.title} | Kumar Devashish`,
    description: blog.description,
  };
}

export default async function SingleBlogPage({ params }: Props) {
  const blogs = await getAllBlogs();
  const blog = blogs.find((b) => b.slug === params.slug);

  if (!blog) {
    notFound();
  }

  const Component = blog.component;

  return <Component />;
}
