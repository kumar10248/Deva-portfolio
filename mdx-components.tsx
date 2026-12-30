import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";

// Next.js requires this file for MDX in the `app` directory.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // The page header owns the only h1, so headings inside a post start at h2.
    h1: (props: ComponentPropsWithoutRef<"h1">) => <h2 data-post-title="" {...props} />,
    // Wide code scrolls sideways, so it has to be reachable by keyboard.
    pre: (props: ComponentPropsWithoutRef<"pre">) => <pre tabIndex={0} {...props} />,
    img: ({ alt = "", ...props }: ComponentPropsWithoutRef<"img">) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img alt={alt} loading="lazy" {...props} />
    ),
    ...components,
  };
}
