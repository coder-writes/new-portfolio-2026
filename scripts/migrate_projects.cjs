const fs = require('fs');
const path = require('path');

const projects = [
  {
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    description: "A comprehensive weather dashboard showing real-time conditions and forecasts.",
    image: "weatherapp.png",
    technologies: ["HTML" ,"CSS" , "JS", "OpenWeather API", "Geolocation"],
    github: "https://github.com/coder-writes/weather-app",
    live: "",
  },
  {
    slug: "calculator-app",
    title: "Calculator App",
    description: "A functional calculator app built with modern web technologies.",
    image: "calculator.png",
    technologies: ["React", "Chart.js"],
    github: "https://github.com/coder-writes/calculator-app",
    live: "https://calculator-app-one-beige.vercel.app/",
  },
  {
    slug: "vortex-blogs",
    title: "Vortex Blogs",
    description: "A blogging platform that allows users to create, read, and comment on tech blogs. Features include user authentication, rich text editor, and responsive design.",
    image: "vortexblogs.png",
    technologies: ["React", "NODEMAILER", "GEMINI API", "Tailwind CSS", "Node.js", "MONGODB","Express.js" , "JWT"],
    github: "https://github.com/coder-writes/vortex-blogs",
    live: "https://vortex.risshi.me/",
  },
  {
    slug: "devtinder",
    title: "DevTinder",
    description: "A full-stack web application inspired by Airbnb, allowing users to explore, list. Features include user authentication, listing management, image uploads, and interactive maps.",
    image: "devTinder.png",
    technologies: ["React", "Express.js","Tailwind CSS", "Node.js", "MongoDB", "JWT"],
    github: "https://github.com/coder-writes/devTinder-frontend-main",
    live: "https://devTinder.engineer",
  },
  {
    slug: "simon-game",
    title: "Simon Game",
    description: "A fun and interactive game where players must repeat a sequence of colors and sounds. Built with HTML, CSS, and JavaScript.",
    image: "Simon.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/coder-writes/simon-game-final",
    live: "https://simon-game-final.vercel.app/",
  },
  {
    slug: "portfolio",
    title: "Portfolio Website",
    description: "A modern, responsive portfolio website with smooth animations, dark theme, and interactive elements. Built with performance and accessibility in mind.",
    image: "portfolio.png",
    technologies: ["React", "Web Scraping", "Tailwind CSS", "Framer Motion","React Router"],
    github: "#",
    live: "https://risshi.me",
  },
  {
    slug: "english-tutor",
    title: "English Tutor Chat Application",
    description: "A modern chat application powered by AI with real-time messaging, smart responses, and conversation history. Built with cutting-edge technologies.",
    image: "english-tutor.png",
    technologies: ["React", "Gemini API", "WebSockets", "SpeechRecognition APIs"],
    github: "http://github.com/coder-writes/english-tutor-ai",
    live: "https://englishtips.shop",
  },
  {
    slug: "ptsc",
    title: "Programming Club Website",
    description: "A dynamic website for a programming club, featuring event calendars, member Profiles, event registration, results of coding competitions and a centralized leaderboard system for tracking studetns progress all coding platforms,and a resources section with curated learning materials.",
    image: "ptsc.png",
    technologies: ["React", "Node.js","Email automation", "MongoDB", "Express.js", "Tailwind CSS"],
    github: "",
    live: "https://ptsc.app",
  },
  {
    slug: "codestats",
    title: "Codestats API Integration",
    description: "Codestats API integration project that fetches and displays coding activity data from various platforms like codechef, codeforces, leetcode,geeksforgeeks etc.",
    image: "codestats.png",
    technologies: ["Node.js", "Express.js","helmet"],
    github: "",
    live: "https://codestats-api.vercel.app",
  },
  {
    slug: "leetcode-roaster",
    title: "Leetcode Roaster",
    description: "A Web Application that generated a personalized roast for comparing the leetcode profiles of two users. It fetches data from the Leetcode API and generates a humorous roast based on their coding activity and performance.",
    image: "leetcode.png",
    technologies: ["React", "Leetcode API", "Gemini API", "Tailwind CSS"],
    github: "",
    live: "https://leetcode-roaster.vercel.app",
  }
];

