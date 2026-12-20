import Link from "next/link";
import CallToAction from "@/components/CallToAction";
import WheelWithList from "@/components/charts/WheelWithList";
import StatusBadge from "@/components/impact/StatusBadge";
import ServiceTiles from "@/components/services/ServiceTiles";
import { pageSections } from "@/data/homeSections";
import { impactProjects } from "@/data/impactProjects";

export const metadata = {
  title: { absolute: "Health Technology & Research | Desmosome" },
};

const principles = [
  {
    title: "Evidence before assertion",
    body: "Every conclusion keeps a visible line back to method and source.",
  },
  {
    title: "Clarity is a discipline",
    body: "Complexity is preserved, then made navigable for the people who must act.",
  },
  {
    title: "Speed with a standard",
    body: "Momentum comes from systems, not shortcuts, opacity or compromised review.",
  },
];

const audiences = [
  {
    title: "Scholars & PhDs",
    body: "Theses, methods, publication systems and scholarly positioning.",
  },
  {
    title: "Clinicians & medical researchers",
    body: "Clinical evidence, synthesis, modeling and manuscript development.",
  },
  {
    title: "Policy leads & executives",
    body: "Decision briefs, governance frameworks and institutional evidence.",
  },
  {
    title: "Thought leaders",
    body: "Research-led platforms, books, essays and public intellectual work.",
  },
];

const regions = [
  {
    title: "United Kingdom",
    body: "Clinical researchers and consultants we support with manuscripts, scoping reviews and empirical models.",
  },
  {
    title: "United States",
    body: "Academics and health-sector authors preparing journal submissions, evidence reviews and policy briefs.",
  },
  {
    title: "Canada",
    body: "Public health organisations and researchers who need evidence reports that show their impact.",
  },
];

const impactStages = [
  {
    title: "Field research",
    body: "Community meetings, interviews and questionnaires surface the root causes.",
  },
  {
    title: "Analytical synthesis",
    body: "Data becomes models, manuscripts, briefs and clear visuals.",
  },
  {
    title: "Implementation",
    body: "Findings return to the communities, institutions and funders who can act.",
  },
];

