import type { ProjectPreview } from "../../types";
import weatherdashboardImg from "../../../assets/thumbnails/weatherapp.png";
import calculatorappImg from "../../../assets/thumbnails/calculator.png";
import vortexblogsImg from "../../../assets/thumbnails/vortexblogs.png";
import devtinderImg from "../../../assets/thumbnails/devTinder.png";
import simongameImg from "../../../assets/thumbnails/Simon.png";
import portfolioImg from "../../../assets/thumbnails/portfolio.png";
import englishtutorImg from "../../../assets/thumbnails/english-tutor.png";
import ptscImg from "../../../assets/thumbnails/ptsc.png";
import codestatsImg from "../../../assets/thumbnails/codestats.png";
import leetcoderoasterImg from "../../../assets/thumbnails/leetcode.png";

export default [
  {
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    description: "Migrated Project",
    thumbnail: weatherdashboardImg,
  },
  {
    slug: "calculator-app",
    title: "Calculator App",
    description: "Migrated Project",
    thumbnail: calculatorappImg,
  },
  {
    slug: "vortex-blogs",
    title: "Vortex Blogs",
    description: "Migrated Project",
    thumbnail: vortexblogsImg,
  },
  {
    slug: "devtinder",
    title: "DevTinder",
    description: "Migrated Project",
    thumbnail: devtinderImg,
  },
  {
    slug: "simon-game",
    title: "Simon Game",
    description: "Migrated Project",
    thumbnail: simongameImg,
  },
  {
    slug: "portfolio",
    title: "Portfolio Website",
    description: "Migrated Project",
    thumbnail: portfolioImg,
  },
  {
    slug: "english-tutor",
    title: "English Tutor Chat Application",
    description: "Migrated Project",
    thumbnail: englishtutorImg,
  },
  {
    slug: "ptsc",
    title: "Programming Club Website",
    description: "Migrated Project",
    thumbnail: ptscImg,
  },
  {
    slug: "codestats",
    title: "Codestats API Integration",
    description: "Migrated Project",
    thumbnail: codestatsImg,
  },
  {
    slug: "leetcode-roaster",
    title: "Leetcode Roaster",
    description: "Migrated Project",
    thumbnail: leetcoderoasterImg,
  },
] as const satisfies ProjectPreview[];
