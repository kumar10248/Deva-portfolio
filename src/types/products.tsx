import { StaticImageData } from "next/image";

export type ProductKind =
  | "Product"
  | "Client work"
  | "Personal project"
  | "Learning project";

export type ArchitectureNode = {
  name: string;
  detail: string;
};

export type CaseStudy = {
  problem: string[];
  role: string[];
  architecture?: {
    summary: string;
    /** Rendered in order as a flow diagram. */
    nodes?: ArchitectureNode[];
    note?: string;
  };
  implementation: { title: string; body: string }[];
  challenges?: { title: string; body: string }[];
  decisions?: { choice: string; tradeoff: string }[];
  results?: string[];
};

export type Product = {
  slug: string;
  title: string;
  description: string;
  /** Left out when the category has not been confirmed. */
  kind?: ProductKind;
  period?: string;
  thumbnail: StaticImageData;
  images: { src: StaticImageData; alt: string }[];
  /** Live site. */
  href?: string;
  /** Set while the live site cannot be reached; the link is replaced by a note. */
  offline?: boolean;
  source?: string;
  /** Published research paper about the project. */
  paper?: string;
  stack: string[];
  featured?: boolean;
  highlights?: string[];
  overview: string[];
  caseStudy?: CaseStudy;
};
