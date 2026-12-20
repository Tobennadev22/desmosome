import Link from "next/link";

export const metadata = { title: { absolute: "Page not found | Desmosome" } };

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap">
        <p className="eb">404</p>
        <h1>That page is not in the record.</h1>
        <p className="lead">The link may be out of date, or the page may have moved.</p>
        <p>
          <Link className="btn p" href="/">
            Back to home
          </Link>
          <Link className="btn" href="/contact">
            Start a brief
          </Link>
        </p>
      </div>
    </section>
  );
}
