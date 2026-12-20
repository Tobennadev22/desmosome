import CallToAction from "@/components/CallToAction";

export const metadata = { title: "Repository & Reports" };

const protocolStages = [
  {
    number: "01",
    name: "Frame",
    description: "Define the decision, claim boundary, audience and evidence threshold.",
  },
  {
    number: "02",
    name: "Interrogate",
    description: "Search, model, test, triangulate and document every material choice.",
  },
  {
    number: "03",
    name: "Construct",
    description: "Translate the evidence into a coherent artifact without flattening nuance.",
  },
  {
    number: "04",
    name: "Assure",
    description: "Independent review, compliance checks, source audit and controlled release.",
  },
];

const workSamples = [
  {
    category: "R / Model",
    number: "01",
    title: "Biostatistical model",
    details: "Reproducible analysis · Annotated code",
  },
  {
    category: "Synthesis",
    number: "02",
    title: "Scoping review matrix",
    details: "Evidence mapping · PRISMA aligned",
  },
  {
    category: "Operations",
    number: "03",
    title: "High-impact SOP",
    details: "Controlled document · Audit ready",
  },
  {
    category: "Policy",
    number: "04",
    title: "Executive policy brief",
    details: "Decision design · 12 pages",
  },
];

const reports = [
  {
    category: "Built environment / 2026",
    title: "From Compliance to Confidence",
    summary: "A policy framework for evidence-led building safety governance after Grenfell.",
  },
  {
    category: "Climate health / 2026",
    title: "The WUI Is a Health System",
    summary:
      "Reframing wildfire adaptation through infrastructure, population health and spatial equity.",
  },
  {
    category: "Research practice / 2025",
    title: "The Accountable Manuscript",
    summary: "A field guide to audit-ready evidence synthesis and publication workflows.",
  },
];

export default function RepositoryPage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">{"R1 // The Rigor Protocol"}</p>
          <h1>A certified path from question to authority.</h1>
          <p className="lead">
            Four controlled stages sit behind every deliverable. Each one leaves a record that can
            be inspected, rerun and defended.
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <p className="eb">{"01 // The protocol"}</p>
          <div className="protocol">
            {protocolStages.map(({ number, name, description }) => (
              <div key={number} className="step">
                <span className="num">{number}</span>
                <b>{name}</b>
                <p>{description}</p>
              </div>
            ))}
          </div>
          <p className="note mt-4">
            Every assumption is interrogated before it reaches an audience — this is what
            “Interrogate” looks like in practice.
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <p className="eb">{"R2 // Work repository"}</p>
          <h2>Inside the work.</h2>
          <p className="intro">
            Preview the systems behind the final deliverable. Representative structures shown;
            client work remains confidential.
          </p>
          <div className="repo-grid four">
            {workSamples.map(({ category, number, title, details }) => (
              <div key={number} className="repo-card">
                <span className="tag">{category}</span>
                <span className="idx">{number}</span>
                <h3>{title}</h3>
                <p className="sub">{details}</p>
                <a className="lk" href="#top">
                  Open preview
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <p className="eb">{"R3 // Open reports"}</p>
          <h2>White papers and policy briefs, open for preview.</h2>
          <p className="intro">
            Every report is retained; nothing is published without a controlled record behind it.
          </p>
          <ul className="report-list">
            {reports.map(({ category, title, summary }) => (
              <li key={title}>
                <span className="tag">{category}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{summary}</p>
                </div>
                <a className="lk" href="#top">
                  Preview report
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
