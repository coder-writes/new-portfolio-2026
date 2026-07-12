import thumbnail from "../../../assets/thumbnails/leetcode.png";
import type { ProjectContent } from "../../types";

export default {
  title: "Leetcode Roaster",
  theme: "dark",
  tags: ["react","leetcode","gemini","tailwind"],
  videoBorder: false,
  description:
    "A Web Application that generated a personalized roast for comparing the leetcode profiles of two users. It fetches data from the Leetcode API and generates a humorous roast based on their coding activity and performance.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "Leetcode Roaster",
        caption: "Leetcode Roaster",
      },
    },
    
    {
      type: "text",
      props: {
        text: `<a href="https://leetcode-roaster.vercel.app" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">Live Demo</a>`
      }
    },
    
  ],
} as const satisfies ProjectContent;
