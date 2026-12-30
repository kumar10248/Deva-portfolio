import React from "react";
import Link from "next/link";
import { Container } from "./Container";

/** Ruled page section: heading in the left column, content in the right. */
export const Section = ({
  id,
  title,
  intro,
  link,
  stacked = false,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  link?: { href: string; label: string };
  /** Puts the heading above full-width content. */
  stacked?: boolean;
  children: React.ReactNode;
}) => (
  <section aria-labelledby={id} className="py-14 sm:py-20">
    <Container>
      <div
        className={
          stacked
            ? "border-t border-foreground pt-6"
            : "border-t border-foreground pt-6 lg:grid lg:grid-cols-12 lg:gap-8"
        }
      >
        <div className={stacked ? "max-w-2xl" : "lg:col-span-4"}>
          <h2 id={id} className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h2>
          {intro && <p className="mt-3 max-w-md text-muted">{intro}</p>}
          {link && (
            <Link href={link.href} className="text-link mt-4 inline-block text-sm font-medium">
              {link.label}
            </Link>
          )}
        </div>
        <div className={stacked ? "mt-10" : "mt-8 lg:col-span-8 lg:mt-1"}>{children}</div>
      </div>
    </Container>
  </section>
);
