const FIELD_RESEARCH = "R2I stage 1: Field research";
const ANALYTICAL_SYNTHESIS = "R2I stage 2: Analytical synthesis";

/**
 * Service summaries used by the home page, /services and the brief form. The detail
 * pages read serviceDetails.js. `audience`, `note`, `steps`, `youReceive` and `weNeed`
 * are not shown anywhere yet; they were in the original site data.
 */
export const services = [
  {
    slug: "svc-academic",
    number: "01",
    icon: "M2 9l10-5 10 5-10 5-10-5ZM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5",
    title: "Academic & Thesis Support",
    stage: FIELD_RESEARCH,
    tagline: "From proposal to defense, grounded in method and evidence.",
    includes: [
      "Thesis and dissertation support",
      "Literature and scoping reviews",
      "Empirical research",
      "Proposal papers",
      "Case studies",
      "Academic essays",
    ],
    audience: "MSc and PhD candidates facing tight deadlines and committee review.",
    turnaround: "5 to 10 business days",
    note: "Integrity standard: we support your work with method, analysis, structure and editing. You remain the author and follow your institution’s policy.",
    steps: [
      {
        title: "Method and evidence plan",
        description: "We agree research questions, design and sources with you.",
        reason: "Method choices stay defensible at committee.",
      },
      {
        title: "Draft and review",
        description: "Sections are built, cited and checked against your institution’s rules.",
        reason: "You remain the author and understand every choice.",
      },
    ],
    youReceive: [
      "Structured, fully cited sections",
      "Method and analysis notes you can defend",
      "A short revision window",
    ],
    weNeed: [
      "Topic, degree level and supervisor guidance",
      "Institution formatting and referencing rules",
      "Data, drafts or literature you hold",
    ],
  },
  {
    slug: "svc-research",
    number: "02",
    icon: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    title: "Research, Analysis & Modeling",
    stage: "R2I stages 1 and 3: Field research, implementation",
    tagline: "Reproducible analysis and decision-grade interpretation.",
    includes: [
      "Empirical and statistical modeling",
      "Policy papers",
      "Report writing",
      "Comparative and data synthesis",
    ],
    audience: "Researchers, policy leads and institutions that need evidence that holds up.",
    turnaround: "3 to 7 business days",
    steps: [
      {
        title: "Data audit",
        description: "We check data quality, missing values and assumptions before modeling.",
        reason: "Weak data caught early saves weeks later.",
      },
      {
        title: "Model and interpret",
        description:
          "Reproducible analysis in R or SPSS with annotated code and plain-language findings.",
        reason: "Results survive scrutiny and can be rerun.",
      },
    ],
    youReceive: [
      "Report with findings in plain language",
      "Annotated code and a reproducible workflow",
      "Publication-ready tables and figures",
    ],
    weNeed: [
      "The question or decision to support",
      "Your dataset and a data dictionary",
      "Audience, format and deadline",
    ],
  },
  {
    slug: "svc-writing",
    number: "03",
    icon: "M4 20l1-4L17 4l3 3L8 19l-4 1ZM14 7l3 3",
    title: "Writing & Professional Documents",
    stage: ANALYTICAL_SYNTHESIS,
    tagline: "Voice-matched writing for documents that carry weight.",
    includes: [
      "Statements of purpose",
      "Motivation letters",
      "Professional essays",
      "Speech writing",
      "Ghostwriting and book drafting",
    ],
    audience: "Applicants, professionals, executives and authors.",
    turnaround: "3 to 5 business days",
    note: "Your story and decisions stay yours. Where a body requires disclosure of assistance, you are responsible for making it.",
    steps: [
      {
        title: "Voice and audience",
        description: "We capture your story, voice and the reader you must persuade.",
        reason: "The document sounds like you, not a template.",
      },
      {
        title: "Draft and refine",
        description: "A structured draft, your feedback, then a polished final.",
        reason: "High-stakes documents need iteration, not one pass.",
      },
    ],
    youReceive: [
      "A polished final in the required format",
      "Drafts that reflect your voice",
      "Proofread, consistency-checked text",
    ],
    weNeed: [
      "Purpose, audience and word limit",
      "Notes, voice memos or samples",
      "Any prompts or guidelines",
    ],
  },
  {
    slug: "svc-publishing",
    number: "04",
    icon: "M6 3h9l4 4v14H6V3ZM15 3v4h4M9 14l2 2 4-4",
    title: "Publishing & Author Management",
    stage: ANALYTICAL_SYNTHESIS,
    tagline: "Editorial stewardship from manuscript to publication.",
    includes: [
      "Paper editing and peer review",
      "Journal submissions and tracking",
      "Citation management",
      "Author profiles",
      "Book editing and publication",
    ],
    audience: "Scholars, clinicians and authors seeking publication.",
    turnaround: "2 to 5 business days",
    note: "We do not promise acceptance. We remove the avoidable reasons for rejection.",
    steps: [
      {
        title: "Journal fit",
        description: "We match the manuscript to journals by scope, standards and audience.",
        reason: "A good match avoids preventable desk rejection.",
      },
      {
        title: "Edit and submit",
        description: "Structural editing, citation checks, submission and tracking.",
        reason: "Fewer formatting loops and a clear status.",
      },
    ],
    youReceive: [
      "An edited, journal-formatted manuscript",
      "Clean, consistent citations",
      "Submission confirmation and tracking",
    ],
    weNeed: [
      "Your manuscript and target journals",
      "Earlier reviewer comments",
      "Author details and permissions",
    ],
  },
  {
    slug: "svc-visuals",
    number: "05",
    icon: "M3 5h18v14H3ZM3 16l5-5 4 4 3-3 6 5",
    title: "Visuals & Illustrations",
    stage: ANALYTICAL_SYNTHESIS,
    tagline: "Publication-ready visuals that make complex findings clear.",
    includes: [
      "Graphical abstracts",
      "Data visualization and charts",
      "Scientific illustrations",
      "Posters and presentations",
    ],
    audience: "Researchers preparing papers, posters and talks.",
    turnaround: "2 to 4 business days",
    steps: [
      {
        title: "Concept sketch",
        description: "We agree the message, audience and format of each visual.",
        reason: "A visual should make one finding unmistakable.",
      },
      {
        title: "Design and accuracy check",
        description: "Graphics are built, then checked against your data and journal specs.",
        reason: "Clear and accurate beats decorative.",
      },
    ],
    youReceive: [
      "Final files in the formats you need",
      "Editable source files",
      "Figures checked against your data",
    ],
    weNeed: [
      "Data or figures to illustrate",
      "Journal or event specifications",
      "Size, format and style preferences",
    ],
  },
];

const sharedStartSteps = [
  {
    title: "First contact",
    description: "You reach us by brief form or email; a named lead acknowledges it.",
    reason: "One accountable person from the first message.",
  },
  {
    title: "Project brief",
    description: "You share your goal, deadline, data and any institution or journal rules.",
    reason: "A precise brief replaces discovery meetings.",
  },
  {
    title: "Scope and quote",
    description: "We confirm scope and send a fixed quote with a delivery window.",
    reason: "You know cost and timing before work begins.",
  },
  {
    title: "Agreement and kickoff",
    description: "You approve the quote; we agree terms and confirm source materials.",
    reason: "Clear terms protect confidentiality.",
  },
];

const finalStep = {
  title: "Assure and deliver",
  description:
    "Independent review and compliance checks, then delivery with a short revision window.",
  reason: "Nothing leaves without a quality check and a record.",
};

export const projectSteps = [
  ...sharedStartSteps,
  {
    title: "Specialist method",
    description: "Each service adds its own method step.",
    reason: "Quality starts with the right approach.",
  },
  {
    title: "Build and review",
    description: "Each service adds its own build step.",
    reason: "Work is checked as it is made.",
  },
  finalStep,
];
