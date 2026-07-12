import thumbnail from "../../../assets/thumbnails/Simon.png";
import type { ProjectContent } from "../../types";

export default {
  title: "Simon Game",
  theme: "dark",
  tags: ["html","css","javascript"],
  videoBorder: false,
  description:
    "A fun and interactive game where players must repeat a sequence of colors and sounds. Built with HTML, CSS, and JavaScript.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "Simon Game",
        caption: "Simon Game",
      },
    },
    
    {
      type: "text",
      props: {
        text: `<a href="https://simon-game-final.vercel.app/" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">Live Demo</a>`
      }
    },
    
    {
      type: "text",
      props: {
        text: `<a href="https://github.com/coder-writes/simon-game-final" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">GitHub Repository</a>`
      }
    },
  ],
} as const satisfies ProjectContent;
