import React from "react";
import type { Product } from "@/types/products";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

const Part = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="border-t border-border py-10 lg:grid lg:grid-cols-12 lg:gap-8">
    <h2 className="text-xl font-semibold tracking-tight lg:col-span-4 lg:text-2xl">{title}</h2>
    <div className="mt-4 lg:col-span-8 lg:mt-0">{children}</div>
  </section>
);

const Paragraphs = ({ items }: { items: string[] }) => (
  <div className="max-w-2xl space-y-4 text-lg leading-relaxed">
    {items.map((text) => (
      <p key={text}>{text}</p>
    ))}
  </div>
);

const Topics = ({ items }: { items: { title: string; body: string }[] }) => (
  <div className="max-w-2xl space-y-8">
    {items.map((item) => (
      <div key={item.title}>
        <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
        <p className="mt-1.5 leading-relaxed text-muted">{item.body}</p>
      </div>
    ))}
  </div>
);

export const CaseStudy = ({ product }: { product: Product }) => {
  const study = product.caseStudy;

  return (
    <>
      <Part title="Overview">
        <Paragraphs items={product.overview} />
      </Part>

      {study && (
        <>
          <Part title="Problem">
            <Paragraphs items={study.problem} />
          </Part>
          <Part title="My role">
            <Paragraphs items={study.role} />
          </Part>
          {study.architecture && (
            <section className="border-t border-border py-10">
              <h2 className="text-xl font-semibold tracking-tight lg:text-2xl">
                System architecture
              </h2>
              <p className="mb-8 mt-4 max-w-2xl text-lg leading-relaxed">
                {study.architecture.summary}
              </p>
              {study.architecture.nodes && (
                <ArchitectureDiagram
                  nodes={study.architecture.nodes}
                  caption={study.architecture.note ?? `Main components of ${product.title}.`}
                />
              )}
            </section>
          )}
        </>
      )}

      <Part title="Technology">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg">
          {product.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Part>

      {study && (
        <>
          <Part title="Implementation">
            <Topics items={study.implementation} />
          </Part>
          {study.challenges && (
            <Part title="Engineering challenges">
              <Topics items={study.challenges} />
            </Part>
          )}
          {study.decisions && (
            <Part title="Decisions and trade-offs">
              <Topics
                items={study.decisions.map(({ choice, tradeoff }) => ({
                  title: choice,
                  body: tradeoff,
                }))}
              />
            </Part>
          )}
          {study.results && (
            <Part title="Results">
              <ul className="max-w-2xl space-y-3 text-lg leading-relaxed">
                {study.results.map((result) => (
                  <li key={result} className="border-l-2 border-accent pl-4">
                    {result}
                  </li>
                ))}
              </ul>
            </Part>
          )}
        </>
      )}
    </>
  );
};
