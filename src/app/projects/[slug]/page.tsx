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
    <Container className="pb-8 pt-10 sm:pt-12">
      <article>
        <header>
          <Link href="/projects" className="text-link text-sm font-medium">
            All projects
          </Link>
          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            {product.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg sm:text-xl leading-relaxed text-muted">
            {product.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            <ProjectMeta product={product} />
            <ProjectLinks product={product} />
          </div>
        </header>

        <Image
          src={mainImage.src}
          alt={mainImage.alt}
          priority
          sizes="(min-width: 1152px) 1088px, 100vw"
          className="mt-8 h-auto w-full rounded-lg border border-border"
        />

        {otherImages.length > 0 && (
          <div
            className={`mt-6 grid items-start gap-6 ${otherImages.length > 1 ? "md:grid-cols-2" : ""}`}
          >
            {otherImages.map((image) => (
              <figure key={image.src.src}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  sizes={
                    otherImages.length > 1
                      ? "(min-width: 1152px) 532px, (min-width: 768px) 50vw, 100vw"
                      : "(min-width: 1152px) 1088px, 100vw"
                  }
                  className="h-auto w-full rounded-lg border border-border"
                />
                {image.caption && (
                  <figcaption className="mt-2.5 text-sm text-muted">{image.caption}</figcaption>
                )}
              </figure>
            ))}
          </div>
        )}

        <div className="mt-10">
          <CaseStudy product={product} />
        </div>
      </article>

      <nav aria-label="Next project" className="mt-10 border-t border-foreground pt-6">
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
          sameAs: [product.href, product.source].filter(Boolean),
        }}
      />
    </Container>
  );
}
