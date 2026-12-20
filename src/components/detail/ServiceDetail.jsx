import Link from "next/link";
import BarChart from "@/components/charts/BarChart";
import ChartCard from "@/components/charts/ChartCard";
import { briefFormUrl, contactEmail } from "@/data/site";
import { AboutSection, DeliverablesSection, MissionSection, ObjectivesSection } from "./sections";
import StepsSection from "./StepsSection";

export default function ServiceDetail({ service }) {
  const { missionChart, effortChart, deliverablesChart } = service;

  return (
    <div className="subpage">
      <section className="hero">
        <div className="wrap hg">
          <div>
            <p className="bc2">
              <Link href="/services">All services</Link> / Service {service.number}
            </p>
            <span className="badge">{service.stage}</span>
            <h1>{service.title}</h1>
            <p className="lead">{service.tagline}</p>
          </div>
          <aside className="panel">
            <h4>Typical turnaround</h4>
            <div className="big">{service.turnaround}</div>
            <a className="btn g" href={briefFormUrl}>
              Start a brief
            </a>
          </aside>
        </div>
      </section>

      <AboutSection about={service.about} />

      <MissionSection mission={service.mission}>
        <ChartCard chart={missionChart}>
          <BarChart rows={missionChart.rows} unit="percent" />
        </ChartCard>
      </MissionSection>

      <ObjectivesSection objectives={service.objectives}>
        <ChartCard chart={effortChart}>
          <BarChart rows={effortChart.rows} unit="percent" />
        </ChartCard>
      </ObjectivesSection>

      <DeliverablesSection
        headings={service.deliverableHeadings}
        deliverables={service.deliverables}
        expectedImpact={service.expectedImpact}
      >
        <ChartCard chart={deliverablesChart}>
          <BarChart
            rows={deliverablesChart.rows}
            unit="days"
            footnote={deliverablesChart.footnote}
          />
        </ChartCard>
      </DeliverablesSection>

      <StepsSection
        title="How we carry out this work"
        intro="From first contact to delivery, each step and the reason behind it."
        steps={service.steps}
        variant={service.stepStyle}
        noteLabel="Why it matters"
      />

      <section className="close">
        <div className="wrap">
          <h2>Start your brief.</h2>
          <p>Send your parameters, data and deadline. We handle the rest.</p>
          <a className="btn g" href={briefFormUrl}>
            Submit a project brief
          </a>
          <a className="btn" href={`mailto:${contactEmail}`}>
            Partner with us
          </a>
        </div>
      </section>
    </div>
  );
}
