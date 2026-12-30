import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/products";

export const ProjectGrid = ({ products }: { products: Product[] }) => (
  <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
    {products.map((product) => (
      <li key={product.slug} className="group relative">
        <div className="aspect-[16/10] overflow-hidden rounded-lg border border-border bg-surface">
          <Image
            src={product.thumbnail}
            alt=""
            sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover object-left-top"
          />
        </div>
        {product.kind && <p className="mt-4 text-sm text-muted">{product.kind}</p>}
        <h3 className={`${product.kind ? "mt-1" : "mt-4"} text-xl font-semibold tracking-tight`}>
          {/* The pseudo-element makes the whole card clickable. */}
          <Link
            href={`/projects/${product.slug}`}
            className="transition-colors after:absolute after:inset-0 group-hover:text-accent"
          >
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{product.description}</p>
        <p className="mt-3 text-sm text-muted">{product.stack.join(", ")}</p>
      </li>
    ))}
  </ul>
);
