export type TagVariant =
  | "three"
  | "websockets"
  | "react"
  | "redis"
  | "gray"
  | "html"
  | "css"
  | "javascript"
  | "node"
  | "next"
  | "kubernetes"
  | "postgresql"
  | "ogl"
  | "glsl"
  | "go"
  | "rust"
  | "api"
  | "geolocation"
  | "chartjs"
  | "nodemailer"
  | "gemini"
  | "tailwind"
  | "mongodb"
  | "express"
  | "jwt"
  | "webscraping"
  | "framer"
  | "router"
  | "speech"
  | "email"
  | "helmet"
  | "leetcode"
  | "python"
  | "openai"
  | "twitter";

export const tagLabels = {
  three: "Three.js",
  websockets: "WebSockets",
  react: "React",
  redis: "Redis",
  gray: "Gray",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  node: "Node.js",
  next: "Next.js",
  kubernetes: "Kubernetes",
  postgresql: "PostgreSQL",
  ogl: "OGL.js",
  glsl: "GLSL",
  go: "Go",
  rust: "Rust",

  api: "API",
  geolocation: "Geolocation",
  chartjs: "Chart.js",
  nodemailer: "Nodemailer",
  gemini: "Gemini",
  tailwind: "Tailwind CSS",
  mongodb: "MongoDB",
  express: "Express.js",
  jwt: "JWT",
  webscraping: "Web Scraping",
  framer: "Framer Motion",
  router: "React Router",
  speech: "Speech API",
  email: "Email",
  helmet: "Helmet",
  leetcode: "Leetcode API",
  python: "Python",
  openai: "OpenAI",
  twitter: "Twitter API",} as const satisfies Record<TagVariant, string>;
