import { colorVars, palette } from "@/lib/palette";

const GOLD = "#BD8407";
const BASE_BAR_HEIGHT = 50;
const ARROW_CLEARANCE = 26;

/** Style A: rising bars with a dashed arrow above them. */
function Staircase({ labels, height, rise }) {
  const arrowPoints = labels
    .map((_, index) => {
      const x = ((index + 0.5) / labels.length) * 1000;
      const y = height - (BASE_BAR_HEIGHT + index * rise) - ARROW_CLEARANCE;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="rise">
      <svg viewBox={`0 0 1000 ${height}`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id="step-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0 0L8 4L0 8Z" fill={GOLD} />
          </marker>
        </defs>
        <polyline
          points={arrowPoints}
          fill="none"
          stroke={GOLD}
          strokeWidth="2"
          strokeDasharray="7 6"
          vectorEffect="non-scaling-stroke"
          markerEnd="url(#step-arrow)"
        />
      </svg>
      <div className="bars" style={{ "--n": labels.length }}>
        {labels.map((label, index) => (
          <div
            key={label}
            className="b"
            style={{ "--i": index, "--hs": `${rise}px`, ...colorVars(palette[index]) }}
          >
            {index + 1}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Style B: rising labelled tabs on a baseline arrow. */
function Tabs({ labels, rise }) {
  return (
    <>
      <div className="tabs" style={{ "--n": labels.length }}>
        {labels.map((label, index) => (
          <div
            key={label}
            className="tb"
            style={{ "--i": index, "--hs": `${rise}px`, ...colorVars(palette[index]) }}
          >
            <b>{index + 1}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div className="base" />
    </>
  );
}

/** Style C: a row of chevrons. */
function Chevrons({ labels }) {
  return (
    <div className="chev" style={{ "--n": labels.length }}>
      {labels.map((label, index) => (
        <div key={label} className="cv" style={colorVars(palette[index])}>
          <b>{index + 1}</b>
          {label}
        </div>
      ))}
    </div>
  );
}

const diagrams = { A: Staircase, B: Tabs, C: Chevrons };

/** `rise` is how many pixels each step stands above the previous one. */
export default function StepDiagram({ variant, labels, height, rise }) {
  const Diagram = diagrams[variant];
  return <Diagram labels={labels} height={height} rise={rise} />;
}
