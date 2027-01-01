import type { Metadata } from "next";
import Link from "next/link";
import { site } from "../../lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: `Impressum von LokalLob gemäß § 5 DDG. ${site.operator}, ${site.street}, ${site.postalCode} ${site.city}.`,
  alternates: { canonical: `${site.url}/impressum/` },
  openGraph: {
    title: "Impressum | LokalLob",
    url: `${site.url}/impressum/`,
    siteName: site.name,
  },
};

export default function ImpressumPage() {
  return (
    <article className="legal">
      <div className="wrap legal-wrap">
        <nav className="breadcrumb" aria-label="Brotkrumen">
          <Link href="/">Startseite</Link>
          <span aria-hidden="true">/</span>
          <span>Impressum</span>
        </nav>
        <h1>Impressum</h1>
        <p className="lede">Angaben gemäß § 5 DDG.</p>

        <h2>Anbieter</h2>
        <address>
          {site.operator}
          <br />
          {site.street}
          <br />
          {site.postalCode} {site.city}
          <br />
          {site.country}
        </address>
        <p>
          E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          Telefon: <a href={site.phoneHref}>{site.phoneDisplay}</a>
        </p>
      </div>
    </article>
  );
}