const EN_DIR = path.join(__dirname, '..', 'src', 'content', 'projects', 'en');

if (!fs.existsSync(EN_DIR)) {
  fs.mkdirSync(EN_DIR, { recursive: true });
}

projects.forEach(p => {
  const content = `import thumbnail from "../../../assets/thumbnails/${p.image}";
import type { ProjectContent } from "../../types";

export default {
  title: "${p.title}",
  theme: "dark",
  tags: ${JSON.stringify(p.technologies)},
  videoBorder: false,
  description:
    "${p.description.replace(/"/g, '\\"')}",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "${p.title}",
        caption: "${p.title}",
      },
    },
    ${p.live ? `
    {
      type: "text",
      props: {
        content: \`<a href="${p.live}" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">Live Demo</a>\`
      }
    },` : ''}
    ${p.github && p.github !== '#' ? `
    {
      type: "text",
      props: {
        content: \`<a href="${p.github}" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-400); text-decoration:underline;">GitHub Repository</a>\`
      }
    },` : ''}
  ],
} as const satisfies ProjectContent;
`;

  fs.writeFileSync(path.join(EN_DIR, `${p.slug}.ts`), content);
});

// Update previews/en.ts
const PREVIEWS_FILE = path.join(__dirname, '..', 'src', 'content', 'projects', 'previews', 'en.ts');

const previewImports = projects.map(p => `import ${p.slug.replace(/-/g, '')}Img from "../../../assets/thumbnails/${p.image}";`).join('\n');
const previewData = projects.map(p => `  {
    id: "${p.slug}",
    title: "${p.title}",
    tags: ${JSON.stringify(p.technologies)},
    thumbnail: ${p.slug.replace(/-/g, '')}Img,
  },`).join('\n');

const previewsContent = `import type { ProjectPreview } from "../../types";
${previewImports}
// Keep existing ones if you want, but we will just overwrite for now
import aiTweetBotImg from "../../../assets/thumbnails/quibbo.webp";
import codolioImg from "../../../assets/thumbnails/sharkie.webp";
import vektorImg from "../../../assets/thumbnails/cubewar.webp";

export default [
${previewData}
  {
    id: "ai-tweet-bot",
    title: "AI Tweet Bot",
    tags: ["python", "openai", "twitter api"],
    thumbnail: aiTweetBotImg,
  },
  {
    id: "codolio",
    title: "Codolio",
    tags: ["react", "node.js", "mongodb"],
    thumbnail: codolioImg,
  },
  {
    id: "vektor",
    title: "Vektor",
    tags: ["go", "rust", "kubernetes"],
    thumbnail: vektorImg,
  },
] as const satisfies ProjectPreview[];
`;

fs.writeFileSync(PREVIEWS_FILE, previewsContent);

// Update index.ts
const INDEX_FILE = path.join(__dirname, '..', 'src', 'content', 'projects', 'index.ts');
const newIds = projects.map(p => `"${p.slug}"`);
const allIds = [...newIds, '"ai-tweet-bot"', '"codolio"', '"vektor"'].join(', ');

const indexContent = `// Map project IDs to their content modules
export const projectIds = [${allIds}] as const;

export type ProjectId = (typeof projectIds)[number];

// These functions return promises for dynamic imports
export const projectsEn = {
${projects.map(p => `  "${p.slug}": () => import("./en/${p.slug}"),`).join('\n')}
  "ai-tweet-bot": () => import("./en/ai-tweet-bot"),
  "codolio": () => import("./en/codolio"),
  "vektor": () => import("./en/vektor"),
} as const;

export const projectsDe = {
${projects.map(p => `  "${p.slug}": () => import("./en/${p.slug}"),`).join('\n')} // Fallback to en
  "ai-tweet-bot": () => import("./en/ai-tweet-bot"),
  "codolio": () => import("./en/codolio"),
  "vektor": () => import("./en/vektor"),
} as const;
`;

fs.writeFileSync(INDEX_FILE, indexContent);
console.log("Migration complete!");
