import thumbnail from "../../../assets/thumbnails/quibbo.webp";
import type { ProjectContent } from "../../types";

export default {
  title: "AI Tech Trends Automation",
  theme: "light",
  tags: ["node", "javascript"],
  videoBorder: false,
  description:
    "Ein n8n-basierter Workflow, der HackerNews und Reddit auf trendige Technologiethemen überwacht.<br/><br/>Leitet sie durch Gemini 2.0 Flash, um prägnante und ansprechende Tweet-Threads zu generieren, und postet sie automatisch auf X.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "AI Bot",
        caption: "AI Tweet Bot",
      },
    },
  ],
} as const satisfies ProjectContent;
