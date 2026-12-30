import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/CaseStudy";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { ProjectLinks } from "@/components/ProjectLinks";
import { ProjectMeta } from "@/components/ProjectMeta";
import { products } from "@/constants/products";
import { profile, siteUrl } from "@/constants/profile";
import { pageMetadata } from "@/lib/metadata";

type Props = {
  params: { slug: string };
};

const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getProduct(params.slug);
  if (!product) return { title: "Project not found" };

  return pageMetadata({
    title: product.caseStudy ? `${product.title} case study` : product.title,
    description: product.description,
    path: `/projects/${product.slug}`,
    image: {
      url: product.thumbnail.src,
      width: product.thumbnail.width,
      height: product.thumbnail.height,
      alt: product.images[0].alt,
    },
  });
}

export default function ProjectPage({ params }: Props) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const index = products.indexOf(product);
  const next = products[(index + 1) % products.length];
  const [mainImage, ...otherImages] = product.images;

  return (
    <Container className="pb-10 pt-12 sm:pt-16">
      <article>
        <header>
          <Link href="/projects" className="text-link text-sm font-medium">
            All projects
          </Link>
          <h1 className="mt-8 text-4xl font-semibold tracking-[-0.035em] sm:text-7xl">
            {product.title}
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-muted">
            {product.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
            <ProjectMeta product={product} />
            <ProjectLinks product={product} />
          </div>
        </header>

        <Image
          src={mainImage.src}
          alt={mainImage.alt}
          priority
          sizes="(min-width: 1152px) 1088px, 100vw"
          className="mb-14 mt-10 h-auto w-full rounded-lg border border-border"
        />

        <CaseStudy product={product} />

        {otherImages.map((image) => (
          <Image
            key={image.src.src}
            src={image.src}
            alt={image.alt}
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="mt-4 h-auto w-full rounded-lg border border-border"
          />
        ))}
      </article>

      <nav aria-label="Next project" className="mt-14 border-t border-foreground pt-6">
        <p className="text-sm text-muted">Next project</p>
        <Link
          href={`/projects/${next.slug}`}
          className="mt-1 inline-block text-2xl font-semibold tracking-tight transition-colors hover:text-accent sm:text-3xl"
        >
          {next.title}
        </Link>
      </nav>

      <JsonLd
        data={{
          "@type": "CreativeWork",
          name: product.title,
          description: product.description,
          url: `${siteUrl}/projects/${product.slug}`,
          image: `${siteUrl}${product.thumbnail.src}`,
          keywords: product.stack,
          creator: { "@type": "Person", name: profile.name, url: siteUrl },
          sameAs: [product.offline ? undefined : product.href, product.source].filter(Boolean),
        }}
      />
    </Container>
  );
}
