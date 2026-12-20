import Link from "next/link";
import CallToAction from "@/components/CallToAction";
import ImpactExplorer from "@/components/impact/ImpactExplorer";
import PortfolioTimeline from "@/components/impact/PortfolioTimeline";
import StatusBadge from "@/components/impact/StatusBadge";
import { impactProjects } from "@/data/impactProjects";

export const metadata = { title: "Impact" };

const r2iStages = [
  {
    title: "Field research",
    body: "Community meetings, interviews and questionnaires identify root causes before any solution is proposed.",
  },
  {
    title: "Analytical synthesis",
    body: "Data becomes models, manuscripts, briefs and clear visuals, traceable to source.",
  },
  {
    title: "Implementation",
    body: "Findings return to communities, institutions and funders who can act on them.",
  },
];

const [foodSystems, climate, fellowship] = impactProjects;

const timelineRows = [
  { label: foodSystems.title, startYear: 2026, endYear: 2030, status: "active" },
  { label: climate.title, startYear: 2027, endYear: 2030, status: "design" },
  { label: fellowship.title, startYear: 2027, endYear: 2030, status: "planned" },
];

export default function ImpactsPage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Research that travels to implementation.</h1>
          <p className="lead">
            Our research-to-impact (R2I) model runs three projects around Abuja’s food, climate and
            learning needs. One is under way and two are being designed.
          </p>
        </div>
      </section>
      <ImpactExplorer />
      <section className="sec">
        <div className="wrap">
          <h2>How R2I works</h2>
          <p className="intro">
            Every project follows the same three stages, delivered by Desmosome’s own service lines.
          </p>
          <div className="cols" style={{ "--n": r2iStages.length }}>
            {r2iStages.map((stage) => (
              <div key={stage.title} className="col">
                <h4>{stage.title}</h4>
                <p>{stage.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2>Our projects</h2>
          <p className="intro">Partnerships (SDG 17) run through all three.</p>
          <div className="cards">
            {impactProjects.map((project) => (
              <div key={project.slug} className="card">
                <StatusBadge project={project} style={{ alignSelf: "flex-start" }} />
                <h3>{project.title}</h3>
                <p>{project.tagline}</p>
                <div className="chips">
                  {project.goals.map((goal) => (
                    <span key={goal.number} className="chip">
                      <b>{goal.number}</b>
                      {goal.name}
                    </span>
                  ))}
                </div>
                <Link className="go" href={`/impacts/${project.slug}`}>
                  View project
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2>Portfolio timeline</h2>
          <p className="intro">Later stages depend on funding and partners.</p>
          <PortfolioTimeline rows={timelineRows} />
        </div>
      </section>
      <CallToAction
        title="Partner with us on implementation."
        text="If you work with farming communities, food systems, climate adaptation or youth research in Nigeria, we would like to hear from you."
        primaryHref="/partners"
        primaryLabel="Partner with us"
        secondaryHref="/contact"
        secondaryLabel="Commission a project"
      />
    </>
  );
}
