import thumbnail from "../../../assets/thumbnails/portfolio.png";
import type { ProjectContent } from "../../types";

export default {
  title: "Portfolio Website",
  theme: "dark",
  tags: ["react","webscraping","tailwind","framer","router"],
  videoBorder: false,
  description:
    "A modern, responsive portfolio website with smooth animations, dark theme, and interactive elements. Built with performance and accessibility in mind.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "Portfolio Website",
        caption: "Portfolio Website",
      },
    },
    
    {
      type: "text",
      props: {
        text: `<a href="https://risshi.me" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">Live Demo</a>`
      }
    },
    
  ],
} as const satisfies ProjectContent;
