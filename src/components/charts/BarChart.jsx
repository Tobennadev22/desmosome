import Icon from "@/components/Icon";
import { splitObjectiveLabel } from "@/lib/chartLabels";
import { getIconPath } from "@/lib/icons";
import { colorVars, palette } from "@/lib/palette";
import PercentDots from "./PercentDots";

const MAX_BAR_HEIGHT = 190;
const MIN_BAR_HEIGHT = 36;
const DAYS_PER_WEEK = 5;

function DaySquares({ value }) {
  return (
    <div className="dsq" title={`${value} business days`}>
      {Array.from({ length: value }, (_, index) => (
        <i key={index} />
      ))}
    </div>
  );
}

function describeDays(days) {
  if (days < DAYS_PER_WEEK) return "Under a working week";
  const weeks = Math.round((days / DAYS_PER_WEEK) * 10) / 10;
  return `About ${weeks} working week${weeks === 1 ? "" : "s"}`;
}

/** Vertical bars. `unit` is "percent" or "days". */
export default function BarChart({ rows, unit, footnote }) {
  const isDays = unit === "days";
  const maxValue = Math.max(...rows.map((row) => row.value));

  return (
    <>
      <div className="vc" style={{ "--n": rows.length }}>
        {rows.map(({ label, value, description }, index) => {
          const { prefix, name } = splitObjectiveLabel(label);
          const barHeight = Math.max(MIN_BAR_HEIGHT, (value / maxValue) * MAX_BAR_HEIGHT);

          return (
            <div key={label} className="vcol" style={colorVars(palette[index])}>
              <div className="plot">
                <div className="val">
                  {value}
                  <small>{isDays ? " days" : "%"}</small>
                </div>
                <span className="md">
                  <Icon path={getIconPath(label, index)} />
                </span>
                <div className="vb2" style={{ height: `${barHeight}px` }}>
                  <i />
                </div>
              </div>
              <div className="lab">
                {prefix && <em>{prefix}</em>}
                <b>{name}</b>
              </div>
              <div className="dcard">
                {isDays ? <DaySquares value={value} /> : <PercentDots value={value} />}
                <p>{description || describeDays(value)}</p>
              </div>
            </div>
          );
        })}
      </div>
      {footnote && <p className="fn">{footnote}</p>}
    </>
  );
}
