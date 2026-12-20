import CallToAction from "@/components/CallToAction";
export default function LegalPage({ page }) {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">Desmosome / {page.title}</p>
          <h1>{page.title}</h1>
          <p className="lead">{page.lead}</p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          {page.sections.map(({ heading, body }) => (
            <div key={heading} className="legal-block">
              <h2>{heading}</h2>
              <p>{body}</p>
            </div>
          ))}
          <p className="note mt-4">
            This page is a plain-language summary, not legal advice. Last updated 2026.
          </p>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
