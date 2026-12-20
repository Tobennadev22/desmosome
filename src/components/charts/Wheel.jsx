import { pointOnCircle, ringSlicePath } from "@/lib/geometry";
import { palette } from "@/lib/palette";

const GAP_DEGREES = 1;

/** Rotating ring of numbered slices, one per item ({ id, icon }). */
export default function Wheel({ items, label, centerText, activeIndex, onActiveChange }) {
  const sliceAngle = 360 / items.length;

  const slices = items.map((item, index) => ({
    ...item,
    color: palette[index],
    start: index * sliceAngle - 90 + GAP_DEGREES,
    end: (index + 1) * sliceAngle - 90 - GAP_DEGREES,
  }));

  return (
    <div className="wheel">
      <svg viewBox="0 0 400 400" role="img" aria-label={label}>
        <g className="spin">
          {slices.map(({ id, color, start, end }, index) => (
            <path
              key={id}
              className={activeIndex === index ? "wd on" : "wd"}
              fill={color.background}
              d={ringSlicePath(95, 185, start, end)}
              onMouseEnter={() => onActiveChange(index)}
              onMouseLeave={() => onActiveChange(null)}
              style={{ cursor: "pointer" }}
            />
          ))}
          {slices.map(({ id, icon, color, start, end }, index) => {
            const { x, y } = pointOnCircle(140, (start + end) / 2);
            return (
              <g key={id} transform={`translate(${x} ${y})`}>
                <g className="cs" pointerEvents="none">
                  <g
                    transform="translate(-27 -10) scale(.82)"
                    fill="none"
                    stroke={color.text}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={icon} />
                  </g>
                  <text className="nm" x="5" y="1" dominantBaseline="central" fill={color.text}>
                    {index + 1}
                  </text>
                </g>
              </g>
            );
          })}
        </g>
        <circle cx="200" cy="200" r="88" fill="var(--bg)" />
        <text className="ctr" x="200" y="208" textAnchor="middle">
          {centerText}
        </text>
      </svg>
    </div>
  );
}
