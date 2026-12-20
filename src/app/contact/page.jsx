import ProjectBriefForm from "@/components/ProjectBriefForm";
import { contactEmail } from "@/data/site";

export const metadata = { title: "Initiate a project" };

export default function ContactPage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">Initiate a project</p>
          <h1>Bring us the work that must hold up.</h1>
          <p className="lead">
            Send your parameters, data and deadline. A named lead will acknowledge the brief and
            confirm scope before work begins.
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="brief">
            <div>
              <h2>Project brief</h2>
              <p className="intro">
                A precise brief replaces discovery meetings. The more context you give, the faster
                we can quote.
              </p>
              <ProjectBriefForm />
            </div>
            <aside>
              <div className="contact-card">
                <h3>Research enquiries</h3>
                <p>For commissions, partnerships and institutional work.</p>
                <a className="mail" href={`mailto:${contactEmail}`}>
                  {contactEmail}
                </a>
              </div>
              <div className="contact-card mt-4">
                <h3>What happens next</h3>
                <ol className="obj">
                  <li>First contact: a named lead acknowledges your message.</li>
                  <li>Scope and quote: we confirm scope, fixed price and window.</li>
                  <li>Agreement and kickoff: we agree terms and confirm source materials.</li>
                  <li>
                    Assure and deliver: independent review, then delivery with a revision window.
                  </li>
                </ol>
              </div>
              <div className="contact-card mt-4">
                <h3>Safeguards</h3>
                <p>
                  Ethical research practice · Transparent methods · Confidential project handling ·
                  Evidence provenance maintained.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
