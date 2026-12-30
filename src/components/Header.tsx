import Link from "next/link";
import { profile } from "@/constants/profile";
import { Container } from "./Container";
import { Navigation } from "./Navigation";

export const Header = () => (
  <header className="sticky top-0 z-40 border-b border-border bg-background">
    <Container className="flex h-16 items-center justify-between">
      <Link
        href="/"
        className="inline-flex h-11 items-center whitespace-nowrap font-semibold tracking-tight"
      >
        {profile.name}
      </Link>
      <Navigation />
    </Container>
  </header>
);
