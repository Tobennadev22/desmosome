/** Splits "Objective 2: Build to standard" into its prefix and name. */
export function splitObjectiveLabel(label) {
  const match = label.match(/^(Objective \d): (.*)$/);
  return match ? { prefix: match[1], name: match[2] } : { prefix: "", name: label };
}
