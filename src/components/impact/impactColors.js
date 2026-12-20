export const projectColors = [
  { background: "#BD8407", text: "#000" },
  { background: "#8A5F00", text: "#fff" },
  { background: "#6B4A12", text: "#fff" },
];

/** First and second goal of every project. */
export const goalColors = [
  { background: "#D9A63A", text: "#000" },
  { background: "#F0D58C", text: "#000" },
];

/** Ids shared by the wheel and the list so hovering one highlights the other. */
export const getProjectId = (project) => project.slug;
export const getGoalId = (project, goal) => `${project.slug}-${goal.number}`;
