import Link from "next/link";
import { Achievements } from "@/components/Achievements";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Expertise } from "@/components/Expertise";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { featuredProducts } from "@/constants/products";
import { additionalSkills, education, languages, profile } from "@/constants/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Résumé",
  description:
    "Résumé of Kumar Devashish, software engineer in Bengaluru: projects, technical expertise, achievements and education.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <>
      <PageHeader title="Résumé" intro={`${profile.role}. ${profile.summary}`}>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={profile.resumePdf}
            download="Kumar_Devashish_Resume.pdf"
            className="button-primary"
          >
            Download PDF
          </a>
          <p className="text-sm text-muted">PDF last updated December 2026</p>
        </div>
      </PageHeader>

      <ExperienceTimeline />

      <Section id="projects" title="Projects" link={{ href: "/projects", label: "See all projects" }}>
        <ul>
          {featuredProducts.map((product) => (
            <li
              key={product.slug}
              className="border-t border-border py-6 first:border-t-0 first:pt-0"
            >
              <h3 className="text-lg font-semibold tracking-tight">
                <Link href={`/projects/${product.slug}`} className="text-link">
                  {product.title}
                </Link>
              </h3>
              {product.period && <p className="mt-1 text-sm text-muted">{product.period}</p>}
              <p className="mt-2 max-w-xl leading-relaxed">{product.description}</p>
              <p className="mt-2 text-sm text-muted">{product.stack.join(", ")}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="expertise" title="Technical expertise">
        <Expertise />
        <p className="border-t border-border pt-5 text-muted">
          Also used: {additionalSkills.join(", ")}.
        </p>
      </Section>

      <Section id="achievements" title="Achievements">
        <Achievements />
      </Section>

      <Section id="education" title="Education">
        <ul>
          {education.map((item) => (
            <li
              key={item.degree}
              className="border-t border-border py-5 first:border-t-0 first:pt-0"
            >
              <h3 className="text-lg font-medium tracking-tight">{item.degree}</h3>
              <p className="mt-0.5 text-muted">{item.institution}</p>
              <p className="mt-0.5 text-sm text-muted">
                {item.period}, {item.grade}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="languages" title="Languages">
        <ul className="space-y-1 text-lg">
          {languages.map((language) => (
            <li key={language.name}>
              {language.name} <span className="text-muted">({language.level})</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
