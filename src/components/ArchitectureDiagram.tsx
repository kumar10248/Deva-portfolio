import { IconArrowDown, IconArrowRight } from "@tabler/icons-react";
import type { ArchitectureNode } from "@/types/products";

/** An ordered list drawn as a flow: vertical on small screens, horizontal on large. */
export const ArchitectureDiagram = ({
  nodes,
  caption,
}: {
  nodes: ArchitectureNode[];
  caption: string;
}) => (
  <figure className="rounded-lg border border-border bg-surface p-5 sm:p-8">
    <ol className="flex flex-col lg:flex-row lg:items-stretch">
      {nodes.map((node, index) => (
        <li key={node.name} className="flex flex-col lg:flex-1 lg:flex-row lg:items-center">
          {index > 0 && (
            <span aria-hidden className="flex justify-center py-2 text-accent lg:px-1.5 lg:py-0">
              <IconArrowDown className="h-5 w-5 lg:hidden" stroke={1.75} />
              <IconArrowRight className="hidden h-5 w-5 lg:block" stroke={1.75} />
            </span>
          )}
          <div className="rounded-md border border-border bg-background px-4 py-3.5 lg:h-full lg:flex-1">
            <p className="font-medium leading-snug">{node.name}</p>
            <p className="mt-1 text-sm leading-snug text-muted">{node.detail}</p>
          </div>
        </li>
      ))}
    </ol>
    <figcaption className="mt-5 text-sm text-muted">{caption}</figcaption>
  </figure>
);
