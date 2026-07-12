import thumbnail from "../../../assets/thumbnails/devTinder.png";
import type { ProjectContent } from "../../types";

export default {
  title: "DevTinder",
  theme: "dark",
  tags: ["react","express","tailwind","node","mongodb","jwt"],
  videoBorder: false,
  description:
    "A full-stack web application inspired by Airbnb, allowing users to explore, list. Features include user authentication, listing management, image uploads, and interactive maps.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "DevTinder",
        caption: "DevTinder",
      },
    },
    
    {
      type: "text",
      props: {
        text: `<a href="https://devTinder.engineer" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">Live Demo</a>`
      }
    },
    
    {
      type: "text",
      props: {
        text: `<a href="https://github.com/coder-writes/devTinder-frontend-main" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">GitHub Repository</a>`
      }
    },
  ],
} as const satisfies ProjectContent;
