import StepDiagram from "@/components/charts/StepDiagram";
import { palette } from "@/lib/palette";
import { Section } from "./sections";

const DIAGRAM_HEIGHT = 250;
const TOTAL_RISE = 150;

export default function StepsSection({ title, intro, steps, variant, noteLabel }) {
  return (
    <Section>
      <h2>{title}</h2>
      <p style={{ color: "var(--muted)", maxWidth: "62ch", margin: "0 0 30px" }}>{intro}</p>
      <StepDiagram
        variant={variant}
        labels={steps.map((step) => step.label)}
        height={DIAGRAM_HEIGHT}
        rise={Math.round(TOTAL_RISE / (steps.length - 1))}
      />
      <div className={steps.length === 4 ? "sc four" : "sc"} style={{ "--n": steps.length }}>
        {steps.map((step, index) => (
          <div key={step.title} className="s" style={{ "--c": palette[index].background }}>
            <h4>{step.title}</h4>
            <p>{step.description}</p>
            <small>{noteLabel}</small>
            <p>{step.note}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
