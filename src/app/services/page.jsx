import CallToAction from "@/components/CallToAction";
import WheelWithList from "@/components/charts/WheelWithList";
import ProjectSteps from "@/components/services/ProjectSteps";
import ServiceTiles from "@/components/services/ServiceTiles";
import { services } from "@/data/services";

export const metadata = { title: "Services" };

const wheelItems = services.map(({ slug, title, tagline, icon }) => ({
  id: slug,
  title,
  description: tagline,
  href: `/services/${slug}`,
  icon,
}));

const promises = [
  { title: "A named lead", body: "One accountable person from first contact." },
  { title: "A fixed quote", body: "Scope, price and window agreed up front." },
  { title: "Quality review", body: "Independent checks before delivery." },
  { title: "Confidential handling", body: "Your data and drafts stay private." },
];

export default function ServicesPage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">{"03 // Service categories"}</p>
          <h1>Five categories. Every deliverable mapped underneath.</h1>
          <p className="lead">
            Select a number on the wheel to see exactly how we run that service, from first contact
            to delivery.
          </p>
        </div>
      </section>
      <div className="wrap band">
        <WheelWithList
          items={wheelItems}
          label="Rotating map of the five service lines"
          centerText="Services"
        />
      </div>
      <section className="sec">
        <div className="wrap">
          <h2>Our service lines</h2>
          <p className="intro">
            Each is mapped to a stage of the R2I model. Start a brief to open its page.
          </p>
          <ServiceTiles showTurnaround />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2>How every project runs</h2>
          <p className="intro">
            Seven steps sit behind every service, with two specialist steps in the middle.
          </p>
          <ProjectSteps />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2>Included in every service</h2>
          <div className="prac">
            {promises.map((promise) => (
              <div key={promise.title}>
                <b>{promise.title}</b>
                <span>{promise.body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CallToAction
        title="Ready to start?"
        text="Send your parameters, data and deadline. We handle the rest."
        primaryLabel="Submit a project brief"
        secondaryLabel="Partner with us"
      />
    </>
  );
}
