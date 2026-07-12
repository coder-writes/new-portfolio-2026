import thumbnail from "../../../assets/thumbnails/weatherapp.png";
import type { ProjectContent } from "../../types";

export default {
  title: "Weather Dashboard",
  theme: "dark",
  tags: ["html","css","javascript","api","geolocation"],
  videoBorder: false,
  description:
    "A comprehensive weather dashboard showing real-time conditions and forecasts.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "Weather Dashboard",
        caption: "Weather Dashboard",
      },
    },
    
    
    {
      type: "text",
      props: {
        text: `<a href="https://github.com/coder-writes/weather-app" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">GitHub Repository</a>`
      }
    },
  ],
} as const satisfies ProjectContent;
