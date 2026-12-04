import type { Metadata } from "next";
import { pageMetadata, productListJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import ProductCard from "@/components/ProductCard";
import PageHero, { Breadcrumb } from "@/components/PageHero";
import ProductLineup from "@/components/ProductLineup";
import { products } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "LABSA, SLES, Caustic Soda & Glycerin in Ethiopia",
  description:
    "Buy industrial chemicals in Addis Ababa, Ethiopia: LABSA, SLES, caustic soda, soda ash, glycerin, carbon black, titanium dioxide, solvents, acids. Wholesale with COA.",
  keywords: products.flatMap((product) => [product.shortName, ...product.aliases]),
  path: "/products",
});

export default function Products() {
  return (
    <main>
      <JsonLd data={productListJsonLd(products)} />
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Products & Solutions" }]}
      />

      <PageHero
        title="Products & Solutions"
        media={<ProductLineup />}
      >
        <div className="sgt-copy">
          <p>
            Industrial chemicals and raw materials for manufacturers in
            Ethiopia: surfactants, alkalis, acids, solvents, pigments and
            fillers, rubber, leather and textile chemicals, water treatment
            chemicals, glycerin, and refined mineral oils, sourced directly
            from verified international manufacturers and supplied wholesale
            from Addis Ababa. Open any product for technical details and
            applications.
          </p>
        </div>
      </PageHero>

      <section className="sgt-section sgt-section--tight" aria-label="Product catalog">
        <div className="sgt-wrap">
          <div className="sgt-tilegrid" data-reveal="stagger">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
