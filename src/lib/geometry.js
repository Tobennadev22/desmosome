/** Every wheel and ring is drawn in a 400 x 400 viewBox around this centre. */
const CENTER = 200;

// Rounded so the server and every browser produce identical markup.
const round = (value) => Number(value.toFixed(3));

/** Point on a circle. Angles are in degrees, clockwise from 3 o'clock. */
export function pointOnCircle(radius, angle) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: round(CENTER + radius * Math.cos(radians)),
    y: round(CENTER + radius * Math.sin(radians)),
  };
}

/** SVG path for a slice of a ring between two radii and two angles. */
export function ringSlicePath(innerRadius, outerRadius, startAngle, endAngle) {
  const outerStart = pointOnCircle(outerRadius, startAngle);
  const outerEnd = pointOnCircle(outerRadius, endAngle);
  const innerEnd = pointOnCircle(innerRadius, endAngle);
  const innerStart = pointOnCircle(innerRadius, startAngle);

  return [
    `M${outerStart.x} ${outerStart.y}`,
    `A${outerRadius} ${outerRadius} 0 0 1 ${outerEnd.x} ${outerEnd.y}`,
    `L${innerEnd.x} ${innerEnd.y}`,
    `A${innerRadius} ${innerRadius} 0 0 0 ${innerStart.x} ${innerStart.y}Z`,
  ].join(" ");
}
