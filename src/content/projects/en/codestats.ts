import thumbnail from "../../../assets/thumbnails/codestats.png";
import type { ProjectContent } from "../../types";

export default {
  title: "Codestats API Integration",
  theme: "dark",
  tags: ["node","express","helmet"],
  videoBorder: false,
  description:
    "Codestats API integration project that fetches and displays coding activity data from various platforms like codechef, codeforces, leetcode,geeksforgeeks etc.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "Codestats API Integration",
        caption: "Codestats API Integration",
      },
    },
    
    {
      type: "text",
      props: {
        text: `<a href="https://codestats-api.vercel.app" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">Live Demo</a>`
      }
    },
    
  ],
} as const satisfies ProjectContent;
