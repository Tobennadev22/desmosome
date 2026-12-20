const iconPaths = {
  compass: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM15.5 8.5l-2 5-5 2 2-5 5-2Z",
  pen: "M4 20l1-4L17 4l3 3L8 19l-4 1ZM14 7l3 3",
  shield: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3ZM8.5 12l2.5 2.5L16 9.5",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10Z",
  code: "M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14",
  data: "M4 6c0-1.5 3.6-3 8-3s8 1.5 8 3-3.6 3-8 3-8-1.5-8-3ZM4 6v6c0 1.5 3.6 3 8 3s8-1.5 8-3V6M4 12v6c0 1.5 3.6 3 8 3s8-1.5 8-3v-6",
  chat: "M4 5h16v11H9l-5 4V5Z",
  doc: "M6 3h9l4 4v14H6V3ZM15 3v4h4M9 12h6M9 16h6",
  mic: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM6 11a6 6 0 0 0 12 0M12 17v4",
  layers: "M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5",
  sparkle: "M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  book: "M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4V5ZM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6V5Z",
  plane: "M3 11l18-8-8 18-2-8-8-2Z",
  quote: "M5 8h5v5H7a2 2 0 0 0 2 3M14 8h5v5h-3a2 2 0 0 0 2 3",
  check: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8 12l3 3 5-6",
  folder: "M3 6h6l2 2h10v11H3V6Z",
  palette:
    "M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4-4-8-9-8Z",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4",
  flask: "M9 3h6M10 3v6L5 19a1 1 0 0 0 1 2h12a1 1 0 0 0 1-2l-5-10V3",
  landmark: "M3 9l9-5 9 5M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18",
  wrench: "M15 4a5 5 0 0 0-4 7l-7 7 2 2 7-7a5 5 0 0 0 7-4l-3 3-3-1-1-3 3-3Z",
  sprout: "M12 21v-8M12 13c0-4-3-6-7-6 0 4 3 6 7 6ZM12 13c0-3 2-5 6-5 0 3-2 5-6 5Z",
  leaf: "M5 19c0-8 5-14 14-14 0 9-5 14-14 14ZM5 19l8-8",
  cloud: "M7 18a4 4 0 0 1-.5-8 5 5 0 0 1 9.5-1.5A4 4 0 0 1 17 18H7Z",
  users:
    "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M17 11a2.5 2.5 0 1 0 0-5M21 19c0-2.5-1.5-4.3-4-4.8",
  cap: "M2 9l10-5 10 5-10 5-10-5ZM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5",
  briefcase: "M3 8h18v12H3V8ZM9 8V5h6v3M3 14h18",
  basket: "M3 9h18l-2 11H5L3 9ZM8 9l3-5M16 9l-3-5",
  share:
    "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.5 10.5l7-4M8.5 13.5l7 4",
};

// The first matching rule wins, so order matters.
const iconRules = [
  [/speech|voice|story/, "mic"],
  [/report|output|manuscript|proposal|policy papers|decision/, "doc"],
  [/knowledge|guide/, "book"],
  [/policy|publication/, "landmark"],
  [/submi|track/, "plane"],
  [/\bfit\b|audience/, "target"],
  [/citation|reference/, "quote"],
  [/farmer-chosen|measure|adaptation/, "sprout"],
  [/ecosystem|biodiversity/, "leaf"],
  [/climate|risk/, "cloud"],
  [/community|people|cohort/, "users"],
  [/train|skill|school|learn/, "cap"],
  [/paid|experience/, "briefcase"],
  [/tool|pilot|practical|build/, "wrench"],
  [/market|food|safer/, "basket"],
  [/sharing|resources/, "share"],
  [/method|evidence plan|empirical research/, "compass"],
  [/reproduc|model|code/, "code"],
  [/compliance|integrity/, "shield"],
  [/accura/, "check"],
  [/data|dataset|survey|audit|evidence/, "data"],
  [/understand|explain|control/, "bulb"],
  [/interpret|plain|language/, "chat"],
  [/structure|argument|synthesis|comparative/, "layers"],
  [/polish|clear|message/, "sparkle"],
  [/file|reusable/, "folder"],
  [/design|illustrat|visual|graphic|chart|poster|abstract/, "palette"],
  [/book|thesis|literature|journal|academic/, "book"],
  [/case|review|scoping|concept/, "search"],
  [/trial/, "flask"],
  [/writ|essay|edit|format|draft|letter|statement|refine/, "pen"],
];

const fallbackIcons = ["compass", "layers", "sparkle", "target"];

/** Picks an icon from keywords in the label; `index` varies the fallback. */
export function getIconPath(label, index) {
  const text = label.replace(/^Objective \d: /, "");
  const match = iconRules.find(([pattern]) => pattern.test(text));
  const name = match ? match[1] : fallbackIcons[index % fallbackIcons.length];
  return iconPaths[name];
}
