import CallToAction from "@/components/CallToAction";
import FounderProfile from "@/components/FounderProfile";
import { team } from "@/data/team";

export const metadata = { title: "Leadership & Researchers" };

export default function LeadershipPage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">{"12 // Leadership & Researchers"}</p>
          <h1>The people behind the evidence.</h1>
          <p className="lead">
            A founding research lead and a bench of specialists in statistics, computational
            biology, evidence synthesis, health economics and visual communication.
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <p className="eb">Founder & research lead</p>
          <FounderProfile />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <p className="eb">The team</p>
          <h2>The researchers and editors behind the work.</h2>
          <p className="intro">
            Specialists who own a stage of the rigor protocol, not a slide in a pitch deck.
          </p>
          <div className="team-grid">
            {team.map((member) => (
              <div key={member.name} className="team-card">
                <h3>{member.name}</h3>
                <span className="role">{member.role}</span>
                <p>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
