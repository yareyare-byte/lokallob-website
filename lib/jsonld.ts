import { description, logoUrl, site } from "./site";

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: site.name,
      alternateName: site.domain,
      url: `${site.url}/`,
      description,
    },
    {
      "@type": "Organization",
      name: site.name,
      url: `${site.url}/`,
      logo: logoUrl,
      email: site.email,
    },
  ],
};
