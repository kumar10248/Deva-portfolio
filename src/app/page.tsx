import Link from "next/link";
import { Achievements } from "@/components/Achievements";
import { Blogs } from "@/components/Blogs";
import { Container } from "@/components/Container";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Expertise } from "@/components/Expertise";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Section } from "@/components/Section";
import { profile } from "@/constants/profile";
import { primaryLinks } from "@/constants/socials";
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
      <Container className="pb-10 pt-16 sm:pb-14 sm:pt-28">
        <h1 className="text-[clamp(2.75rem,10.5vw,8rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
          {profile.name}
        </h1>
        <div className="mt-10 grid gap-8 sm:mt-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-lg font-medium">{profile.role}</p>
            <p className="mt-1 text-lg text-muted">{profile.location}</p>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-2xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
              {profile.summary} Currently I’m building{" "}
              <Link href="/projects/team-task-manager" className="text-link text-accent">
                Karyoflow
              </Link>
              , a workspace for teams that launched in December 2026.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#work" className="button-primary">
                View my work
              </a>
              <Link href="/resume" className="button-secondary">
                Résumé
              </Link>
              <ul className="flex gap-6 sm:ml-4">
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
          If you’re hiring for a backend or full stack role, or have a product to build, I’d like to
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
