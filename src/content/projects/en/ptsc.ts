import thumbnail from "../../../assets/thumbnails/ptsc.png";
import type { ProjectContent } from "../../types";

export default {
  title: "Programming Club Website",
  theme: "dark",
  tags: ["react","node","email","mongodb","express","tailwind"],
  videoBorder: false,
  description:
    "A dynamic website for a programming club, featuring event calendars, member Profiles, event registration, results of coding competitions and a centralized leaderboard system for tracking studetns progress all coding platforms,and a resources section with curated learning materials.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "Programming Club Website",
        caption: "Programming Club Website",
      },
    },
    
    {
      type: "text",
      props: {
        text: `<a href="https://ptsc.app" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">Live Demo</a>`
      }
    },
    
  ],
} as const satisfies ProjectContent;
