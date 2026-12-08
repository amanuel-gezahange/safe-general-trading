import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";

import PageHero, { Breadcrumb } from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import Expandable, { ExpandableList } from "@/components/Expandable";
import ContactBand from "@/components/ContactBand";
import JsonLd from "@/components/JsonLd";
import { products } from "@/lib/data";
import { guides } from "@/lib/guides";
import { articleJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import "../guides.css";

type Props = {
  params: Promise<{ slug: string }>;
};

const findGuide = (slug: string) => guides.find((guide) => guide.slug === slug);

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = findGuide(slug);

  if (!guide) {
    return { title: "Page Not Found" };
  }

  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    keywords: guide.keywords,
  });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = findGuide(slug);

  if (!guide) notFound();

  const related = products.filter((product) =>
    guide.products.includes(product.slug)
  );

  return (
    <main>
      <JsonLd data={articleJsonLd(guide)} />
      <JsonLd data={faqJsonLd(guide.faq)} />

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: guide.shortTitle },
        ]}
      />

      <PageHero eyebrow="Buyer Guide" title={guide.title}>
        <div className="sgt-copy">
          {guide.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <p className="sgt-guide-meta">
          Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
        </p>
      </PageHero>

      <section className="sgt-section sgt-section--tight" aria-label="Guide">
        <div className="sgt-wrap">
          <article className="sgt-guide-body">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.list && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>
        </div>
      </section>

      <section className="sgt-section sgt-section--grey" aria-labelledby="guide-faq-title">
        <div className="sgt-wrap">
          <div className="sgt-section-head" data-reveal>
            <span className="sgt-eyebrow">Questions &amp; Answers</span>
            <h2 id="guide-faq-title" className="sgt-section-title">
              Common questions
            </h2>
          </div>

          <ExpandableList>
            {guide.faq.map((item) => (
              <Expandable key={item.question} title={item.question}>
                <p>{item.answer}</p>
              </Expandable>
            ))}
          </ExpandableList>
        </div>
      </section>

      {related.length > 0 && (
        <section className="sgt-section" aria-labelledby="guide-products-title">
          <div className="sgt-wrap">
            <div className="sgt-section-head" data-reveal>
              <span className="sgt-eyebrow">Products in this guide</span>
              <h2 id="guide-products-title" className="sgt-section-title">
                Specifications and pack sizes
              </h2>
            </div>

            <div className="sgt-tilegrid" data-reveal="stagger">
              {related.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactBand
        eyebrow="Work With Us"
        title="Need a quotation or a Certificate of Analysis?"
        text="Tell us the product and the quantity you need and our team will reply with the specification and a price."
        buttonLabel="Request a Quote"
      />

      <div className="sgt-wrap sgt-pagefoot">
        <Link href="/guides" className="sgt-pagefoot-link">
          All Guides
          <ChevronRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
