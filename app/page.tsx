import Image from "next/image";
import Link from "next/link";
import { ChevronRight, MessageCircle } from "lucide-react";

import PageHero from "@/components/PageHero";
import SearchForm from "@/components/SearchForm";
import MoleculeArt from "@/components/MoleculeArt";
import { CompanyFacts } from "@/components/SupplyChain";
import Expandable, { ExpandableList } from "@/components/Expandable";
import JsonLd from "@/components/JsonLd";
import { businessFields, company, faqs, featuredProducts, products, whatsappLink } from "@/lib/data";
import { faqJsonLd } from "@/lib/seo";
import "./home.css";

type OverviewCard = {
  title: string;
  lead: string;
  summary?: string;
  links?: { label: string; detail?: string; href: string }[];
  href: string;
  image: string | null;
  imageAlt?: string;
};

// Content follows the client brief, homepage sections 1–3.
const overview: OverviewCard[] = [
  {
    title: "Our Business",
    lead: "Empowering Local Industry Through Premium Chemical Sourcing",
    summary:
      "Established in 2026, Safe General Trading PLC is a premier importer and distributor driving growth across Ethiopia\u2019s manufacturing sector.",
    href: "/our-business",
    image: null,
  },
  {
    title: "Business Fields",
    lead: "Our core chemical inputs serve key manufacturing sectors:",
    links: businessFields.map((field) => ({
      label: field.title,
      href: `/business-fields/${field.slug}`,
    })),
    href: "/business-fields",
    image: "/industries/Cosmetics.jpg",
    imageAlt: "Cosmetics manufacturing, one of the industries we supply with raw materials in Ethiopia",
  },
  {
    title: "Featured Products",
    lead: "Quick Access",
    links: featuredProducts.map((product) => ({
      label: product.name,
      detail: product.chemicalName,
      href: `/products/${product.slug}`,
    })),
    href: "/products",
    image: "/products/soda.jpg",
    imageAlt: "Soda ash, one of the industrial chemicals we import into Ethiopia",
  },
];

function ViewMore({ href, label, light = false }: { href: string; label: string; light?: boolean }) {
  return (
    <Link href={href} className={light ? "sgt-viewmore sgt-viewmore--light" : "sgt-viewmore"}>
      VIEW MORE
      <span className="visually-hidden"> about {label}</span>
      <span className="sgt-viewmore-icon" aria-hidden="true">
        <ChevronRight size={18} />
      </span>
    </Link>
  );
}

