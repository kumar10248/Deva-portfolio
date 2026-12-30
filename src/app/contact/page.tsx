import { Contact } from "@/components/Contact";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { profile } from "@/constants/profile";
import { otherSocials } from "@/constants/socials";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Kumar Devashish about backend and full stack engineering roles or product work.",
  path: "/contact",
});

const details = [
  { label: "Email", href: `mailto:${profile.email}`, text: profile.email },
  { label: "LinkedIn", href: profile.linkedin, text: "kumar-devashishh" },
  { label: "GitHub", href: profile.github, text: "kumar10248" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        intro="Write about a role, a project or anything on this site. Email is the most reliable way to reach me."
      />
      <Container className="pb-10">
        <div className="grid gap-14 border-t border-foreground pt-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-semibold tracking-tight">Direct</h2>
            <dl className="mt-6 space-y-5">
              {details.map((item) => (
                <div key={item.label}>
                  <dt className="text-sm text-muted">{item.label}</dt>
                  <dd className="mt-0.5 break-words text-lg">
                    <a href={item.href} className="text-link">
                      {item.text}
                    </a>
                  </dd>
                </div>
              ))}
              <div>
                <dt className="text-sm text-muted">Location</dt>
                <dd className="mt-0.5 text-lg">{profile.location}</dd>
              </div>
            </dl>
            <h3 className="mt-10 text-sm text-muted">Elsewhere</h3>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {otherSocials.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <h2 className="mb-6 text-2xl font-semibold tracking-tight">Send a message</h2>
            <Contact />
          </div>
        </div>
      </Container>
    </>
  );
}
