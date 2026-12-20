import { goalIcons } from "@/data/impactProjects";
import { pointOnCircle, ringSlicePath } from "@/lib/geometry";
import { getGoalId, getProjectId, goalColors, projectColors } from "./impactColors";

const PROJECT_ANGLE = 120;
const GOAL_ANGLE = 60;

function SliceLabel({ radius, angle, number, icon, color }) {
  const { x, y } = pointOnCircle(radius, angle);

  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="cs2" pointerEvents="none">
        <g
          transform="translate(-23 -8) scale(.68)"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={icon} />
        </g>
        <text className="nm2" x="3" y="1" dominantBaseline="central" fill={color}>
          {number}
        </text>
      </g>
    </g>
  );
}

/** Inner ring: the three projects. Outer ring: the two goals each one serves. */
export default function ImpactWheel({ projects, activeId, onActiveChange }) {
  const goals = projects.flatMap((project, projectIndex) =>
    project.goals.map((goal, goalIndex) => ({
      id: getGoalId(project, goal),
      projectId: getProjectId(project),
      number: goal.number,
      color: goalColors[goalIndex],
      angle: (projectIndex * 2 + goalIndex) * GOAL_ANGLE,
    })),
  );

  return (
    <div className="wheel2">
      <svg
        viewBox="0 0 400 400"
        role="img"
        aria-label="Rotating map of Desmosome’s three impact projects and the Sustainable Development Goals they serve"
      >
        <circle cx="200" cy="200" r="195" fill="none" stroke="#BD8407" strokeWidth="4" />
        <g className="spin2">
          {projects.map((project, index) => {
            const projectId = getProjectId(project);
            const angle = index * PROJECT_ANGLE;
            return (
              <path
                key={projectId}
                className={activeId === projectId ? "wd2 on" : "wd2"}
                fill={projectColors[index].background}
                d={ringSlicePath(102, 148, angle - 89, angle + 29)}
                onMouseEnter={() => onActiveChange(projectId)}
                onMouseLeave={() => onActiveChange(null)}
                style={{ cursor: "pointer" }}
              />
            );
          })}
          {projects.map((project, index) => (
            <SliceLabel
              key={project.slug}
              radius={124}
              angle={index * PROJECT_ANGLE - 30}
              number={index + 1}
              icon={project.icon}
              color={projectColors[index].text}
            />
          ))}
          {goals.map(({ id, projectId, color, angle }) => (
            <path
              key={id}
              className={activeId === projectId || activeId === id ? "wd2 on" : "wd2"}
              fill={color.background}
              d={ringSlicePath(152, 188, angle - 89, angle - 31)}
              onMouseEnter={() => onActiveChange(projectId)}
              onMouseLeave={() => onActiveChange(null)}
              style={{ cursor: "pointer" }}
            />
          ))}
          {goals.map(({ id, number, color, angle }) => (
            <SliceLabel
              key={id}
              radius={170}
              angle={angle - 60}
              number={number}
              icon={goalIcons[number]}
              color={color.text}
            />
          ))}
        </g>
        <circle cx="200" cy="200" r="96" fill="var(--bg)" />
        <text className="ctr2" x="200" y="198" textAnchor="middle">
          Impact
        </text>
        <text className="sm2" x="200" y="222" textAnchor="middle">
          3 projects, 6 goals
        </text>
      </svg>
    </div>
  );
}
