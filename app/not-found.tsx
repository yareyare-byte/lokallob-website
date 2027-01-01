import Link from "next/link";

export default function NotFound() {
  return (
    <article className="legal">
      <div className="wrap legal-wrap">
        <p className="status">404</p>
        <h1>Diese Seite gibt es nicht.</h1>
        <p className="lede">Zurück zur Startseite von LokalLob.</p>
        <p>
          <Link className="button" href="/">
            Zur Startseite
          </Link>
        </p>
      </div>
    </article>
  );
}
