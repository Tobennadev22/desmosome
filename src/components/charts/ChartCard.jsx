export default function ChartCard({ chart, children }) {
  return (
    <div className="cc">
      <div className="ch">
        <h3>{chart.title}</h3>
        <span className="ind">{chart.caption}</span>
      </div>
      {children}
    </div>
  );
}
