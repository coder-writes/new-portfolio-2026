import thumbnail from "../../../assets/thumbnails/cubewar.webp";
import type { ProjectContent } from "../../types";

export default {
  title: "Vektor",
  theme: "dark",
  tags: ["go", "rust", "kubernetes"],
  videoBorder: false,
  description:
    "Observability-Plattform für verteilte Systeme mit eBPF-Sonden zur Erfassung von Kernel-Metriken ohne Overhead.<br/><br/>Kombiniert mit einem Temporal Graph Neural Network zur Erkennung von Anomalien in Service-zu-Service-Kommunikationsmustern.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "Vektor",
        caption: "Vektor Observability",
      },
    },
  ],
} as const satisfies ProjectContent;
