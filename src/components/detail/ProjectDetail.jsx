import Link from "next/link";
import ChartCard from "@/components/charts/ChartCard";
import RingChart from "@/components/charts/RingChart";
import { contactEmail } from "@/data/site";
import {
  AboutSection,
  DeliverablesSection,
  MissionSection,
  ObjectivesSection,
  Section,
} from "./sections";
import StepsSection from "./StepsSection";

const statusBadgeClasses = {
  "In progress": "badge",
  "In design": "badge o",
  Planned: "badge p",
};

export default function ProjectDetail({ project }) {
  const { missionChart, effortChart, deliverablesChart } = project;

  return (
    <div className="subpage">
      <section className="hero">
        <div className="wrap hg">
          <div>
            <p className="bc2">
              <Link href="/impacts">All impact projects</Link> / Project {project.number}
            </p>
            <span className={statusBadgeClasses[project.status]}>{project.status}</span>
            <h1>{project.title}</h1>
            <p className="lead">{project.tagline}</p>
          </div>
          <aside className="panel">
            <h4>Goals served</h4>
            {project.goals.map((goal) => (
              <div key={goal.number} className="sg">
                <b>{goal.number}</b>
                <span>{goal.name}</span>
              </div>
            ))}
          </aside>
        </div>
      </section>

      <AboutSection about={project.about} />

      <MissionSection mission={project.mission}>
        <ChartCard chart={missionChart}>
          <RingChart rows={missionChart.rows} title="Indicative" subtitle="share of effort" />
        </ChartCard>
      </MissionSection>

      <ObjectivesSection objectives={project.objectives}>
        <ChartCard chart={effortChart}>
          <RingChart rows={effortChart.rows} title="Indicative" subtitle="share of effort" />
        </ChartCard>
      </ObjectivesSection>

      <DeliverablesSection
        headings={project.deliverableHeadings}
        deliverables={project.deliverables}
        expectedImpact={project.expectedImpact}
      >
        <ChartCard chart={deliverablesChart}>
          <RingChart rows={deliverablesChart.rows} title="By count" subtitle="of deliverables" />
        </ChartCard>
      </DeliverablesSection>

      <StepsSection
        title="Timeline"
        intro="Dates beyond the current stage are plans, not commitments."
        steps={project.steps}
        variant={project.stepStyle}
        noteLabel="When"
      />

      <Section>
        <h2>Safeguards</h2>
        <p className="note" style={{ maxWidth: "70ch" }}>
          {project.safeguards}
        </p>
      </Section>

      <section className="close">
        <div className="wrap">
          <h2>Help us take this further.</h2>
          <p>We are seeking funding and implementation partners for this project.</p>
          <a className="btn g" href={`mailto:${contactEmail}`}>
            Partner with us
          </a>
          <Link className="btn" href="/impacts">
            All impact projects
          </Link>
        </div>
      </section>
    </div>
  );
}
