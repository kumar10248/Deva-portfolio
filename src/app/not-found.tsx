import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <PageHeader
      title="Page not found"
      intro="The address may have changed, or the page may no longer exist."
    >
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="button-primary">
          Go to the home page
        </Link>
        <Link href="/projects" className="button-secondary">
          See projects
        </Link>
      </div>
    </PageHeader>
  );
}
