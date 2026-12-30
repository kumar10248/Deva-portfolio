import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { education } from "@/constants/profile";
import { pageMetadata } from "@/lib/metadata";
import portrait from "public/about_profile.png";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Kumar Devashish is a software engineer in Bengaluru focused on backend engineering, real-time systems and the infrastructure behind them.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About"
        intro="I’m a software engineer in Bengaluru. I like owning a product from its data model to the server it runs on."
      />
      <Container className="pb-8">
        <div className="grid gap-10 border-t border-foreground pt-10 lg:grid-cols-12">
          <Image
            src={portrait}
            alt="Portrait of Kumar Devashish"
            priority
            sizes="(min-width: 1024px) 350px, 240px"
            className="h-auto w-60 self-start rounded-lg border border-border lg:col-span-4 lg:w-full"
          />
          <div className="max-w-2xl space-y-6 text-lg leading-relaxed lg:col-span-8">
            <p>
              Most of my work is on the backend: APIs, data models, and real-time features where
              several people see the same change at the same moment. I build the interfaces for my
              products too, usually with React and Next.js.
            </p>
            <p>
              My current focus is{" "}
              <Link href="/projects/team-task-manager" className="text-link">
                Karyoflow
              </Link>
              , a SaaS workspace for projects, tasks, meetings and attendance. I launched it in
              December 2026. It runs in Docker on a VPS that I manage, and I deploy it with
              self-hosted Coolify.
            </p>
            <p>
              Running my own servers is also why I’m interested in reliability.{" "}
              <Link href="/projects/self-healing-infrastructure" className="text-link">
                Self-Healing Infrastructure
              </Link>{" "}
              explores how much of the first response to a failure can be automated safely, and
              where a person should take over.
            </p>
            <p>
              I started with Java and JavaScript, then spent time on Linux and security, including
              capture-the-flag challenges. I still write about{" "}
              <Link href="/blog" className="text-link">
                what I learn
              </Link>
              , mostly on Linux, containers and security.
            </p>
            <div className="flex flex-wrap gap-3 pt-3">
              <Link href="/resume" className="button-primary">
                View résumé
              </Link>
              <Link href="/contact" className="button-secondary">
                Contact me
              </Link>
            </div>
          </div>
        </div>
      </Container>
      <Section id="education" title="Education">
        <p className="text-lg font-medium tracking-tight">{education[0].degree}</p>
        <p className="mt-1 text-muted">
          {education[0].institution}, {education[0].period}
        </p>
      </Section>
    </>
  );
}
