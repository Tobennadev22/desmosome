/**
 * Content for /services/[slug]. Chart values are percentages, except
 * deliverablesChart, which is in business days.
 */
export const serviceDetails = [
  {
    slug: "svc-academic",
    number: "01",
    title: "Academic & Thesis Support",
    stage: "R2I stage 1: Field research",
    turnaround: "5 to 10 business days",
    tagline: "From proposal to defense, grounded in method and evidence.",
    about: [
      "End-to-end support for scholars at every stage of a degree. We work from your topic, your supervisor’s guidance and your institution’s rules, so the method is sound, the writing is clear and the finished work is yours to defend.",
      "We support your work with method, analysis, structure and editing. You remain the author, and you follow your institution’s academic integrity policy.",
    ],
    mission: [
      "To help scholars produce rigorous work they understand and can defend.",
      "A committee tests the method, not the polish. So we make method choices visible and explain them, and we check the work against your institution’s own format and referencing rules.",
    ],
    missionChart: {
      title: "What our mission is made of",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Sound method",
          value: 35,
          description: "Research questions, design and analysis you can defend.",
        },
        {
          label: "Clear writing",
          value: 25,
          description: "Structured, cited sections in plain academic prose.",
        },
        {
          label: "Institution compliance",
          value: 20,
          description: "Format, referencing and similarity checks.",
        },
        {
          label: "Candidate understanding",
          value: 20,
          description: "Notes and explanations so you can answer questions at defense.",
        },
      ],
    },
    effortChart: {
      title: "Where the effort goes",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Objective 2: Build to standard",
          value: 35,
          description: "Drafting, citing and formatting sections.",
        },
        {
          label: "Objective 1: Defensible method",
          value: 30,
          description: "Design, sources and analysis plan.",
        },
        {
          label: "Objective 4: Deliver, checked",
          value: 20,
          description: "Review, similarity and citation checks.",
        },
        {
          label: "Objective 3: Keep you in control",
          value: 15,
          description: "Notes, feedback rounds and explanations.",
        },
      ],
    },
    deliverablesChart: {
      title: "Typical turnaround by deliverable",
      caption: "Business days, from the pricing sheet",
      rows: [
        {
          label: "Thesis and dissertation support",
          value: 10,
        },
        {
          label: "Empirical research",
          value: 10,
        },
        {
          label: "Literature and scoping reviews",
          value: 7,
        },
        {
          label: "Proposal papers",
          value: 5,
        },
        {
          label: "Case studies",
          value: 4,
        },
        {
          label: "Academic essays",
          value: 3,
        },
      ],
      footnote: "Windows vary with scope.",
    },
    objectives: [
      {
        title: "Agree a defensible method.",
        description:
          "Settle research questions, design, sources and analysis before writing begins.",
      },
      {
        title: "Build the work to your institution’s standard.",
        description: "Draft, cite and format against its rules.",
      },
      {
        title: "Keep you in control.",
        description: "Share notes and reasons so you understand every choice.",
      },
      {
        title: "Deliver on time, checked.",
        description: "Independent review, similarity and citation checks before delivery.",
      },
    ],
    deliverables: [
      ["Thesis and dissertation support", "Candidates", "10 business days"],
      ["Literature and scoping reviews", "Candidates, supervisors", "7 business days"],
      ["Empirical research", "Candidates, researchers", "10 business days"],
      ["Proposal papers", "Candidates, committees", "5 business days"],
      ["Case studies", "Students, educators", "4 business days"],
      ["Academic essays", "Students", "3 business days"],
    ],
    deliverableHeadings: ["Deliverable", "Who benefits", "Typical turnaround"],
    expectedImpact:
      "We expect candidates to submit work they understand and can defend, fewer avoidable returns from committees, and clearer progress toward the degree. We will report figures only once we have collected them.",
    steps: [
      {
        title: "1. First contact",
        label: "Contact",
        description:
          "You send an enquiry. A named lead acknowledges it and confirms we can take the project.",
        note: "One accountable person from the first message avoids handoffs.",
      },
      {
        title: "2. Project brief",
        label: "Brief",
        description:
          "You share degree level, topic, supervisor guidance, deadline, data and institutional rules.",
        note: "Your committee’s expectations shape every decision.",
      },
      {
        title: "3. Scope and quote",
        label: "Quote",
        description: "We confirm scope and send a fixed quote with a delivery window.",
        note: "Fixed scope and price remove surprises.",
      },
      {
        title: "4. Agreement and kickoff",
        label: "Kickoff",
        description: "You approve the quote; we agree terms, confidentiality and source materials.",
        note: "Clear terms protect your work and your institution’s rules.",
      },
      {
        title: "5. Method and evidence plan",
        label: "Method",
        description: "We agree research questions, design, sources and analysis with you.",
        note: "Method choices must be defensible when your committee asks.",
      },
      {
        title: "6. Draft and review",
        label: "Draft",
        description:
          "Sections are built, cited and checked against your institution’s rules, with your feedback built in.",
        note: "You stay in control and understand every choice.",
      },
      {
        title: "7. Assure and deliver",
        label: "Deliver",
        description:
          "Independent review, similarity and citation checks, then delivery with a short revision window.",
        note: "Nothing leaves without a quality check and a record.",
      },
    ],
    stepStyle: "A",
  },
  {
    slug: "svc-research",
    number: "02",
    title: "Research, Analysis & Modeling",
    stage: "R2I stages 1 and 3: Field research, implementation",
    turnaround: "3 to 7 business days",
    tagline: "Reproducible analysis and decision-grade interpretation.",
    about: [
      "For researchers, clinicians, policy leads and institutions that need evidence that holds up to scrutiny. We audit the data, build reproducible models in R or SPSS, and explain the findings in plain language for the people who must act on them.",
      "Every number keeps a visible line back to its method, and the code is part of what you receive.",
    ],
    mission: [
      "To turn data into evidence that holds up to scrutiny and can be rerun.",
      "Decisions made on weak analysis are expensive. So we check the data first, document every step, and write the findings for the reader, not for the statistician.",
    ],
    missionChart: {
      title: "What our mission is made of",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Reproducible analysis",
          value: 35,
          description: "Models and code that others can rerun.",
        },
        {
          label: "Data integrity",
          value: 30,
          description: "Quality, missing values and assumptions checked first.",
        },
        {
          label: "Plain-language interpretation",
          value: 20,
          description: "Findings written for the audience.",
        },
        {
          label: "Decision-ready outputs",
          value: 15,
          description: "Tables, figures and briefs ready to use.",
        },
      ],
    },
    effortChart: {
      title: "Where the effort goes",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Objective 2: Reproducible models",
          value: 35,
          description: "Modeling, code and documentation.",
        },
        {
          label: "Objective 1: Audit the data",
          value: 25,
          description: "Cleaning, checks and assumption tests.",
        },
        {
          label: "Objective 3: Interpret",
          value: 20,
          description: "Findings written in plain language.",
        },
        {
          label: "Objective 4: Deliver outputs",
          value: 20,
          description: "Report, figures, replication run and handover.",
        },
      ],
    },
    deliverablesChart: {
      title: "Typical turnaround by deliverable",
      caption: "Business days, from the pricing sheet",
      rows: [
        {
          label: "Empirical and statistical modeling",
          value: 5,
        },
        {
          label: "Policy papers",
          value: 5,
        },
        {
          label: "Comparative and data synthesis",
          value: 5,
        },
        {
          label: "Report writing",
          value: 4,
        },
      ],
      footnote: "Windows vary with scope.",
    },
    objectives: [
      {
        title: "Audit and prepare the data.",
        description: "Check quality, missing values and assumptions before modeling.",
      },
      {
        title: "Build reproducible models.",
        description: "Annotated code in R or SPSS that others can rerun.",
      },
      {
        title: "Interpret for the audience.",
        description: "Explain what the results mean and what they do not.",
      },
      {
        title: "Deliver usable outputs.",
        description: "A report, code and publication-ready visuals.",
      },
    ],
    deliverables: [
      ["Empirical and statistical modeling", "Researchers, clinicians", "5 business days"],
      ["Policy papers", "Policy leads, institutions", "5 business days"],
      ["Comparative and data synthesis", "Analysts, institutions", "5 business days"],
      ["Report writing", "Executives, funders", "4 business days"],
    ],
    deliverableHeadings: ["Deliverable", "Who benefits", "Typical turnaround"],
    expectedImpact:
      "We expect decision-makers to act on findings they can trust, analyses that others can reproduce, and fewer reviewer queries about method. We will report figures only once we have collected them.",
    steps: [
      {
        title: "1. First contact",
        label: "Contact",
        description:
          "You send an enquiry. A named lead confirms fit and asks about data sensitivity.",
        note: "Sensitive data needs the right handling from the start.",
      },
      {
        title: "2. Project brief",
        label: "Brief",
        description:
          "You share the question or decision, data sources, audience, format and deadline.",
        note: "A clear decision to support keeps the analysis focused.",
      },
      {
        title: "3. Scope and quote",
        label: "Quote",
        description:
          "We confirm scope, outline methods and send a fixed quote with a delivery window.",
        note: "You know cost and timing before work begins.",
      },
      {
        title: "4. Agreement and kickoff",
        label: "Kickoff",
        description: "We agree terms, confidentiality and secure data transfer.",
        note: "Data protection is settled before any file moves.",
      },
      {
        title: "5. Data audit",
        label: "Data audit",
        description: "We check data quality, missing values and assumptions before modeling.",
        note: "Weak data caught early saves weeks later.",
      },
      {
        title: "6. Model and interpret",
        label: "Model",
        description:
          "Reproducible analysis in R or SPSS, annotated code, plain-language findings and visuals.",
        note: "Results survive scrutiny and can be rerun by others.",
      },
      {
        title: "7. Assure and deliver",
        label: "Deliver",
        description:
          "Independent statistical review and a replication run, then delivery of the report and code.",
        note: "Every number has a visible line back to its method.",
      },
    ],
    stepStyle: "B",
  },
  {
    slug: "svc-writing",
    number: "03",
    title: "Writing & Professional Documents",
    stage: "R2I stage 2: Analytical synthesis",
    turnaround:
      "3 to 5 business days for short documents; book drafting follows the schedule in your quote",
    tagline: "Voice-matched writing for documents that carry weight.",
    about: [
      "For applicants, professionals, executives and authors. We write and refine the documents that decide outcomes, from statements of purpose to speeches and books, in your voice and for the reader you need to persuade.",
      "Your story and your decisions stay yours. We shape and polish them. Where an institution or publisher requires disclosure of assistance, you are responsible for making it.",
    ],
    mission: [
      "To give people the words for the moments that decide outcomes, in their own voice.",
      "Small errors cost the most in documents that decide admissions, funding or reputation. So we start from your story, test the argument against your audience, and proofread before anything leaves.",
    ],
    missionChart: {
      title: "What our mission is made of",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Voice and story",
          value: 30,
          description: "Capturing who you are and what you want to say.",
        },
        {
          label: "Structure and argument",
          value: 30,
          description: "A clear line of reasoning for the reader.",
        },
        {
          label: "Polish and accuracy",
          value: 25,
          description: "Proofreading, consistency and fact checks.",
        },
        {
          label: "Fit to audience and rules",
          value: 15,
          description: "Word limits, prompts and format requirements.",
        },
      ],
    },
    effortChart: {
      title: "Where the effort goes",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Objective 2: Structure the argument",
          value: 30,
          description: "Outline and first draft.",
        },
        {
          label: "Objective 3: Refine with feedback",
          value: 30,
          description: "Revision rounds with you.",
        },
        {
          label: "Objective 1: Capture voice",
          value: 25,
          description: "Briefing, notes and voice samples.",
        },
        {
          label: "Objective 4: Deliver in format",
          value: 15,
          description: "Proofreading and final formatting.",
        },
      ],
    },
    deliverablesChart: {
      title: "Typical turnaround by deliverable",
      caption: "Business days, from the pricing sheet",
      rows: [
        {
          label: "Ghostwriting and book drafting",
          value: 10,
        },
        {
          label: "Speech writing",
          value: 3,
        },
        {
          label: "Statement of purpose",
          value: 3,
        },
        {
          label: "Motivation letters and statements",
          value: 3,
        },
        {
          label: "Professional essays",
          value: 3,
        },
      ],
      footnote: "Book timelines are set in your quote.",
    },
    objectives: [
      {
        title: "Capture your voice and purpose.",
        description: "Work from your notes, memos and samples.",
      },
      {
        title: "Structure the argument.",
        description: "Build a draft that leads the reader where you want them.",
      },
      {
        title: "Refine with your feedback.",
        description: "Iterate until it sounds like you.",
      },
      {
        title: "Deliver in the required format.",
        description: "Proofread and fit to the limits and rules.",
      },
    ],
    deliverables: [
      ["Statement of purpose", "Applicants", "3 business days"],
      ["Motivation letters and statements", "Applicants", "3 business days"],
      ["Professional essays", "Professionals, authors", "3 business days"],
      ["Speech writing", "Executives, leaders", "3 business days"],
      ["Ghostwriting and book drafting", "Authors, executives", "10 business days"],
    ],
    deliverableHeadings: ["Deliverable", "Who benefits", "Typical turnaround"],
    expectedImpact:
      "We expect clients to submit documents that sound like them, read clearly to the audience, and meet the stated limits and rules. We will report figures only once we have collected them.",
    steps: [
      {
        title: "1. First contact",
        label: "Contact",
        description:
          "You send an enquiry. A named lead acknowledges it and confirms the document type.",
        note: "One accountable person from the first message.",
      },
      {
        title: "2. Project brief",
        label: "Brief",
        description:
          "You share purpose, audience, word limit, deadline and your notes, voice memos or samples.",
        note: "Your raw material is what makes the writing yours.",
      },
      {
        title: "3. Scope and quote",
        label: "Quote",
        description: "We confirm scope, number of drafts and a fixed quote with a delivery window.",
        note: "Clear drafts and timing prevent endless loops.",
      },
      {
        title: "4. Agreement and kickoff",
        label: "Kickoff",
        description:
          "We agree terms and confidentiality, including a non-disclosure agreement for ghostwriting.",
        note: "Authorship and privacy are protected.",
      },
      {
        title: "5. Voice and audience",
        label: "Voice",
        description: "We capture your story, your voice and the reader you need to persuade.",
        note: "The document sounds like you, not a template.",
      },
      {
        title: "6. Draft and refine",
        label: "Draft",
        description: "A structured draft, your feedback, then a polished final.",
        note: "High-stakes documents need iteration, not one pass.",
      },
      {
        title: "7. Assure and deliver",
        label: "Deliver",
        description:
          "Proofreading, consistency and fact checks, then delivery in the required format.",
        note: "Small errors cost the most in documents that decide outcomes.",
      },
    ],
    stepStyle: "C",
  },
  {
    slug: "svc-publishing",
    number: "04",
    title: "Publishing & Author Management",
    stage: "R2I stage 2: Analytical synthesis",
    turnaround:
      "2 to 5 business days for editing and submission tasks; book timelines are set in your quote",
    tagline: "Editorial stewardship from manuscript to publication.",
    about: [
      "For scholars, clinicians and authors seeking publication. We edit the manuscript, match it to the right journals, manage citations and author profiles, and handle submission and tracking, so that fewer things go wrong between a finished draft and a decision.",
      "We do not promise acceptance. We remove the avoidable reasons for rejection.",
    ],
    mission: [
      "To remove avoidable barriers between a finished manuscript and the right journal.",
      "Many papers are returned for fit, formatting or citation problems, not for the science. So we check fit first, edit to the journal’s guidelines, and keep a clear record of where every submission stands.",
    ],
    missionChart: {
      title: "What our mission is made of",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Editing and formatting",
          value: 35,
          description: "Structural editing and formatting to the journal’s guidelines.",
        },
        {
          label: "Journal fit",
          value: 25,
          description: "Matching scope, standards, indexing and audience.",
        },
        {
          label: "Submission and tracking",
          value: 20,
          description: "Submitting and keeping status clear.",
        },
        {
          label: "Citations and compliance",
          value: 20,
          description: "Clean, consistent references and declarations.",
        },
      ],
    },
    effortChart: {
      title: "Where the effort goes",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Objective 2: Edit and format",
          value: 35,
          description: "Editing and guideline formatting.",
        },
        {
          label: "Objective 1: Journal fit",
          value: 25,
          description: "Journal research and shortlist.",
        },
        {
          label: "Objective 4: Submit and track",
          value: 25,
          description: "Submission, portal work and status updates.",
        },
        {
          label: "Objective 3: Citations and profiles",
          value: 15,
          description: "Reference clean-up and author profiles.",
        },
      ],
    },
    deliverablesChart: {
      title: "Typical turnaround by deliverable",
      caption: "Business days, from the pricing sheet",
      rows: [
        {
          label: "Book editing and publication",
          value: 8,
        },
        {
          label: "Paper editing and peer review",
          value: 4,
        },
        {
          label: "Journal submissions and tracking",
          value: 3,
        },
        {
          label: "Citation management",
          value: 2,
        },
        {
          label: "Author management and profiles",
          value: 2,
        },
      ],
      footnote: "Windows vary with scope.",
    },
    objectives: [
      {
        title: "Match the manuscript to the right journals.",
        description: "Compare scope, standards and audience.",
      },
      {
        title: "Edit and format to guidelines.",
        description: "Structure, language and layout that meet the journal’s rules.",
      },
      {
        title: "Manage citations and author profiles.",
        description: "Consistent references and up-to-date author records.",
      },
      {
        title: "Submit and track.",
        description: "Handle the submission and keep you informed of its status.",
      },
    ],
    deliverables: [
      ["Book editing and publication", "Authors", "8 business days"],
      ["Paper editing and peer review", "Scholars, clinicians", "4 business days"],
      ["Journal submissions and tracking", "Authors, research teams", "3 business days"],
      ["Citation management", "Authors", "2 business days"],
      ["Author management and profiles", "Authors, researchers", "2 business days"],
    ],
    deliverableHeadings: ["Deliverable", "Who benefits", "Typical turnaround"],
    expectedImpact:
      "We expect fewer avoidable returns for formatting or fit, clearer submission status for authors, and manuscripts that reach reviewers in good order. We will report figures only once we have collected them.",
    steps: [
      {
        title: "1. First contact",
        label: "Contact",
        description:
          "You send an enquiry. A named lead acknowledges it and confirms the stage your manuscript is at.",
        note: "The right help depends on where you are in the process.",
      },
      {
        title: "2. Project brief",
        label: "Brief",
        description:
          "You share the manuscript, target journals, earlier reviewer comments and deadlines.",
        note: "Reviewer history shows what must change.",
      },
      {
        title: "3. Scope and quote",
        label: "Quote",
        description: "We confirm tasks and send a fixed quote with a delivery window.",
        note: "You know what is included before work begins.",
      },
      {
        title: "4. Agreement and kickoff",
        label: "Kickoff",
        description: "We agree terms and confirm authorship and permissions.",
        note: "Clear authorship avoids disputes later.",
      },
      {
        title: "5. Journal fit",
        label: "Journal fit",
        description:
          "We match the manuscript to journals by scope, standards, indexing and audience.",
        note: "A well-matched journal avoids preventable desk rejection.",
      },
      {
        title: "6. Edit and submit",
        label: "Edit",
        description:
          "Structural editing, citation clean-up, formatting to guidelines, submission, tracking and author profiles.",
        note: "Fewer formatting loops and a clear submission status.",
      },
      {
        title: "7. Assure and deliver",
        label: "Deliver",
        description: "A final compliance check, submission confirmation and tracking updates.",
        note: "You always know where your paper stands.",
      },
    ],
    stepStyle: "A",
  },
  {
    slug: "svc-visuals",
    number: "05",
    title: "Visuals & Illustrations",
    stage: "R2I stage 2: Analytical synthesis",
    turnaround: "2 to 4 business days",
    tagline: "Publication-ready visuals that make complex findings clear.",
    about: [
      "For researchers preparing papers, posters and talks. We turn results into graphical abstracts, publication charts, scientific illustrations and presentation design, built to your journal or event specifications and checked against your data.",
      "You receive final files in the formats you need, with editable source files so you can reuse and adapt them.",
    ],
    mission: [
      "To make complex findings visible, accurate and easy to reuse.",
      "A visual that misleads is worse than none. So each graphic carries one clear message, is checked against your data, and is delivered in files you can edit later.",
    ],
    missionChart: {
      title: "What our mission is made of",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Accurate data",
          value: 30,
          description: "Every mark checked against your numbers.",
        },
        {
          label: "Clear message",
          value: 30,
          description: "One finding made unmistakable.",
        },
        {
          label: "Publication-grade design",
          value: 25,
          description: "Built to journal and event specifications.",
        },
        {
          label: "Reusable files",
          value: 15,
          description: "Editable sources and the right formats.",
        },
      ],
    },
    effortChart: {
      title: "Where the effort goes",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Objective 2: Design to specification",
          value: 40,
          description: "Building the graphics.",
        },
        {
          label: "Objective 1: Agree the message",
          value: 20,
          description: "Concept sketches and audience.",
        },
        {
          label: "Objective 3: Check against data",
          value: 20,
          description: "Accuracy review with your figures.",
        },
        {
          label: "Objective 4: Deliver reusable files",
          value: 20,
          description: "Exports, formats and source files.",
        },
      ],
    },
    deliverablesChart: {
      title: "Typical turnaround by deliverable",
      caption: "Business days, from the pricing sheet",
      rows: [
        {
          label: "Medical and scientific vector illustrations",
          value: 4,
        },
        {
          label: "Graphical abstracts and visual summaries",
          value: 3,
        },
        {
          label: "Data visualization and publication charts",
          value: 3,
        },
        {
          label: "Conference posters and presentation design",
          value: 3,
        },
      ],
      footnote: "Windows vary with scope.",
    },
    objectives: [
      {
        title: "Agree the message and audience.",
        description: "Decide what each visual must make clear, and to whom.",
      },
      {
        title: "Design to specification.",
        description: "Build to the journal or event’s size, format and style rules.",
      },
      {
        title: "Check against your data.",
        description: "Verify every element before delivery.",
      },
      {
        title: "Deliver reusable files.",
        description: "Final formats plus editable sources.",
      },
    ],
    deliverables: [
      ["Medical and scientific vector illustrations", "Authors, educators", "4 business days"],
      ["Graphical abstracts and visual summaries", "Authors, journals", "3 business days"],
      ["Data visualization and publication charts", "Researchers", "3 business days"],
      ["Conference posters and presentation design", "Presenters", "3 business days"],
    ],
    deliverableHeadings: ["Deliverable", "Who benefits", "Typical turnaround"],
    expectedImpact:
      "We expect clearer figures at review, fewer rounds of redrawing for journal specifications, and visuals that authors can reuse across papers and talks. We will report figures only once we have collected them.",
    steps: [
      {
        title: "1. First contact",
        label: "Contact",
        description:
          "You send an enquiry. A named lead acknowledges it and confirms the type of visual.",
        note: "One accountable person from the first message.",
      },
      {
        title: "2. Project brief",
        label: "Brief",
        description:
          "You share your figures or data, journal or event specifications, size and format.",
        note: "Specifications decide the design from the start.",
      },
      {
        title: "3. Scope and quote",
        label: "Quote",
        description:
          "We confirm the number of visuals and send a fixed quote with a delivery window.",
        note: "Scope and revisions are clear in advance.",
      },
      {
        title: "4. Agreement and kickoff",
        label: "Kickoff",
        description: "We agree terms and confirm who owns the final files.",
        note: "Usage rights are settled before design begins.",
      },
      {
        title: "5. Concept sketch",
        label: "Concept",
        description: "We agree the message, audience and format of each visual.",
        note: "A visual should make one finding unmistakable.",
      },
      {
        title: "6. Design and accuracy check",
        label: "Design",
        description:
          "Graphics are built, then checked against your data and journal specifications.",
        note: "Clear and accurate beats decorative.",
      },
      {
        title: "7. Assure and deliver",
        label: "Deliver",
        description: "Final files in the required formats, with editable source files.",
        note: "You can reuse and adapt the work later.",
      },
    ],
    stepStyle: "B",
  },
];
