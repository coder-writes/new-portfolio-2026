import thumbnail from "../../../assets/thumbnails/calculator.png";
import type { ProjectContent } from "../../types";

export default {
  title: "Calculator App",
  theme: "dark",
  tags: ["react","chartjs"],
  videoBorder: false,
  description:
    "A functional calculator app built with modern web technologies.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "Calculator App",
        caption: "Calculator App",
      },
    },
    
    {
      type: "text",
      props: {
        text: `<a href="https://calculator-app-one-beige.vercel.app/" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">Live Demo</a>`
      }
    },
    
    {
      type: "text",
      props: {
        text: `<a href="https://github.com/coder-writes/calculator-app" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">GitHub Repository</a>`
      }
    },
  ],
} as const satisfies ProjectContent;
