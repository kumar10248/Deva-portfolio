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
      className="h-full w-full object-cover object-left-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
    />
  </Link>
);

const Highlights = ({ items = [] }: { items?: string[] }) => (
  <ul className="bullets space-y-1.5 leading-snug">
    {items.map((item) => (
      <li key={item}>{item}</li>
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
      <article className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
        <Screenshot
          product={lead}
          priority
          sizes="(min-width: 1152px) 620px, 100vw"
          className="aspect-[16/10] lg:col-span-7"
        />
        <div className="lg:col-span-5">
          <ProjectMeta product={lead} />
          <Title product={lead} className="mt-1.5 text-3xl sm:text-4xl sm:tracking-[-0.03em]" />
          <p className="mt-3 text-lg leading-relaxed text-muted">{lead.description}</p>
          <div className="mt-5 space-y-5">
            <Highlights items={lead.highlights} />
            <p className="text-sm text-muted">{lead.stack.join(", ")}</p>
            <ProjectLinks product={lead} showDetails />
          </div>
        </div>
      </article>

      <div className="mt-10 grid gap-x-8 gap-y-12 border-t border-border pt-10 lg:grid-cols-3">
        {rest.map((product) => (
          <article key={product.slug} className="flex flex-col">
            <Screenshot
              product={product}
              sizes="(min-width: 1152px) 341px, (min-width: 1024px) 33vw, 100vw"
              className="mb-5 aspect-[19/10]"
            />
            <ProjectMeta product={product} />
            <Title product={product} className="mt-1.5 text-2xl" />
            <p className="mt-2 leading-relaxed text-muted">{product.description}</p>
            <div className="mb-5 mt-4 space-y-4">
              <Highlights items={product.highlights} />
              <p className="text-sm text-muted">{product.stack.join(", ")}</p>
            </div>
            <div className="mt-auto">
              <ProjectLinks product={product} showDetails />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
