import Icon from "@/components/Icon";
import { splitObjectiveLabel } from "@/lib/chartLabels";
import { pointOnCircle } from "@/lib/geometry";
import { getIconPath } from "@/lib/icons";
import { palette } from "@/lib/palette";
import PercentDots from "./PercentDots";

const GOLD = "#BD8407";
const RING_RADIUS = 150;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;
const SLICE_GAP = 3;

/** Angle in degrees for a percentage around the ring, starting at the top. */
const percentToAngle = (percent) => percent * 3.6 - 90;

/** One tick outside the ring for each percentage point of the slice. */
function Ticks({ start, value, color }) {
  return Array.from({ length: value }, (_, index) => {
    const angle = percentToAngle(start + index + 0.5);
    const inner = pointOnCircle(184, angle);
    const outer = pointOnCircle(197, angle);
    return (
      <line
        key={index}
        x1={inner.x}
        y1={inner.y}
        x2={outer.x}
        y2={outer.y}
        stroke={color}
        strokeWidth="2.4"
      />
    );
  });
}

function RingSlice({ start, value, color }) {
  const length = (value / 100) * RING_LENGTH - SLICE_GAP;
  const offset = (start / 100) * RING_LENGTH + SLICE_GAP / 2;
  const marker = pointOnCircle(118, percentToAngle(start));

  return (
    <>
      <circle
        cx="200"
        cy="200"
        r={RING_RADIUS}
        fill="none"
        stroke={color}
        strokeWidth="44"
        strokeDasharray={`${length} ${RING_LENGTH}`}
        strokeDashoffset={-offset}
        transform="rotate(-90 200 200)"
      />
      <circle cx={marker.x} cy={marker.y} r="3.5" fill={GOLD} />
    </>
  );
}

function SliceIcon({ middle, color, icon }) {
  const { x, y } = pointOnCircle(RING_RADIUS, percentToAngle(middle));

  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="18" fill="var(--bg)" stroke={color} strokeWidth="3" />
      <g
        transform="translate(-9 -9) scale(.75)"
        fill="none"
        stroke="var(--fg)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={icon} />
      </g>
    </g>
  );
}

function SliceValue({ middle, value }) {
  const { x, y } = pointOnCircle(218, percentToAngle(middle));

  return (
    <text className="pc" x={x} y={y} textAnchor="middle" dominantBaseline="central">
      {`${value}%`}
    </text>
  );
}

function SliceCard({ label, value, description, color, icon }) {
  const { prefix, name } = splitObjectiveLabel(label);

  return (
    <div className="lcd" style={{ "--c": color.background }}>
      <div className="lt">
        <span className="md2" style={{ background: color.background, color: color.text }}>
          <Icon path={icon} size={22} color={color.text} />
        </span>
        <b>
          {value}
          <small>%</small>
        </b>
      </div>
      {prefix && <em>{prefix}</em>}
      <h4>{name}</h4>
      <p>{description}</p>
      <PercentDots value={value} />
    </div>
  );
}

/** Ring chart of percentages with a detail card for each slice. */
export default function RingChart({ rows, title, subtitle }) {
  const slices = rows.map((row, index) => {
    const start = rows.slice(0, index).reduce((total, { value }) => total + value, 0);
    return {
      ...row,
      start,
      middle: start + row.value / 2,
      color: palette[index],
      icon: getIconPath(row.label, index),
    };
  });

  return (
    <div className="rg">
      <div>
        <svg viewBox="-34 -34 468 468" role="img" aria-label="Concentric ring chart">
          {slices.map(({ label, start, value, color }) => (
            <Ticks key={label} start={start} value={value} color={color.background} />
          ))}
          {slices.map(({ label, start, value, color }) => (
            <RingSlice key={label} start={start} value={value} color={color.background} />
          ))}
          <circle
            className="orb"
            cx="200"
            cy="200"
            r="118"
            fill="none"
            stroke={GOLD}
            strokeWidth="1.5"
            strokeDasharray="2 7"
          />
          <circle cx="200" cy="200" r="104" fill="none" stroke="var(--rule)" strokeWidth="1.5" />
          <circle cx="200" cy="200" r="96" fill="var(--soft)" />
          {slices.map(({ label, middle, color, icon }) => (
            <SliceIcon key={label} middle={middle} color={color.background} icon={icon} />
          ))}
          {slices.map(({ label, middle, value }) => (
            <SliceValue key={label} middle={middle} value={value} />
          ))}
          <text className="ct" x="200" y="196" textAnchor="middle">
            {title}
          </text>
          <text className="cs2" x="200" y="218" textAnchor="middle">
            {subtitle}
          </text>
        </svg>
      </div>
      <div className="lc">
        {slices.map((slice) => (
          <SliceCard key={slice.label} {...slice} />
        ))}
      </div>
    </div>
  );
}
