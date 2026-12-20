import CallToAction from "@/components/CallToAction";

export const metadata = { title: "Journal" };

const articles = [
  {
    category: "Methods",
    title: "Designing a sensitivity analysis people can actually read",
  },
  {
    category: "Policy",
    title: "Building safety after compliance: the accountability layer",
  },
  {
    category: "Field notes",
    title: "What West African health systems teach us about research velocity",
  },
];

export default function JournalPage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">{"11 // The Journal"}</p>
          <h1>Notes from the evidence desk.</h1>
          <p className="lead">
            Field notes, method explainers and policy dispatches from the work behind the work.
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <p className="eb">Featured inquiry · Population health</p>
          <div className="feature">
            <div>
              <h2>Why implementation evidence fails at the moment of decision</h2>
              <p>
                A field note on the hidden distance between a technically sound finding and an
                institution's ability to act on it.
              </p>
              <a className="lk" href="#top">
                Read the abstract
              </a>
            </div>
            <div className="note">
              <p className="mb-0">
                <b>Editorial note.</b> The gap is rarely analytical. It is usually a mismatch
                between the shape of the evidence and the shape of the decision. This dispatch looks
                at how to close it.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <p className="eb">Latest</p>
          <h2>From the editorial desk.</h2>
          <ul className="article-list">
            {articles.map(({ category, title }) => (
              <li key={title}>
                <span className="tag">{category}</span>
                <div>
                  <h3>{title}</h3>
                </div>
                <span className="meta">6 min read · Editorial desk</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
