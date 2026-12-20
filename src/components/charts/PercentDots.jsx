const DOT_COUNT = 20;

/** Percentage shown as filled dots out of twenty. */
export default function PercentDots({ value }) {
  const filledCount = Math.round((value * DOT_COUNT) / 100);

  return (
    <div className="pp" title={`${filledCount} of ${DOT_COUNT} parts`}>
      {Array.from({ length: DOT_COUNT }, (_, index) => (
        <i key={index} className={index < filledCount ? "f" : ""} />
      ))}
    </div>
  );
}
