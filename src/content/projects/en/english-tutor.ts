import thumbnail from "../../../assets/thumbnails/english-tutor.png";
import type { ProjectContent } from "../../types";

export default {
  title: "English Tutor Chat Application",
  theme: "dark",
  tags: ["react","gemini","websockets","speech"],
  videoBorder: false,
  description:
    "A modern chat application powered by AI with real-time messaging, smart responses, and conversation history. Built with cutting-edge technologies.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "English Tutor Chat Application",
        caption: "English Tutor Chat Application",
      },
    },
    
    {
      type: "text",
      props: {
        text: `<a href="https://englishtips.shop" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">Live Demo</a>`
      }
    },
    
    {
      type: "text",
      props: {
        text: `<a href="http://github.com/coder-writes/english-tutor-ai" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">GitHub Repository</a>`
      }
    },
  ],
} as const satisfies ProjectContent;
