import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";

import PageHero, { Breadcrumb } from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import Expandable, { ExpandableList } from "@/components/Expandable";
import ContactBand from "@/components/ContactBand";
import TileArt from "@/components/TileArt";
import FieldIcon from "@/components/FieldIcon";
import { businessFields, company, products } from "@/lib/data";
import { clip, pageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

const findField = (slug: string) => {
  const field = businessFields.find((f) => f.slug === slug);
  if (!field) return null;

  return {
    ...field,
    related: products.filter((product) =>
      field.products.includes(product.slug)
    ),
  };
};

export function generateStaticParams() {
  return businessFields.map((field) => ({ slug: field.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const field = findField(slug);

  if (!field) {
    return { title: "Page Not Found" };
  }

  return pageMetadata({
    title: `${field.keyword} Supplier in Ethiopia`,
    description: clip(
      `${field.keyword} and ${field.altKeyword} for manufacturers in Ethiopia: ${field.related
        .map((product) => product.name)
        .join(", ")}. Imported by ${company.name}, ${company.address.city}.`
    ),
    path: `/business-fields/${field.slug}`,
    keywords: [field.keyword, field.altKeyword].flatMap((term) => [
      `${term} in Ethiopia`,
      `${term} supplier in ${company.address.city}`,
    ]),
  });
}

export default async function BusinessFieldPage({ params }: Props) {
  const { slug } = await params;
  const field = findField(slug);

  if (!field) notFound();

  return (
    <main>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Business Fields", href: "/business-fields" },
          { label: field.title },
        ]}
      />

      <PageHero
        eyebrow={field.title}
        title={`${field.keyword} in Ethiopia`}
        image={field.image}
        imageAlt={`${field.title}: ${field.altKeyword} in Ethiopia`}
        media={
          field.image ? undefined : (
            <TileArt hero>
              <FieldIcon slug={field.slug} size={120} />
            </TileArt>
          )
        }
      >
        <div className="sgt-copy">
          <p>{field.description}</p>
          <p>
            {company.name} imports these raw materials directly from verified
            international manufacturers and supplies them to manufacturers
            across {company.address.country} from {company.address.city}, with
            a Certificate of Analysis for every batch.
          </p>
        </div>

        <div className="sgt-pagehero-actions">
          <Link className="sgt-btn" href="/quote">
            Request a Quote
          </Link>
        </div>
      </PageHero>

      <section className="sgt-section sgt-section--tight" aria-labelledby="field-products-title">
        <div className="sgt-wrap">
          <div className="sgt-section-head" data-reveal>
            <span className="sgt-eyebrow">Products for this sector</span>
            <h2 id="field-products-title" className="sgt-section-title">
              {field.keyword} and {field.altKeyword} we supply
            </h2>
          </div>

          <div className="sgt-tilegrid" data-reveal="stagger">
            {field.related.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="sgt-section sgt-section--grey" aria-labelledby="field-uses-title">
        <div className="sgt-wrap">
          <div className="sgt-section-head" data-reveal>
            <span className="sgt-eyebrow">Applications</span>
            <h2 id="field-uses-title" className="sgt-section-title">
              What each product does
            </h2>
          </div>

          <ExpandableList>
            {field.related.map((product) => (
              <Expandable
                key={product.slug}
                title={`${product.name} (${product.chemicalName})`}
                teaser={product.function}
              >
                <p>{product.description}</p>
                <p>Typical uses: {product.uses.join(", ").toLowerCase()}.</p>
                <p>
                  <Link href={`/products/${product.slug}`}>
                    {product.name} specifications and packaging
                  </Link>
                </p>
              </Expandable>
            ))}
          </ExpandableList>
        </div>
      </section>

      <ContactBand
        eyebrow="Work With Us"
        title="Let's Grow Together."
        text="Looking for chemical raw materials for your business? Contact our team to discuss your requirements."
        buttonLabel="Contact Us"
      />

      <div className="sgt-wrap sgt-pagefoot">
        <Link href="/business-fields" className="sgt-pagefoot-link">
          All Business Fields
          <ChevronRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
