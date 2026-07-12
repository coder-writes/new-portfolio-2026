import thumbnail from "../../../assets/thumbnails/vortexblogs.png";
import type { ProjectContent } from "../../types";

export default {
  title: "Vortex Blogs",
  theme: "dark",
  tags: ["react","nodemailer","gemini","tailwind","node","mongodb","express","jwt"],
  videoBorder: false,
  description:
    "A blogging platform that allows users to create, read, and comment on tech blogs. Features include user authentication, rich text editor, and responsive design.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "Vortex Blogs",
        caption: "Vortex Blogs",
      },
    },
    
    {
      type: "text",
      props: {
        text: `<a href="https://vortex.risshi.me/" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">Live Demo</a>`
      }
    },
    
    {
      type: "text",
      props: {
        text: `<a href="https://github.com/coder-writes/vortex-blogs" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">GitHub Repository</a>`
      }
    },
  ],
} as const satisfies ProjectContent;
