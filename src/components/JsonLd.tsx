import { siteConfig } from "@/content/site";
import { awards, degrees } from "@/content/credentials";

/**
 * Structured data. LocalBusiness in particular is what surfaces AITS in
 * "IT consultant near me" style searches in Ghana, and it is commonly
 * omitted from corporate sites.
 */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        alternateName: siteConfig.shortName,
        url: siteConfig.url,
        description: siteConfig.description,
        email: siteConfig.contact.email,
        telephone: [siteConfig.contact.phone, siteConfig.contact.phoneAlt],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Presidential Floor (9th Floor), Mövenpick Ambassador Hotel",
          addressLocality: "Accra",
          addressCountry: "GH",
        },
        areaServed: [
          { "@type": "Country", name: "Ghana" },
          { "@type": "Place", name: "West Africa" },
        ],
        founder: { "@id": `${siteConfig.url}/#founder` },
        foundingDate: "2025-01",
        sameAs: [siteConfig.social.linkedin, siteConfig.social.facebook],
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#founder`,
        name: siteConfig.founder.name,
        jobTitle: siteConfig.founder.role,
        worksFor: { "@id": `${siteConfig.url}/#organization` },
        url: `${siteConfig.url}/about`,
        image: `${siteConfig.url}/eric-appiah.png`,
        sameAs: [siteConfig.social.founderLinkedin],
        alumniOf: degrees.map((degree) => ({
          "@type": "EducationalOrganization",
          name: degree.issuer,
        })),
        award: awards.map((item) => `${item.title} (${item.issuer}, ${item.year})`),
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        publisher: { "@id": `${siteConfig.url}/#organization` },
        inLanguage: "en-GH",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  slug,
}: {
  name: string;
  description: string;
  slug: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${siteConfig.url}/services/${slug}`,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: { "@type": "Country", name: "Ghana" },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ArticleJsonLd({
  title,
  description,
  slug,
  date,
  author,
}: {
  title: string;
  description: string;
  slug: string;
  date: string;
  author: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: date,
    author: { "@type": "Person", name: author, "@id": `${siteConfig.url}/#founder` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    mainEntityOfPage: `${siteConfig.url}/insights/${slug}`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