export default function Home() {
  return (
    <main className="sgt-home">
      {/* HERO */}
      <PageHero
        title={
          <>
            Essential Chemicals.
            <br />
            Endless possibilities.
          </>
        }
        eyebrow={company.name}
        subtitle={`Chemical Importer & Supplier in ${company.address.country}`}
        subtitleIsHeading
        media={<MoleculeArt />}
      >
        <div className="sgt-copy">
          <p>
            Safe General Trading (SGT) is an {company.address.city}-based
            importer and distributor of high-purity industrial chemicals and
            specialty raw materials, serving manufacturers across{" "}
            {company.address.country} since {company.established}.
          </p>
        </div>

        <div className="sgt-pagehero-actions">
          <Link href="/our-business" className="sgt-btn sgt-btn--viewmore">
            VIEW MORE
            <span className="visually-hidden"> about our business</span>
          </Link>
        </div>
      </PageHero>

      {/* OVERVIEW CARDS */}
      <section className="sgt-home-overview" aria-label="Company overview">
        <div className="sgt-wrap sgt-home-overviewgrid" data-reveal="stagger">
          {overview.map((item) => (
            <article className="sgt-home-card" key={item.href}>
              <div className="sgt-home-cardimage">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.imageAlt ?? ""}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  <CompanyFacts />
                )}
              </div>

              <div className="sgt-home-cardbar">
                <h2>{item.title}</h2>
                <p className="sgt-home-cardlead">{item.lead}</p>
                {item.summary && <p>{item.summary}</p>}
                {item.links && (
                  <ul className="sgt-home-cardlinks">
                    {item.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>
                          <span>{link.label}</span>
                          {link.detail && <small>{link.detail}</small>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                <ViewMore href={item.href} label={item.title} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WHAT WE SUPPLY */}
      <section className="sgt-section sgt-section--grey" aria-labelledby="home-supply-title">
        <div className="sgt-wrap sgt-background" data-reveal>
          <span className="sgt-eyebrow">Chemical Importer in Ethiopia</span>
          <h2 id="home-supply-title" className="sgt-section-title">
            Industrial chemical supplier for Ethiopian manufacturers
          </h2>

          <div className="sgt-copy">
            <p>
              {company.name} is a chemical importer, supplier and distributor
              based in {company.address.city}. We import industrial chemicals
              and raw materials (surfactants, alkalis, acids, solvents,
              pigments, rubber and leather chemicals, refined glycerin and
              liquid paraffin) directly from verified international
              manufacturers and supply them in bulk and wholesale quantities
              to detergent, soap, cosmetic, pharmaceutical, rubber, leather,
              textile, paint and water treatment operations across{" "}
              {company.address.country}, with a Certificate of Analysis for
              every batch.
            </p>
          </div>

          <p className="sgt-fields-related-label">Chemicals we supply</p>
          <ul className="sgt-fields-related">
            {products.map((product) => (
              <li key={product.slug}>
                <Link href={`/products/${product.slug}`}>
                  {product.shortName} supplier in Ethiopia
                </Link>
              </li>
            ))}
          </ul>

          <p className="sgt-fields-related-label">Raw materials by industry</p>
          <ul className="sgt-fields-related">
            {businessFields.map((field) => (
              <li key={field.slug}>
                <Link href={`/business-fields/${field.slug}`}>{field.keyword}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PRODUCT SEARCH */}
      <section
        className="sgt-section"
        id="product-search"
        aria-labelledby="home-search-title"
      >
        <div className="sgt-wrap">
          <div className="sgt-section-head" data-reveal>
            <span className="sgt-eyebrow">Product Search</span>
            <h2 id="home-search-title" className="sgt-section-title">
              Find the right raw material
            </h2>
          </div>

          <div data-reveal>
            <SearchForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sgt-section sgt-section--grey" aria-labelledby="home-faq-title">
        <JsonLd data={faqJsonLd(faqs)} />
        <div className="sgt-wrap">
          <div className="sgt-section-head" data-reveal>
            <span className="sgt-eyebrow">Questions &amp; Answers</span>
            <h2 id="home-faq-title" className="sgt-section-title">
              Importing chemicals in {company.address.country}
            </h2>
          </div>

          <ExpandableList>
            {faqs.map((faq) => (
              <Expandable key={faq.question} title={faq.question}>
                <p>{faq.answer}</p>
              </Expandable>
            ))}
          </ExpandableList>

          <p className="sgt-home-guideslink">
            <Link href="/guides" className="sgt-pagefoot-link">
              Buyer guides: choosing an importer, raw materials, COAs
              <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* DIRECT INQUIRY BAND */}
      <section className="sgt-home-band" aria-labelledby="home-band-title">
        <Image
          src="/products/glycerin.jpg"
          alt=""
          fill
          sizes="100vw"
          className="sgt-home-bandimage"
        />

        <div className="sgt-home-bandcontent" data-reveal>
          <span className="sgt-eyebrow">Direct Inquiry</span>
          <h2 id="home-band-title">
            Need a quotation or a Certificate of Analysis?
          </h2>

          <div className="sgt-home-bandactions">
            <a
              href={whatsappLink(
                "Hello Safe General Trading PLC, I would like to speak with your sales team."
              )}
              className="sgt-btn sgt-btn--light"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Contact Sales via WhatsApp
            </a>

            <ViewMore href="/quote" label="contacting us" light />
          </div>

          <p className="sgt-home-bandcontact">
            General Manager: {company.manager}
            {" · "}
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
        </div>
      </section>
    </main>
  );
}
