// Map project IDs to their content modules
export const projectIds = ["weather-dashboard", "calculator-app", "vortex-blogs", "devtinder", "simon-game", "portfolio", "english-tutor", "ptsc", "codestats", "leetcode-roaster"] as const;

export type ProjectId = (typeof projectIds)[number];

// These functions return promises for dynamic imports
export const projectsEn = {
  "weather-dashboard": () => import("./en/weather-dashboard"),
  "calculator-app": () => import("./en/calculator-app"),
  "vortex-blogs": () => import("./en/vortex-blogs"),
  "devtinder": () => import("./en/devtinder"),
  "simon-game": () => import("./en/simon-game"),
  "portfolio": () => import("./en/portfolio"),
  "english-tutor": () => import("./en/english-tutor"),
  "ptsc": () => import("./en/ptsc"),
  "codestats": () => import("./en/codestats"),
  "leetcode-roaster": () => import("./en/leetcode-roaster"),
} as const;

export const projectsDe = {
  "weather-dashboard": () => import("./en/weather-dashboard"),
  "calculator-app": () => import("./en/calculator-app"),
  "vortex-blogs": () => import("./en/vortex-blogs"),
  "devtinder": () => import("./en/devtinder"),
  "simon-game": () => import("./en/simon-game"),
  "portfolio": () => import("./en/portfolio"),
  "english-tutor": () => import("./en/english-tutor"),
  "ptsc": () => import("./en/ptsc"),
  "codestats": () => import("./en/codestats"),
  "leetcode-roaster": () => import("./en/leetcode-roaster"), // Fallback to en
} as const;

export const projectModules = {
  en: projectsEn,
  de: projectsDe,
} as const;
