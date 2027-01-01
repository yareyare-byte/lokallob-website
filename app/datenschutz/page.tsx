import type { Metadata } from "next";
import Link from "next/link";
import { site } from "../../lib/site";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzerklärung der Vorschaltseite von LokalLob: Hosting, E-Mail-Kontakt und Ihre Rechte.",
  alternates: { canonical: `${site.url}/datenschutz/` },
  openGraph: {
    title: "Datenschutz | LokalLob",
    url: `${site.url}/datenschutz/`,
    siteName: site.name,
  },
};

export default function DatenschutzPage() {
  return (
    <article className="legal">
      <div className="wrap legal-wrap">
        <nav className="breadcrumb" aria-label="Brotkrumen">
          <Link href="/">Startseite</Link>
          <span aria-hidden="true">/</span>
          <span>Datenschutzerklärung</span>
        </nav>
        <h1>Datenschutzerklärung</h1>
        <p className="lede">
          Diese Erklärung beschreibt nur, was beim Besuch dieser Vorschaltseite und bei einer E-Mail an
          uns tatsächlich verarbeitet wird.
        </p>

        <h2>Verantwortlicher</h2>
        <p>
          Verantwortlich für die Datenverarbeitung auf dieser Website ist {site.operator}, {site.street},{" "}
          {site.postalCode} {site.city}, {site.country}.
        </p>
        <p>
          E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          Telefon: <a href={site.phoneHref}>{site.phoneDisplay}</a>
        </p>

        <h2>Hosting bei GitHub Pages</h2>
        <p>
          Diese Website wird bei GitHub Pages gehostet. Anbieter ist die GitHub, Inc., USA. Beim Aufruf
          der Seiten verarbeitet GitHub technisch erforderliche Verbindungsdaten, insbesondere die
          IP-Adresse, den Zeitpunkt des Abrufs, die aufgerufene Seite und Angaben zum Browser. GitHub
          speichert die IP-Adresse von Besucherinnen und Besuchern einer GitHub-Pages-Website zu
          Sicherheitszwecken.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt in der
          sicheren und zuverlässigen Auslieferung dieser Website.
        </p>
        <p>
          Dabei können Daten in die USA übermittelt werden. GitHub, Inc. ist nach dem EU-US Data Privacy
          Framework zertifiziert. Weitere Informationen stehen in der{" "}
          <a
            href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
            rel="noopener noreferrer"
          >
            Datenschutzerklärung von GitHub
          </a>
          .
        </p>

        <h2>Keine Cookies, kein Tracking, keine Formulare</h2>
        <p>
          Diese Website setzt keine Cookies. Es gibt kein Tracking und keine Analyse. Es gibt keine
          Formulare. Schriften und Skripte werden mit der Website ausgeliefert und nicht von Google Fonts
          oder anderen externen Servern nachgeladen.
        </p>

        <h2>Kontakt per E-Mail</h2>
        <p>
          Wenn Sie uns an {site.email} schreiben, verarbeiten wir die Angaben aus Ihrer Nachricht nur, um
          sie zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit es um vorvertragliche
          Anfragen geht, sonst Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt in der
          Bearbeitung Ihrer Nachricht.
        </p>
        <p>
          Das E-Mail-Postfach wird bei der STRATO GmbH, Berlin, betrieben. STRATO verarbeitet die
          Postfachdaten als Dienstleister für den Empfang und die Speicherung der E-Mails. Hinweise von
          STRATO:{" "}
          <a href="https://www.strato.de/datenschutz/" rel="noopener noreferrer">
            strato.de/datenschutz
          </a>
          .
        </p>
        <p>
          Es besteht keine gesetzliche Pflicht, uns diese Daten zu geben. Ohne eine erreichbare
          E-Mail-Adresse können wir eine Nachricht nicht beantworten.
        </p>

        <h2>Ihre Rechte</h2>
        <p>Ihnen stehen gegenüber dem Verantwortlichen die folgenden Rechte zu:</p>
        <ul>
          <li>Auskunft über die verarbeiteten Daten, Art. 15 DSGVO</li>
          <li>Berichtigung unrichtiger Daten, Art. 16 DSGVO</li>
          <li>Löschung, Art. 17 DSGVO</li>
          <li>Einschränkung der Verarbeitung, Art. 18 DSGVO</li>
          <li>Datenübertragbarkeit, Art. 20 DSGVO</li>
          <li>Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO, Art. 21 DSGVO</li>
        </ul>
        <p>
          Für Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch oder Datenübertragbarkeit
          genügt eine E-Mail an <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>

        <h2>Beschwerderecht</h2>
        <p>
          Sie haben das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren, Art. 77 DSGVO.
          Für einen in Hessen niedergelassenen Verantwortlichen ist das zum Beispiel:
        </p>
        <address>
          Der Hessische Beauftragte für Datenschutz und Informationsfreiheit
          <br />
          Wilhelmstraße 7
          <br />
          65185 Wiesbaden
          <br />
          <a href="https://datenschutz.hessen.de" rel="noopener noreferrer">
            datenschutz.hessen.de
          </a>
        </address>

        <p>Stand: Januar 2027.</p>
      </div>
    </article>
  );
}
