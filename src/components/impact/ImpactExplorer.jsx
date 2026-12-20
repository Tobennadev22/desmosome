"use client";

import { useState } from "react";
import Link from "next/link";
import { impactProjects } from "@/data/impactProjects";
import { colorVars } from "@/lib/palette";
import { getGoalId, getProjectId, goalColors, projectColors } from "./impactColors";
import ImpactWheel from "./ImpactWheel";
import StatusBadge from "./StatusBadge";

/** Impact wheel beside the list of projects and their goals. */
export default function ImpactExplorer() {
  const [activeId, setActiveId] = useState(null);

  const getHighlightProps = (id) => ({
    className: activeId === id ? "on" : "",
    onMouseEnter: () => setActiveId(id),
    onMouseLeave: () => setActiveId(null),
  });

  return (
    <div className="wrap band2">
      <ImpactWheel projects={impactProjects} activeId={activeId} onActiveChange={setActiveId} />
      <ul className="lg2">
        {impactProjects.map((project, index) => (
          <li key={project.slug} {...getHighlightProps(getProjectId(project))}>
            <div className="ph">
              <span className="n2" style={colorVars(projectColors[index])}>
                {index + 1}
              </span>
              <div>
                <StatusBadge project={project} />
                <b>{project.title}</b>
                <span className="d">{project.tagline}</span>
                <Link className="lk2" href={`/impacts/${project.slug}`}>
                  {project.linkLabel}
                </Link>
              </div>
            </div>
            <ul className="sdgs">
              {project.goals.map((goal, goalIndex) => (
                <li key={goal.number} {...getHighlightProps(getGoalId(project, goal))}>
                  <span className="n2 s" style={colorVars(goalColors[goalIndex])}>
                    {goal.number}
                  </span>
                  SDG {goal.number}: {goal.name}
                </li>
              ))}
            </ul>
          </li>
        ))}
        <li className="rn">
          <span className="n2 s" style={colorVars(projectColors[0])}>
            17
          </span>
          <div>
            <b>SDG 17: Partnerships for the goals</b>
            <span className="d">Partnerships run through all three projects.</span>
          </div>
        </li>
      </ul>
    </div>
  );
}
