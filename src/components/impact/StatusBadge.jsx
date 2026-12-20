/** Project status; `statusClass` sets the filled, outlined or dashed style. */
export default function StatusBadge({ project, style }) {
  return (
    <span className={`badge ${project.statusClass}`} style={style}>
      {project.status}
    </span>
  );
}
