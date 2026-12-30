import Image from "next/image";
import Link from "next/link";
import { Achievements } from "@/components/Achievements";
import { Blogs } from "@/components/Blogs";
import { Container } from "@/components/Container";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Expertise } from "@/components/Expertise";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Section } from "@/components/Section";
import { focusAreas, profile } from "@/constants/profile";
import { primaryLinks } from "@/constants/socials";
import portrait from "public/about_profile.png";
import { getAllBlogs } from "../../lib/getAllBlogs";

const selectedArticles = [
  "web-containers-vs-server-instances",
  "gpg-encryption-secrets-management",
  "mastering-linux-shell",
  "introduction-to-docker",
];

export default async function Home() {
  const blogs = await getAllBlogs();
  const articles = blogs
    .filter((blog) => selectedArticles.includes(blog.slug))
    .map(({ component, ...blog }) => blog);

  return (
    <>
      <Container className="pb-6 pt-10 sm:pb-8 sm:pt-16">
        <div className="flex flex-col gap-6 md:flex-row-reverse md:items-center md:justify-between md:gap-12">
          <Image
            src={portrait}
            alt="Portrait of Kumar Devashish"
            priority
            sizes="(min-width: 1024px) 240px, (min-width: 768px) 208px, 96px"
            className="aspect-square w-24 shrink-0 rounded-lg border border-border object-cover object-[50%_30%] grayscale md:aspect-[4/5] md:w-52 lg:w-60"
          />
          <div>
            <h1 className="text-[clamp(2.25rem,6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              {profile.name}
            </h1>
            <p className="mt-3 text-lg font-medium tracking-tight text-accent sm:text-2xl">
              {profile.role}
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">{profile.summary}</p>
            <p className="mt-2 text-muted">{profile.location}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#work" className="button-primary">
                View my work
              </a>
              <Link href="/resume" className="button-secondary">
                Résumé
              </Link>
              <ul className="flex gap-6 sm:ml-3">
                {primaryLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-link inline-flex min-h-[2.75rem] items-center text-sm font-medium"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <dl className="mt-10 grid gap-6 border-t border-foreground pt-6 sm:mt-14 md:grid-cols-3 md:gap-8">
          {focusAreas.map((area) => (
            <div key={area.title}>
              <dt className="font-semibold tracking-tight">{area.title}</dt>
              <dd className="mt-1.5 leading-relaxed text-muted">{area.body}</dd>
            </div>
          ))}
          <div>
            <dt className="font-semibold tracking-tight">Currently building</dt>
            <dd className="mt-1.5 leading-relaxed text-muted">
              <Link
                href="/projects/team-task-manager"
                className="text-link font-medium text-accent"
              >
                Karyoflow
              </Link>
              , my own SaaS workspace for teams. Launched in December 2026.
            </dd>
          </div>
        </dl>
      </Container>

      <ExperienceTimeline />

      <Section
        id="work"
        title="Selected projects"
        link={{ href: "/projects", label: "See all projects" }}
        stacked
      >
        <FeaturedProjects />
      </Section>

      <Section id="expertise" title="Technical expertise">
        <Expertise />
      </Section>

      <Section id="achievements" title="Achievements">
        <Achievements />
      </Section>

      <Section
        id="articles"
        title="Technical articles"
        intro="Notes on Linux, containers and security."
        link={{ href: "/blog", label: "Read all articles" }}
      >
        <Blogs blogs={articles} headingLevel="h3" />
      </Section>

      <Section id="contact" title="Contact">
        <p className="max-w-xl text-xl leading-relaxed">
          If you’re hiring for a backend or DevOps role, or have a product to build, I’d like to
          hear about it.
        </p>
        <p className="mt-6 break-words text-xl font-semibold tracking-tight sm:text-3xl">
          <a href={`mailto:${profile.email}`} className="text-link">
            {profile.email}
          </a>
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-medium">
          <li>
            <Link href="/contact" className="text-link">
              Contact form
            </Link>
          </li>
          <li>
            <a href={profile.linkedin} className="text-link">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.github} className="text-link">
              GitHub
            </a>
          </li>
        </ul>
      </Section>
    </>
  );
}
