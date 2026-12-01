import { siteConfig } from "@/site.config";

export function getPersonSchema() {
  const { identity, contact, seo, socials } = siteConfig;
  return {
    "@type": "Person",
    name: identity.name,
    url: contact.siteUrl,
    jobTitle: identity.title,
    description: seo.defaultDescription,
    image: `${contact.siteUrl}${seo.ogImage}`,
    sameAs: socials.map((s) => s.url),
  };
}

export function getWebsiteSchema() {
  const { identity, contact, seo } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: identity.name,
    url: contact.siteUrl,
    description: seo.defaultDescription,
    author: getPersonSchema(),
  };
}

export function getProfilePageSchema() {
  const { contact } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: contact.siteUrl,
    mainEntity: getPersonSchema(),
  };
}
