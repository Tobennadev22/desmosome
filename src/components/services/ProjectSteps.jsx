import StepDiagram from "@/components/charts/StepDiagram";
import { projectSteps } from "@/data/services";
import { palette } from "@/lib/palette";

/** The seven steps every service follows. */
export default function ProjectSteps() {
  return (
    <div className="proto">
      <StepDiagram
        variant="A"
        labels={projectSteps.map((step) => step.title)}
        height={260}
        rise={24}
      />
      <div className="sc" style={{ "--n": projectSteps.length }}>
        {projectSteps.map((step, index) => (
          <div key={step.title} className="s" style={{ "--c": palette[index].background }}>
            <h4>
              {index + 1}. {step.title}
            </h4>
            <p>{step.description}</p>
            <small>Why</small>
            <p>{step.reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
