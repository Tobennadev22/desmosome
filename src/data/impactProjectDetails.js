import { safeguards } from "./safeguards";

/** Content for /impacts/[slug]. Chart values are percentages. */
export const impactProjectDetails = [
  {
    slug: "abuja-food-systems",
    number: "1",
    title: "Abuja food systems pilot",
    status: "In progress",
    goals: [
      {
        number: "2",
        name: "Zero hunger",
      },
      {
        number: "3",
        name: "Good health and well-being",
      },
    ],
    tagline:
      "Safer food that lasts longer and reaches market, designed with smallholder farmers in Toge, Lugbe.",
    about: [
      "Food lost after harvest, or carrying chemical residues into the market, can cost farmers income and families their health. The Abuja food systems pilot starts where the problem is: in face-to-face conversation with smallholder farmers in Toge, Lugbe, so that women and men both speak for themselves.",
      "From those conversations we build a free, plain-language baseline of where food is lost and where chemicals enter the chain. We then co-design practical solutions with the farmer cooperatives and test them, first on farms and then at urban market entry points.",
    ],
    mission: [
      "To give smallholder farmers, and the markets they supply, the evidence and tools to lose less food and keep it safe.",
      "We believe farmers should own the evidence about their own food system. So the data we collect returns to them in a form they can use, and the solutions we test are designed with them, not for them.",
    ],
    missionChart: {
      title: "What our mission is made of",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Listening and evidence",
          value: 35,
          description:
            "Consultations and a baseline survey that capture farmers’ own account of the problem.",
        },
        {
          label: "Practical tools",
          value: 30,
          description:
            "Co-designed solutions such as tractor access, solar cold storage and SMS ordering.",
        },
        {
          label: "Safer food and markets",
          value: 20,
          description: "Chemical testing at market entry points and community food banks.",
        },
        {
          label: "Open knowledge and policy",
          value: 15,
          description: "Free reports, printed guides and a policy brief that others can use.",
        },
      ],
    },
    effortChart: {
      title: "Where the effort goes",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Objective 1: Document the problem",
          value: 30,
          description: "Fieldwork, interviews and survey with consent procedures.",
        },
        {
          label: "Objective 2: Open baseline",
          value: 20,
          description: "Analysis, mapping, writing, design and printing.",
        },
        {
          label: "Objective 3: Co-designed pilots",
          value: 30,
          description: "Workshops, partner selection, small trials and measurement.",
        },
        {
          label: "Objective 4: Safer markets and scale",
          value: 20,
          description: "Testing protocols, food banks and replication planning.",
        },
      ],
    },
    deliverablesChart: {
      title: "Deliverables by type",
      caption: "By number of deliverables listed above",
      rows: [
        {
          label: "Open data and evidence",
          value: 50,
          description: "The dataset, risk map, and policy brief with manuscript.",
        },
        {
          label: "Farmer knowledge tools",
          value: 17,
          description: "Printed guides for farmers and market unions.",
        },
        {
          label: "Practical pilots",
          value: 17,
          description: "Tractor access, solar cold storage and SMS ordering.",
        },
        {
          label: "Market safety and food access",
          value: 16,
          description: "Market chemical testing and community food banks.",
        },
      ],
    },
    objectives: [
      {
        title: "Document the problem with farmers.",
        description:
          "Record where food is lost and where chemicals enter the chain, in the farmers’ own words and numbers.",
      },
      {
        title: "Publish an open baseline.",
        description:
          "Release a free, plain-language dataset and risk map, with printed guides for farmers and market unions.",
      },
      {
        title: "Co-design and test solutions.",
        description:
          "Work with farmer cooperatives on pay-as-you-go tractor access, solar cold storage and SMS ordering.",
      },
      {
        title: "Build safer markets and scale.",
        description:
          "Introduce rapid chemical testing at urban market entry points and community food banks, then replicate in other FCT communities.",
      },
    ],
    deliverables: [
      [
        "Open baseline dataset (anonymised, aggregated)",
        "Researchers, funders, cooperatives",
        "2027",
      ],
      [
        "Risk map of food loss and chemical entry points",
        "Farmers, market unions, regulators",
        "2027",
      ],
      ["Printed plain-language guides", "Farmers and market unions", "2027"],
      ["Policy brief and manuscript", "Policymakers, scholars", "2027"],
      [
        "Pilots: tractor access, solar cold storage, SMS ordering",
        "Cooperative members",
        "2027 to 2030, as funding allows",
      ],
      [
        "Market chemical testing and community food banks",
        "Urban consumers, vulnerable households",
        "2028 to 2030",
      ],
    ],
    deliverableHeadings: ["Deliverable", "Who benefits", "Timing"],
    expectedImpact:
      "We expect less food lost between farm and market, safer produce at market entry points, and farmers and market unions who hold the data about their own food system. Over time, we expect the model to be replicated in other FCT communities. We will report figures only once they have been collected.",
    steps: [
      {
        title: "1. Listen first",
        label: "Listen first",
        description:
          "Face-to-face consultations and a baseline survey with smallholder farmers in Toge, Lugbe, so women and men both speak for themselves.",
        note: "From November 2026 · In progress",
      },
      {
        title: "2. Open baseline report",
        label: "Open baseline report",
        description:
          "A free, plain-language dataset and risk map showing where food is lost and where chemicals enter, with printed guides for farmers and market unions.",
        note: "2027 · Planned",
      },
      {
        title: "3. Co-designed pilots",
        label: "Co-designed pilots",
        description:
          "Pay-as-you-go tractor access, solar cold storage and SMS ordering, designed with the farmer cooperatives.",
        note: "2027 to 2030, as funding allows · Planned",
      },
      {
        title: "4. Safer markets and scale-up",
        label: "Safer markets and scale-up",
        description:
          "Rapid chemical testing at urban market entry points and community food banks, then replication in other FCT communities.",
        note: "2028 to 2030 · Planned",
      },
    ],
    safeguards,
    stepStyle: "B",
  },
  {
    slug: "climate-biodiversity",
    number: "2",
    title: "Abuja climate and biodiversity resilience",
    status: "In design",
    goals: [
      {
        number: "13",
        name: "Climate action",
      },
      {
        number: "15",
        name: "Life on land",
      },
    ],
    tagline: "Nature-based ways for smallholder farmers to adapt to a changing climate.",
    about: [
      "Changing rainfall and heat affect what farmers can grow and what they lose. Healthy soil, water, trees and pollinators can cushion those shocks. This project is being designed to ask a practical question: which ecosystem-based adaptation measures will farmers actually adopt, and what policy would help them spread?",
      "It will start by adding a climate and land-use module to community consultations, then map the condition of the ecosystems farms depend on, and then test low-cost measures that farmers choose themselves.",
    ],
    mission: [
      "To make ecosystem-based adaptation practical, evidence-led and farmer-chosen.",
      "Adaptation works when it fits how people actually farm. So farmers decide which measures are worth testing, and the evidence we gather is built to inform local decisions and national climate planning.",
    ],
    missionChart: {
      title: "What our mission is made of",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Farmer-chosen measures",
          value: 30,
          description: "Farmers select and shape the adaptation options to test.",
        },
        {
          label: "Ecosystem evidence",
          value: 25,
          description: "Mapping soil, water, tree cover and pollinators with an ecologist.",
        },
        {
          label: "Understanding climate risk",
          value: 25,
          description: "Documenting the climate changes farmers report, alongside climate records.",
        },
        {
          label: "Policy linkage",
          value: 20,
          description: "Connecting local evidence to national climate planning.",
        },
      ],
    },
    effortChart: {
      title: "Where the effort goes",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Objective 1: Climate impacts",
          value: 25,
          description: "Household risk survey and review of climate records.",
        },
        {
          label: "Objective 2: Ecosystem mapping",
          value: 25,
          description: "Farmer mapping sessions and field sampling.",
        },
        {
          label: "Objective 3: Adaptation trials",
          value: 30,
          description: "Co-design, small trials and measurement.",
        },
        {
          label: "Objective 4: Policy evidence",
          value: 20,
          description: "Policy brief, manuscript and engagement.",
        },
      ],
    },
    deliverablesChart: {
      title: "Deliverables by type",
      caption: "By number of deliverables listed above",
      rows: [
        {
          label: "Risk and ecosystem evidence",
          value: 40,
          description: "The climate risk assessment and the ecosystem condition map.",
        },
        {
          label: "Farmer-chosen measures",
          value: 20,
          description: "The shortlist of adaptation measures selected with farmers.",
        },
        {
          label: "Trial results",
          value: 20,
          description: "Evidence from small trials of the chosen measures.",
        },
        {
          label: "Policy and publication",
          value: 20,
          description: "The policy brief and manuscript.",
        },
      ],
    },
    objectives: [
      {
        title:
          "Identify the main climate impacts farmers face, using farmer accounts and rainfall and temperature records.",
      },
      {
        title:
          "Map the condition of the ecosystems their farms depend on, through participatory mapping and field sampling.",
      },
      {
        title:
          "Co-select and trial low-cost adaptation measures, such as field-margin trees, soil cover, rainwater harvesting or pollinator borders.",
      },
      {
        title:
          "Turn findings into policy evidence, with a brief linked to national climate planning.",
      },
    ],
    deliverables: [
      ["Climate risk assessment", "Farmers, planners", "2027"],
      ["Ecosystem condition map", "Farmers, researchers", "2027"],
      ["Shortlist of adaptation measures chosen with farmers", "Cooperatives", "2027"],
      ["Trial results", "Farmers, funders", "2027 to 2029, as funding allows"],
      ["Policy brief and manuscript", "Policymakers, scholars", "2028"],
    ],
    deliverableHeadings: ["Deliverable", "Who benefits", "Timing"],
    expectedImpact:
      "We expect farmers to adopt measures that reduce climate-related losses, communities to hold a clearer picture of the risks and ecosystems they depend on, and decision-makers to have local evidence for adaptation planning.",
    steps: [
      {
        title: "1. Scope and listen",
        label: "Scope and listen",
        description:
          "Add a climate and land-use module to community consultations and review rainfall and temperature records.",
        note: "Q1 2027 · In design",
      },
      {
        title: "2. Baseline and mapping",
        label: "Baseline and mapping",
        description:
          "Household climate-risk survey and participatory mapping, with an ecologist for biodiversity sampling.",
        note: "2027 · Planned",
      },
      {
        title: "3. Adaptation trials",
        label: "Adaptation trials",
        description: "Farmers choose measures to test, and we measure results.",
        note: "2027 to 2029, as funding allows · Planned",
      },
      {
        title: "4. Evidence to policy",
        label: "Evidence to policy",
        description:
          "A policy brief for FCT and national bodies, a manuscript, and replication in other communities.",
        note: "2028 to 2030 · Planned",
      },
    ],
    safeguards,
    stepStyle: "B",
  },
  {
    slug: "youth-fellowship",
    number: "3",
    title: "Youth research and learning fellowship",
    status: "Planned",
    goals: [
      {
        number: "4",
        name: "Quality education",
      },
      {
        number: "8",
        name: "Decent work and economic growth",
      },
    ],
    tagline:
      "Paid research training for young Nigerians, and plain-language learning for farming communities.",
    about: [
      "Good field research needs trained local people. This fellowship will train university students and recent graduates as paid community researchers on Desmosome projects, supervised by our biostatisticians and writers.",
      "The same fellows will take plain-language food safety and climate learning back to farmers and market unions, and the training material will be published openly so that universities and organisations elsewhere can reuse it.",
    ],
    mission: [
      "To build local research capacity and share knowledge with the communities it comes from.",
      "We want research in Nigeria to be carried out, and owned, by Nigerians. Training is paid and supervised, and everything the fellows learn is shared back.",
    ],
    missionChart: {
      title: "What our mission is made of",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Training and skills",
          value: 35,
          description: "Methods, consent, data ethics, basic analysis and research writing.",
        },
        {
          label: "Paid field experience",
          value: 25,
          description: "Supervised fieldwork on live Desmosome projects.",
        },
        {
          label: "Community learning",
          value: 25,
          description: "Sessions and printed guides for farmers and market unions.",
        },
        {
          label: "Open sharing",
          value: 15,
          description: "A reusable training toolkit published for others.",
        },
      ],
    },
    effortChart: {
      title: "Where the effort goes",
      caption: "Indicative effort shares",
      rows: [
        {
          label: "Objective 1: Train a cohort",
          value: 35,
          description: "Curriculum, recruitment and training delivery.",
        },
        {
          label: "Objective 2: Paid fieldwork",
          value: 25,
          description: "Supervised data collection and pay.",
        },
        {
          label: "Objective 3: Community learning",
          value: 20,
          description: "Sessions, guides and school approvals.",
        },
        {
          label: "Objective 4: Open toolkit",
          value: 20,
          description: "Writing, review and publication of the toolkit.",
        },
      ],
    },
    deliverablesChart: {
      title: "Deliverables by type",
      caption: "By number of deliverables listed above",
      rows: [
        {
          label: "People trained",
          value: 25,
          description: "The cohort of paid youth researchers.",
        },
        {
          label: "Open resources",
          value: 25,
          description: "The reusable training toolkit.",
        },
        {
          label: "Community learning",
          value: 25,
          description: "Sessions and printed guides for farmers and market unions.",
        },
        {
          label: "School pilot",
          value: 25,
          description: "A classroom pilot, only where schools and parents approve.",
        },
      ],
    },
    objectives: [
      {
        title: "Train a cohort of young people in field research methods and data ethics.",
      },
      {
        title: "Give them paid, supervised fieldwork on live projects.",
      },
      {
        title:
          "Deliver community learning through sessions and printed guides, with a school pilot where approved.",
      },
      {
        title: "Publish an open training toolkit that other institutions can reuse.",
      },
    ],
    deliverables: [
      ["Trained cohort of paid youth researchers", "Fellows", "2027 to 2028"],
      ["Open training toolkit", "Universities, NGOs", "2028 to 2030"],
      ["Community learning sessions and printed guides", "Farmers, market unions", "2028"],
      ["School pilot, where approved", "Students, teachers", "2028"],
    ],
    deliverableHeadings: ["Deliverable", "Who benefits", "Timing"],
    expectedImpact:
      "We expect a group of young people with practical research skills and field experience, communities better informed about food safety and climate, and a freely available toolkit that spreads the approach.",
    steps: [
      {
        title: "1. Design",
        label: "Design",
        description:
          "Curriculum, selection criteria, pay rates, safeguarding and a university partner.",
        note: "2027 · Planned",
      },
      {
        title: "2. First cohort",
        label: "First cohort",
        description:
          "Training followed by paid fieldwork, supervised by Desmosome biostatisticians.",
        note: "2027 to 2028 · Planned",
      },
      {
        title: "3. Community learning",
        label: "Community learning",
        description:
          "Sessions with cooperatives and market unions, and a school pilot where approved.",
        note: "2028 · Planned",
      },
      {
        title: "4. Open toolkit and scale",
        label: "Open toolkit and scale",
        description:
          "Publish the toolkit, run a second cohort, and extend to other universities and communities.",
        note: "2028 to 2030 · Planned",
      },
    ],
    safeguards: `${safeguards} Any work with minors needs school approval and parental consent.`,
    stepStyle: "B",
  },
];
