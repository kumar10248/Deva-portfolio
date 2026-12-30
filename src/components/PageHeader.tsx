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
  <Container className="pb-6 pt-16 sm:pb-10 sm:pt-24">
    <h1 className="text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">{title}</h1>
    {intro && (
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{intro}</p>
    )}
    {children}
  </Container>
);
