import type { Product } from "@/types/products";

export const ProjectMeta = ({ product }: { product: Product }) => {
  if (!product.kind && !product.period) return null;

  return (
    <p className="flex flex-wrap gap-x-5 text-sm text-muted">
      {product.kind && <span className="font-medium text-accent">{product.kind}</span>}
      {product.period && <span>{product.period}</span>}
    </p>
  );
};
