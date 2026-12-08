import type { Metadata } from "next";
import { company, type Product } from "@/lib/data";
import type { Guide } from "@/lib/guides";

type PageMetaInput = {
  title: string;
  description: string;
  /** Path of the page, e.g. "/our-business". */
  path: string;
  /** Share image path; defaults to the site-wide image. */
  image?: string;
  /** Search phrases for the keywords tag (ignored by Google, read by some engines). */
  keywords?: string[];
};

/**
 * Per-page metadata: title, description, canonical URL and social-share tags.
 * Without this, pages would inherit the homepage's share title and URL.
 * Uses the site-wide share image unless a page passes its own.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = "/opengraph-image",
  keywords,
}: PageMetaInput): Metadata {
  const shareTitle = `${title} | ${company.name}`;

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: company.name,
      type: "website",
      locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: shareTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [image],
    },
  };
}

/** Keep meta descriptions within the ~160 characters search engines display. */
export const clip = (text: string, max = 160) =>
  text.length <= max
    ? text
    : `${text.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[\s.,;:–-]+$/, "")}…`;

const absolute = (path: string) => new URL(path, company.domain).toString();

/** schema.org Organization + WebSite, rendered once in the root layout. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      // A local business needs a street address; until one is set this stays a plain Organization.
      "@type": company.address.street ? ["Organization", "LocalBusiness"] : "Organization",
      "@id": absolute("/#organization"),
      name: company.name,
      alternateName: company.alternateNames,
      url: absolute("/"),
      logo: absolute("/apple-icon.png"),
      ...(company.social.length ? { sameAs: company.social } : {}),
      foundingDate: String(company.established),
      email: company.email,
      telephone: company.phones[0],
      address: {
        "@type": "PostalAddress",
        ...(company.address.street ? { streetAddress: company.address.street } : {}),
        addressLocality: company.address.city,
        addressCountry: company.address.countryCode,
      },
      areaServed: { "@type": "Country", name: company.address.country },
      description:
        "Importer and distributor of high-purity industrial chemicals and specialty raw materials for Ethiopia's manufacturing sector.",
      contactPoint: company.phones.map((phone) => ({
        "@type": "ContactPoint",
        telephone: phone,
        contactType: "sales",
        areaServed: "ET",
        availableLanguage: ["English", "Amharic"],
      })),
    },
    {
      "@type": "WebSite",
      "@id": absolute("/#website"),
      url: absolute("/"),
      // Google takes the site name shown in results from here.
      name: company.brand,
      alternateName: [company.name, ...company.alternateNames.slice(1)],
      publisher: { "@id": absolute("/#organization") },
      potentialAction: {
        "@type": "SearchAction",
        target: `${absolute("/product-search")}?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

/** schema.org BreadcrumbList from breadcrumb items (last item = current page). */
export function breadcrumbJsonLd(items: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absolute(item.href) } : {}),
    })),
  };
}

/** schema.org FAQPage from question/answer pairs shown on the page. */
export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** schema.org ItemList of product pages, for the catalog page. */
export function productListJsonLd(items: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.name,
      url: absolute(`/products/${product.slug}`),
    })),
  };
}

/** schema.org Product for a product detail page. */
export function productJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": absolute(`/products/${product.slug}#product`),
    name: product.name,
    alternateName: [
      product.chemicalName,
      ...product.aliases.filter(
        (alias) => alias.toLowerCase() !== product.chemicalName.toLowerCase()
      ),
    ],
    description: product.description,
    category: product.category,
    ...(product.image ? { image: absolute(product.image) } : {}),
    url: absolute(`/products/${product.slug}`),
    brand: { "@id": absolute("/#organization") },
    additionalProperty: product.specs.map((spec) => ({
      "@type": "PropertyValue",
      name: spec.label,
      value: spec.value,
    })),
  };
}

/** schema.org Article for a buyer guide. */
export function articleJsonLd(guide: Guide) {
  const url = absolute(`/guides/${guide.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published,
    dateModified: guide.updated,
    inLanguage: "en",
    image: absolute("/opengraph-image"),
    mainEntityOfPage: url,
    author: { "@id": absolute("/#organization") },
    publisher: { "@id": absolute("/#organization") },
  };
}
