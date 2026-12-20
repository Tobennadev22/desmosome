/** Sections shared by the service and impact project detail pages. */

export function Section({ children }) {
  return (
    <section className="sec">
      <div className="wrap">{children}</div>
    </section>
  );
}

export function AboutSection({ about: [intro, ...notes] }) {
  return (
    <Section>
      <div className="two">
        <div>
          <h2>About</h2>
          <p className="l2">{intro}</p>
        </div>
        <div className="note" style={{ marginTop: 44 }}>
          {notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** `children` is the mission chart. */
export function MissionSection({ mission: [statement, explanation], children }) {
  return (
    <Section>
      <div className="two">
        <div>
          <p className="eb">Mission</p>
          <p className="ms">{statement}</p>
        </div>
        <div style={{ paddingTop: 34 }}>
          {explanation && (
            <p className="l2" style={{ fontSize: 18, color: "var(--muted)" }}>
              {explanation}
            </p>
          )}
        </div>
      </div>
      {children}
    </Section>
  );
}

/** `children` is the effort chart. */
export function ObjectivesSection({ objectives, children }) {
  return (
    <Section>
      <h2>Objectives</h2>
      <div className="og">
        {objectives.map(({ title, description }, index) => (
          <div key={title} className="oc">
            <div className="n">{index + 1}</div>
            <p>
              {description ? (
                <>
                  <b>{title}</b> {description}
                </>
              ) : (
                title
              )}
            </p>
          </div>
        ))}
      </div>
      {children}
    </Section>
  );
}

/** `children` is the deliverables chart. */
export function DeliverablesSection({ headings, deliverables, expectedImpact, children }) {
  return (
    <Section>
      <h2>Deliverables and expected impact</h2>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              {headings.map((heading) => (
                <th key={heading}>{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {deliverables.map((cells) => (
              <tr key={cells[0]}>
                {cells.map((cell, index) => (
                  <td key={headings[index]}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ height: 30 }} />
      {children}
      <div className="imp">
        <b>Expected impact (to be measured).</b> {expectedImpact}
      </div>
    </Section>
  );
}
