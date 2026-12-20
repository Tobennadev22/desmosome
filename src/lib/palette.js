/** Background and text colour pairs, used in order by wheels, steps and charts. */
export const palette = [
  { background: "#BD8407", text: "#000" },
  { background: "#8A5F00", text: "#fff" },
  { background: "#D9A63A", text: "#000" },
  { background: "#F0D58C", text: "#000" },
  { background: "#6B4A12", text: "#fff" },
  { background: "#3B2F1E", text: "#fff" },
  { background: "#BD8407", text: "#000" },
];

/** CSS custom properties read by the stylesheets for coloured elements. */
export function colorVars({ background, text }) {
  return { "--c": background, "--tc": text };
}
