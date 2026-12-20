import Link from "next/link";

export default function CallToAction({
  title = "The next question matters.",
  text = "Bring us the work that must hold up.",
  primaryHref = "/contact",
  primaryLabel = "Commission a project",
  secondaryHref = "/partners",
  secondaryLabel = "Partner with us",
}) {
  return (
    <section className="close">
      <div className="wrap">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link className="btn p" href={primaryHref}>
          {primaryLabel}
        </Link>
        <Link className="btn" href={secondaryHref}>
          {secondaryLabel}
        </Link>
      </div>
    </section>
  );
}
