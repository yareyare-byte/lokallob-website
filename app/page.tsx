import { site } from "../lib/site";

export default function Page() {
  return (
    <section className="coming-soon">
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap coming-card">
        <p className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="36" height="36">
              <rect width="32" height="32" rx="9" fill="#2563eb" />
              <path d="M9 22.2V9.8h3.2v9.3h7.6v3.1H9z" fill="#ffffff" />
              <path d="M20.2 9.8h2.8v3.1h-2.8z" fill="#bfdbfe" />
            </svg>
          </span>
          <span>LokalLob</span>
        </p>
        <h1>Bald verfügbar</h1>
        <p className="lede">
          LokalLob kümmert sich um Ihre Google-Bewertungen und Ihr Google-Unternehmensprofil, damit Sie sich auf Ihre Kunden konzentrieren können. Für Restaurants, Friseure, Werkstätten, Studios und jeden anderen lokalen Betrieb.
        </p>
        <p className="contact-line">
          Kontakt: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </section>
  );
}
