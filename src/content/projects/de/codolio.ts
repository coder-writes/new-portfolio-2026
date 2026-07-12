import thumbnail from "../../../assets/thumbnails/streakon.webp";
import type { ProjectContent } from "../../types";

export default {
  title: "Codolio",
  theme: "dark",
  tags: ["react", "node", "postgresql", "redis"],
  videoBorder: false,
  description:
    "Software Development Engineer (SDE) Intern bei Codolio. Architektur und Produktivsetzung eines hochauflösenden Drag-and-Drop Sheet-Orchestrierungs-Frameworks.<br/><br/>Reduzierte die Erstellungszeit von Sheets um ca. 40% und entwickelte eine telemetriegesteuerte Onboarding-Infrastruktur, die die Aktivierung neuer Benutzer um ca. 25% verbesserte.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "Codolio",
        caption: "Codolio-Plattform",
      },
    },
  ],
} as const satisfies ProjectContent;
