import Link from "next/link";
import CallToAction from "@/components/CallToAction";
import FounderProfile from "@/components/FounderProfile";

export const metadata = { title: "About" };

const commitments = [
  {
    num: "01",
    title: "Evidence before assertion",
    body: "Every conclusion maintains a visible line back to method and source.",
  },
  {
    num: "02",
    title: "Clarity is a discipline",
    body: "Complexity is preserved, then made navigable for the people who must act.",
  },
  {
    num: "03",
    title: "Speed with a standard",
    body: "Momentum comes from systems — not shortcuts, opacity, or compromised review.",
  },
];

const networkNodes = [
  {
    region: "West Africa",
    role: "Field node",
  },
  {
    region: "United Kingdom",
    role: "Research partnerships",
  },
  {
    region: "Canada",
    role: "Research partnerships",
  },
  {
    region: "Australia",
    role: "Research partnerships",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">About Desmosome</p>
          <h1>Exacting work, without the friction.</h1>
          <p className="lead">
            We are a health technology and research studio built to move rigorous intellectual work
            at institutional speed — from first question to defensible evidence.
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <p className="eb">{"01 // Mission & vision"}</p>
          <div className="two">
            <div>
              <h2>Mission</h2>
              <p>
                To make exacting intellectual work move at the pace of modern institutions by
                pairing research method with publication-grade delivery.
              </p>
            </div>
            <div>
              <h2>Vision</h2>
              <p>
                A research culture where clarity, auditability and access reinforce one another, and
                where rigorous evidence is not trapped behind unnecessary friction.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <p className="eb">{"02 // What we believe"}</p>
          <h2>Three commitments sit behind every commission.</h2>
          <p className="intro">
            They are not values on a wall; they are the checks we run before anything is delivered.
          </p>
          <div className="principle-grid">
            {commitments.map((commitment) => (
              <div key={commitment.num} className="principle">
                <span className="num">{commitment.num}</span>
                <h3>{commitment.title}</h3>
                <p>{commitment.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <p className="eb">{"03 // Founder & research lead"}</p>
          <FounderProfile>
            <Link className="lk" href="/leadership">
              Meet the team
            </Link>
          </FounderProfile>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <p className="eb">{"04 // Global footprint"}</p>
          <h2>A research network shaped by place.</h2>
          <div className="node-grid">
            {networkNodes.map((node, index) => (
              <div key={node.region} className={"node" + (index === 0 ? " active" : "")}>
                <b>{node.region}</b>
                <span>{node.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
