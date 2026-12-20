import { Fragment } from "react";

const YEARS = [2026, 2027, 2028, 2029, 2030];
const statusClasses = { active: "bar a", design: "bar", planned: "bar p" };

/** Grid column for a year; the first column holds the row labels. */
const getColumn = (year) => YEARS.indexOf(year) + 2;

/** Gantt chart. Rows: { label, startYear, endYear, status } */
export default function PortfolioTimeline({ rows }) {
  return (
    <>
      <div className="scroll">
        <div className="gantt">
          <span />
          {YEARS.map((year) => (
            <span key={year} className="y">
              {year}
            </span>
          ))}
          {rows.map(({ label, startYear, endYear, status }) => (
            <Fragment key={label}>
              <span className="l">{label}</span>
              <span
                className={statusClasses[status]}
                style={{ gridColumn: `${getColumn(startYear)} / ${getColumn(endYear) + 1}` }}
              />
            </Fragment>
          ))}
        </div>
      </div>
      <div className="legend">
        <span>
          <i className="a" />
          In progress
        </span>
        <span>
          <i />
          In design
        </span>
        <span>
          <i className="p" />
          Planned
        </span>
      </div>
    </>
  );
}
