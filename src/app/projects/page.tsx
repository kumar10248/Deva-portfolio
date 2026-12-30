import { PageHeader } from "@/components/PageHeader";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Section } from "@/components/Section";
import { featuredProducts, otherProducts } from "@/constants/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Products and projects by Kumar Devashish, including Karyoflow, ReviewAI, CollabBoard and Self-Healing Infrastructure, with engineering case studies.",
  path: "/projects",
});

const personal = otherProducts.filter((p) => p.kind !== "Learning project");
const learning = otherProducts.filter((p) => p.kind === "Learning project");

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projects"
        intro="Case studies for the work I’d point to first, followed by smaller builds."
      />
      <Section id="case-studies" title="Case studies" stacked>
        <ProjectGrid products={featuredProducts} columns={2} />
      </Section>
      <Section id="personal" title="Other personal projects" stacked>
        <ProjectGrid products={personal} />
      </Section>
      <Section
        id="learning"
        title="Academic and learning projects"
        intro="Built to practise a technology or to solve a problem on campus."
        stacked
      >
        <ProjectGrid products={learning} />
      </Section>
    </>
  );
}
