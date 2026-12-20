import CallToAction from "@/components/CallToAction";
import { testimonials } from "@/data/testimonials";

export const metadata = { title: "Testimonials" };

export default function TestimonialsPage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">{"09 // Peer Testimonials"}</p>
          <h1>What the work earns, in their own words.</h1>
          <p className="lead">
            Scholars, clinicians and institutional leaders on what rigorous delivery changed for
            them.
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="quote-wall">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.name} className="quote">
                <blockquote>“{testimonial.quote}”</blockquote>
                <figcaption className="who">
                  {testimonial.name}
                  <span>{testimonial.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
