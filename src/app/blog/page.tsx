import { Blogs } from "@/components/Blogs";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/metadata";
import { getAllBlogs } from "../../../lib/getAllBlogs";

export const metadata = pageMetadata({
  title: "Articles",
  description:
    "Articles by Kumar Devashish on Linux, Docker, security, web development and mathematics.",
  path: "/blog",
});

export default async function BlogPage() {
  const blogs = await getAllBlogs();

  return (
    <>
      <PageHeader
        title="Articles"
        intro="Guides and notes on Linux, containers, security, web development and the occasional piece of mathematics."
      />
      <Container className="pb-10">
        <div className="border-t border-foreground pt-10">
          <Blogs blogs={blogs.map(({ component, ...blog }) => blog)} />
        </div>
      </Container>
    </>
  );
}
