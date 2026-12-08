import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { clip, pageMetadata, productJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Info,
  MessageCircle,
  Package,
} from "lucide-react";

import PageHero, { Breadcrumb } from "@/components/PageHero";
import Expandable, { ExpandableList } from "@/components/Expandable";
import TileArt from "@/components/TileArt";
import { businessFields, company, products, whatsappLink } from "@/lib/data";
import { guidesForProduct } from "@/lib/guides";
import "./product-detail.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return pageMetadata({
    title: `${product.name} Supplier in Ethiopia`,
    description: clip(
      `${product.name} (${product.aliases[0]}) supplier and importer in ${company.address.city}, Ethiopia. ${product.function} COA with every batch.`
    ),
    keywords: [product.name, product.chemicalName, ...product.aliases].flatMap(
      (term) => [`${term} supplier in Ethiopia`, `${term} price in Ethiopia`]
    ),
    path: `/products/${product.slug}`,
    image: `/products/${product.slug}/opengraph-image`,
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) notFound();

  const quoteHref = `/quote?product=${encodeURIComponent(product.name)}`;
  const optionCount = product.packaging.length;

  const productGuides = guidesForProduct(product.slug);

  // Sectors that use this product, and the other products those sectors buy.
  const fields = businessFields.filter((field) =>
    field.products.includes(product.slug)
  );
  const relatedSlugs = new Set<string>(fields.flatMap((field) => field.products));
  const related = products.filter(
    (p) => p.slug !== product.slug && relatedSlugs.has(p.slug)
  );

  return (
    <main>
      <JsonLd data={productJsonLd(product)} />

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products & Solutions", href: "/products" },
          { label: product.name },
        ]}
      />

      <PageHero
        eyebrow={product.category}
        title={product.name}
        subtitle={product.fullName}
        image={product.image}
        imageAlt={`Illustrative image of ${product.name}`}
        media={
          product.image ? undefined : (
            <TileArt hero badge={product.badge}>
              {product.symbol}
            </TileArt>
          )
        }
      >
        <dl className="sgt-detail-function">
          <dt>Chemical Function</dt>
          <dd>{product.function}</dd>
        </dl>

        <div className="sgt-pagehero-actions">
          <Link className="sgt-btn" href={quoteHref}>
            Request a Quote
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>

          <a
            className="sgt-btn sgt-btn--outline"
            href={whatsappLink(
              `Hello Safe General Trading PLC, I would like more information about ${product.name}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} aria-hidden="true" />
            WhatsApp Sales
          </a>
        </div>
      </PageHero>

      <section className="sgt-section sgt-section--grey" aria-labelledby="details-title">
        <div className="sgt-wrap">
          <div className="sgt-section-head" data-reveal>
            <span className="sgt-eyebrow">Product Details</span>
            <h2 id="details-title" className="sgt-section-title">
              Technical information
            </h2>
          </div>

          <ExpandableList>
            <Expandable title="Simple Explanation">
              <p>{product.description}</p>
            </Expandable>

            <Expandable
              title="Technical Parameters"
              teaser={`${product.specs.length} parameters · COA with every batch`}
            >
              <div className="sgt-spec-wrap">
                <table className="sgt-spec-table">
                  <thead>
                    <tr>
                      <th scope="col">Parameter</th>
                      <th scope="col">Specification</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.specs.map((spec) => (
                      <tr key={spec.label}>
                        <th scope="row">{spec.label}</th>
                        <td>{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Expandable>

            <Expandable
              title="Primary Applications"
              teaser={`${product.uses.length} key uses`}
            >
              <ul className="sgt-detail-list">
                {product.uses.map((use) => (
                  <li key={use}>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </Expandable>

            {optionCount > 0 && (
              <Expandable
                title="Packaging Options"
                teaser={`${optionCount} ${optionCount === 1 ? "option" : "options"} available`}
              >
                <ul className="sgt-detail-list">
                  {product.packaging.map((pack) => (
                    <li key={pack}>
                      <Package size={18} aria-hidden="true" />
                      <span>{pack}</span>
                    </li>
                  ))}
                </ul>
                <p className="sgt-detail-note">
                  Contact our sales team for current stock, lead times, and bulk
                  order pricing.
                </p>
              </Expandable>
            )}
          </ExpandableList>

          {product.imageCredit && (
            <p className="sgt-detail-credit">
              Illustrative photo:{" "}
              <a href={product.imageCredit.source} target="_blank" rel="noopener noreferrer">
                {product.imageCredit.author}
              </a>
              , {product.imageCredit.license}, via Wikimedia Commons.
            </p>
          )}

          <div className="sgt-detail-notice" data-reveal>
            <Info size={20} aria-hidden="true" />
            <p>
              Values shown are standard specifications. Please confirm grade,
              batch COA, and Safety Data Sheet (SDS) with our team before
              ordering for your formulation.
            </p>
          </div>
        </div>
      </section>

      <section className="sgt-section sgt-section--tight" aria-labelledby="supply-title">
        <div className="sgt-wrap sgt-background" data-reveal>
          <span className="sgt-eyebrow">Supply in Ethiopia</span>
          <h2 id="supply-title" className="sgt-section-title">
            {product.shortName} supplier in Ethiopia
          </h2>

          <div className="sgt-copy">
            <p>
              {company.name} is an importer and distributor of {product.name}{" "}
              ({product.chemicalName}) in {company.address.city}. We source it
              directly from verified international manufacturers and supply
              it in bulk and wholesale quantities to manufacturers across{" "}
              {company.address.country}. Every batch is delivered with a
              Certificate of Analysis.
            </p>
            <p>
              {product.shortName} is also known as {product.aliases.join(", ")}.
              For the current {product.shortName} price in{" "}
              {company.address.country},{" "}
              <Link href={quoteHref}>request a quotation</Link>.
            </p>
          </div>

          {fields.length > 0 && (
            <>
              <p className="sgt-fields-related-label">Industries we supply</p>
              <ul className="sgt-fields-related">
                {fields.map((field) => (
                  <li key={field.slug}>
                    <Link href={`/business-fields/${field.slug}`}>
                      {field.title}
                      <ChevronRight size={14} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          {productGuides.length > 0 && (
            <>
              <p className="sgt-fields-related-label">Buyer guides</p>
              <ul className="sgt-fields-related">
                {productGuides.map((guide) => (
                  <li key={guide.slug}>
                    <Link href={`/guides/${guide.slug}`}>
                      {guide.shortTitle}
                      <ChevronRight size={14} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          {related.length > 0 && (
            <>
              <p className="sgt-fields-related-label">Related products</p>
              <ul className="sgt-fields-related">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/products/${p.slug}`}>
                      {p.name}
                      <ChevronRight size={14} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
