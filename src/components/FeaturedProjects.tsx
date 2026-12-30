import Image from "next/image";
import Link from "next/link";
import { twMerge } from "tailwind-merge";
import { featuredProducts } from "@/constants/products";
import type { Product } from "@/types/products";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectMeta } from "./ProjectMeta";

const Screenshot = ({
  product,
  sizes,
  priority,
  className,
}: {
  product: Product;
  sizes: string;
  priority?: boolean;
  className?: string;
}) => (
  // The heading link covers the same destination, so this one stays out of the tab order.
  <Link
    href={`/projects/${product.slug}`}
    tabIndex={-1}
    aria-hidden
    className={twMerge(
      "group block overflow-hidden rounded-lg border border-border bg-surface",
      className
    )}
  >
    <Image
      src={product.thumbnail}
      alt=""
      sizes={sizes}
      priority={priority}
      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
    />
  </Link>
);

const Highlights = ({ items = [] }: { items?: string[] }) => (
  <ul className="space-y-2.5">
    {items.map((item) => (
      <li key={item} className="border-l-2 border-accent pl-3.5 leading-snug">
        {item}
      </li>
    ))}
  </ul>
);

const Title = ({ product, className }: { product: Product; className: string }) => (
  <h3 className={twMerge("font-semibold tracking-tight", className)}>
    <Link href={`/projects/${product.slug}`} className="transition-colors hover:text-accent">
      {product.title}
    </Link>
  </h3>
);

export const FeaturedProjects = () => {
  const [lead, ...rest] = featuredProducts;

  return (
    <div>
      <article>
        <Screenshot
          product={lead}
          priority
          sizes="(min-width: 1152px) 1088px, 100vw"
          className="aspect-[4/3] sm:aspect-[2/1]"
        />
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProjectMeta product={lead} />
            <Title product={lead} className="mt-2 text-3xl sm:text-5xl sm:tracking-[-0.03em]" />
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">{lead.description}</p>
          </div>
          <div className="space-y-6 lg:col-span-6">
            <Highlights items={lead.highlights} />
            <p className="text-sm text-muted">{lead.stack.join(", ")}</p>
            <ProjectLinks product={lead} showDetails />
          </div>
        </div>
      </article>

      {rest.map((product) => (
        <article
          key={product.slug}
          className="mt-14 grid gap-8 border-t border-border pt-14 lg:grid-cols-12 lg:gap-12"
        >
          <Screenshot
            product={product}
            sizes="(min-width: 1152px) 620px, 100vw"
            className="self-start lg:col-span-7"
          />
          <div className="lg:col-span-5">
            <ProjectMeta product={product} />
            <Title product={product} className="mt-2 text-2xl sm:text-3xl" />
            <p className="mt-3 leading-relaxed text-muted">{product.description}</p>
            <div className="mt-6 space-y-6">
              <Highlights items={product.highlights} />
              <p className="text-sm text-muted">{product.stack.join(", ")}</p>
              <ProjectLinks product={product} showDetails />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};
