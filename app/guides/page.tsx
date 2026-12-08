import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import PageHero, { Breadcrumb } from "@/components/PageHero";
import ContactBand from "@/components/ContactBand";
import { company } from "@/lib/data";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";
import "./guides.css";

export const metadata: Metadata = pageMetadata({
  title: "Buyer Guides for Industrial Chemicals in Ethiopia",
  description:
    "Practical guides for manufacturers in Ethiopia: choosing a chemical importer, detergent raw materials, caustic soda handling and reading a Certificate of Analysis.",
  path: "/guides",
  keywords: [
    "chemical importer in Ethiopia",
    "industrial chemicals guide",
    "detergent raw materials in Ethiopia",
  ],
});

export default function GuidesPage() {
  return (
    <main>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />

      <PageHero eyebrow="Guides" title="Buyer Guides for Industrial Chemicals">
        <div className="sgt-copy">
          <p>
            Short, practical guides from {company.name} for manufacturers
            buying chemical raw materials in {company.address.country}: how to
            judge an importer, what each material does, and how to check what
            you receive.
          </p>
        </div>
      </PageHero>

      <section className="sgt-section sgt-section--tight" aria-label="All guides">
        <div className="sgt-wrap">
          <div className="sgt-guides-grid" data-reveal="stagger">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="sgt-guides-card"
              >
                <h2>{guide.title}</h2>
                <p>{guide.description}</p>
                <span className="sgt-guides-card-more">
                  Read the guide
                  <ChevronRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactBand
        eyebrow="Work With Us"
        title="Need a quotation or a Certificate of Analysis?"
        text="Tell us the product and the quantity you need and our team will reply with the specification and a price."
        buttonLabel="Contact Us"
      />
    </main>
  );
}
