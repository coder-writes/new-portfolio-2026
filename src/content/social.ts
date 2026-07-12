export const social = [
  { url: "mailto:Vrishi7654@gmail.com", name: "mail" },
  { url: "https://github.com/coder-writes", name: "github" },
  { url: "https://www.linkedin.com/in/rishi-verma-2144b2259/", name: "linkedin" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];
