import Link from "next/link";
import type { Product } from "@/types/products";

export const ProjectLinks = ({
  product,
  showDetails = false,
}: {
  product: Product;
  showDetails?: boolean;
}) => (
  <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
    {showDetails && (
      <li>
        <Link href={`/projects/${product.slug}`} className="text-link">
          {product.caseStudy ? "Case study" : "Details"}
          <span className="sr-only"> for {product.title}</span>
        </Link>
      </li>
    )}
    {product.href && !product.offline && (
      <li>
        <a href={product.href} className="text-link">
          Live site<span className="sr-only"> for {product.title}</span>
        </a>
      </li>
    )}
    {product.offline && (
      <li className="font-normal text-muted">Live site currently unavailable</li>
    )}
    {product.source && (
      <li>
        <a href={product.source} className="text-link">
          Source code<span className="sr-only"> for {product.title}</span>
        </a>
      </li>
    )}
    {product.paper && (
      <li>
        <a href={product.paper} className="text-link">
          IEEE paper<span className="sr-only"> for {product.title}</span>
        </a>
      </li>
    )}
  </ul>
);