const deliveryWindows = [
  {
    stage: "Scoping",
    target: "24 to 48 hours",
    agency: "5 to 10 days",
  },
  {
    stage: "Evidence synthesis",
    target: "3 to 5 days",
    agency: "3 to 6 weeks",
  },
  {
    stage: "Manuscript cycle",
    target: "7 to 10 days",
    agency: "4 to 8 weeks",
  },
  {
    stage: "Quality ownership",
    target: "Named accountable lead",
    agency: "Diffuse handoffs",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero hero-v2">
        <div className="wrap hero-grid">
          <div>
            <h1>Where intellectual work finds its authority.</h1>
            <p className="lead">
              Desmosome turns complex questions into defensible research, publication-ready evidence
              and institutional influence, without surrendering rigor to speed.
            </p>
            <p className="r2i-note">
              Our research-to-impact (R2I) model carries that evidence from the field to
              implementation, so findings change decisions as well as reading lists.
            </p>
            <p>
              <Link className="btn p" href="/contact">
                Commission a project
              </Link>
              <a className="btn" href="#impact">
                See our impact work
              </a>
            </p>
          </div>
          <aside className="panel" aria-label="Delivery standards">
            <h3>Delivery standards</h3>
            <dl>
              <dt>Rapid response</dt>
              <dd>3 to 5 days</dd>
              <dt>Full manuscripts</dt>
              <dd>7 to 10 days</dd>
              <dt>Accountability</dt>
              <dd>One named lead</dd>
            </dl>
            <p>Windows vary with project complexity and source readiness.</p>
          </aside>
        </div>
      </section>
      <div className="wrap band" id="map">
        <WheelWithList
          items={pageSections}
          label="Rotating map of this page: six numbered sections"
          centerText="Desmosome"
        />
      </div>
      <section className="sec" id="engine">
        <div className="wrap engine">
          <div>
            <p className="eb">The engine</p>
            <h2>Research is not content. It is infrastructure for better decisions.</h2>
            <p className="muted">
              Our mission is to make exacting intellectual work move at the pace of modern
              institutions.
            </p>
          </div>
          <div>
            {principles.map((principle) => (
              <div key={principle.title} className="pr">
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec" id="who">
        <div className="wrap">
          <h2>Who we serve</h2>
          <p className="intro">Exacting minds doing consequential work.</p>
          <div className="who-grid">
            {audiences.map((audience) => (
              <div key={audience.title}>
                <h3>{audience.title}</h3>
                <p>{audience.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec" id="global">
        <div className="wrap">
          <p className="eb">Global footprint</p>
          <h2>A research network shaped by place.</h2>
          <p className="intro">
            We are grounded in West Africa’s health and food systems and serve scholars and
            institutions internationally. Local fieldwork keeps our evidence honest, and
            international standards keep it publishable.
          </p>
          <div className="node-card">
            <div>
              <span className="badge prog">Active field node</span>
              <h3>West Africa</h3>
            </div>
            <div>
              <p>
                Applied epidemiology, implementation research and locally grounded evidence
                translation across fast-moving health systems.
              </p>
              <p>Current fieldwork: the Abuja food systems pilot.</p>
            </div>
          </div>
          <div className="regs">
            {regions.map((region) => (
              <div key={region.title} className="reg">
                <small>Collaboration region</small>
                <h3>{region.title}</h3>
                <p>{region.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec" id="services">
        <div className="wrap">
          <h2>Services</h2>
          <p className="intro">
            Five service lines, each mapped to a stage of the R2I model. Select Start a brief to
            open that service and see how we run it.
          </p>
          <ServiceTiles />
        </div>
      </section>
      <section className="sec impact-band" id="impact">
        <div className="wrap impact-grid">
          <div>
            <p className="eb">Impact</p>
            <h2>From evidence to implementation.</h2>
            <p className="muted impact-lead">
              Every impact project follows the same loop, delivered by our own service lines.
            </p>
            <ol className="steps">
              {impactStages.map((stage) => (
                <li key={stage.title}>
                  <h3>{stage.title}</h3>
                  <p>{stage.body}</p>
                </li>
              ))}
            </ol>
            <Link className="btn" href="/impacts">
              Read about R2I
            </Link>
          </div>
          <div>
            {impactProjects.map((project, index) => (
              <div key={project.slug} className={index === 0 ? "pj big" : "pj"}>
                <StatusBadge project={project} />
                <h3>{project.title}</h3>
                <p>{project.tagline}</p>
                {project.homeNote && <p>{project.homeNote}</p>}
                <Link className="lk" href={`/impacts/${project.slug}`}>
                  {project.linkLabel}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec" id="speed">
        <div className="wrap">
          <h2>Time should sharpen the standard, not erode it.</h2>
          <p className="intro">Our target delivery windows compared with typical agency cycles.</p>
          <div className="scroll">
            <table className="speed-table">
              <thead>
                <tr>
                  <th>Stage</th>
                  <th>Desmosome target</th>
                  <th>Typical agency</th>
                </tr>
              </thead>
              <tbody>
                {deliveryWindows.map((row) => (
                  <tr key={row.stage}>
                    <td>{row.stage}</td>
                    <td className="target">{row.target}</td>
                    <td className="agency">{row.agency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fine">
            Targets depend on project scope and how ready the source material is. Your project brief
            confirms the window for your work.
          </p>
        </div>
      </section>
      <div id="start">
        <CallToAction
          title="Bring us the work that must hold up."
          text="Send your parameters, data and deadline. We handle the rest and deliver polished results to your inbox."
          primaryLabel="Commission a project"
          secondaryLabel="Partner with us"
        />
      </div>
    </>
  );
}
