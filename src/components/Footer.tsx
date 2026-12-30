import Link from "next/link";
import { navlinks } from "@/constants/navlinks";
import { profile } from "@/constants/profile";
import { primaryLinks } from "@/constants/socials";
import { Container } from "./Container";

const linkClass =
  "inline-flex min-h-[2.25rem] items-center text-muted transition-colors hover:text-foreground";

export const Footer = () => (
  <footer className="mt-10 border-t border-border py-10 text-sm">
    <Container className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
      <div>
        <p className="font-medium">{profile.name}</p>
        <p className="mt-1 text-muted">{profile.location}</p>
        <p className="mt-1 text-muted">© {new Date().getFullYear()}</p>
      </div>
      <nav aria-label="Footer" className="flex gap-16">
        <ul>
          {navlinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul>
          {primaryLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  </footer>
);
