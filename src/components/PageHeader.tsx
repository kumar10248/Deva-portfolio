import React from "react";
import { Container } from "./Container";

export const PageHeader = ({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) => (
  <Container className="pb-4 pt-12 sm:pb-6 sm:pt-16">
    <h1 className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{title}</h1>
    {intro && (
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{intro}</p>
    )}
    {children}
  </Container>
);
