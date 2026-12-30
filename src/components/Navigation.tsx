"use client";

import { IconMenu2, IconX } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { navlinks } from "@/constants/navlinks";
import { ThemeToggle } from "./ThemeToggle";

const isCurrent = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export const Navigation = () => {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav aria-label="Main" className="flex items-center">
      <ul className="hidden items-center md:flex">
        {navlinks.map((link) => {
          const current = isCurrent(pathname, link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={twMerge(
                  "inline-flex h-11 items-center px-3 text-sm transition-colors hover:text-foreground lg:px-4",
                  current
                    ? "font-medium text-foreground underline decoration-accent decoration-2 underline-offset-8"
                    : "text-muted"
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <ThemeToggle />

      <button
        ref={menuButton}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="-mr-3 inline-flex h-11 w-11 items-center justify-center rounded-md md:hidden"
      >
        {open ? (
          <IconX aria-hidden className="h-5 w-5" stroke={1.75} />
        ) : (
          <IconMenu2 aria-hidden className="h-5 w-5" stroke={1.75} />
        )}
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-border bg-background md:hidden"
      >
        <ul className="mx-auto max-w-6xl px-5 pb-4 sm:px-8">
          {navlinks.map((link) => (
            <li key={link.href} className="border-t border-border">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                className="flex min-h-[3.25rem] items-center text-lg aria-[current=page]:text-accent"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
