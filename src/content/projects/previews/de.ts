import thumbnailStreakon from "../../../assets/thumbnails/streakon.webp";
import thumbnailCubeWar from "../../../assets/thumbnails/cubewar.webp";
import thumbnailQuibbo from "../../../assets/thumbnails/quibbo.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Codolio",
    slug: "codolio",
    thumbnail: thumbnailStreakon,
    description: "Social Coding-Plattform",
  },
  {
    title: "Vektor",
    slug: "vektor",
    thumbnail: thumbnailCubeWar,
    description: "Observability-Plattform",
  },
  {
    title: "AI Tweet Bot",
    slug: "ai-tweet-bot",
    thumbnail: thumbnailQuibbo,
    description: "Content-Automatisierung",
  },
] as const satisfies ProjectPreview[];
