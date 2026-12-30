import Image from "next/image";
import Link from "next/link";
import React from "react";
import { profile, siteUrl } from "@/constants/profile";
import { plainTitle } from "@/lib/metadata";
import type { BlogMeta } from "@/types/blog";
import { formatDate } from "../../lib/formatDate";
import { Container } from "./Container";
import { CopyLinkButton } from "./CopyLinkButton";
import { JsonLd } from "./JsonLd";
import { Prose } from "./Prose";

export function BlogLayout({
  children,
  meta,
  slug,
  readingTime,
}: {
  children: React.ReactNode;
  meta: BlogMeta;
  slug?: string;
  readingTime?: number;
}) {
  const title = plainTitle(meta.title);

  return (
    <Container className="max-w-4xl pb-16 pt-12 sm:pt-16">
      <article>
        <header>
          <Link href="/blog" className="text-link text-sm font-medium">
            All articles
          </Link>
          <h1 className="mt-8 text-3xl font-semibold tracking-[-0.025em] sm:text-5xl sm:leading-[1.1]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{meta.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 text-sm text-muted">
            <span className="text-foreground">{profile.name}</span>
            <time dateTime={meta.date}>{formatDate(meta.date)}</time>
            {readingTime && <span>{readingTime} min read</span>}
            <CopyLinkButton />
          </div>
          <Image
            src={meta.image}
            alt=""
            width={1600}
            height={800}
            priority
            sizes="(min-width: 896px) 832px, 100vw"
            className="mt-8 aspect-[2/1] w-full rounded-lg border border-border bg-surface object-cover"
          />
        </header>
        <Prose className="mt-12">{children}</Prose>
      </article>
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: title,
          description: meta.description,
          datePublished: meta.date,
          image: new URL(meta.image, siteUrl).toString(),
          keywords: meta.tags,
          url: slug ? `${siteUrl}/blog/${slug}` : undefined,
          author: { "@type": "Person", name: profile.name, url: siteUrl },
        }}
      />
    </Container>
  );
}
