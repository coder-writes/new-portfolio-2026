const fs = require('fs');
const path = require('path');

// 1. Update tagVariants.ts
const tagFile = 'src/components/tagVariants.ts';
let tagContent = fs.readFileSync(tagFile, 'utf8');

const newTags = {
  'api': 'API',
  'geolocation': 'Geolocation',
  'chartjs': 'Chart.js',
  'nodemailer': 'Nodemailer',
  'gemini': 'Gemini',
  'tailwind': 'Tailwind CSS',
  'mongodb': 'MongoDB',
  'express': 'Express.js',
  'jwt': 'JWT',
  'webscraping': 'Web Scraping',
  'framer': 'Framer Motion',
  'router': 'React Router',
  'speech': 'Speech API',
  'email': 'Email',
  'helmet': 'Helmet',
  'leetcode': 'Leetcode API',
  'python': 'Python',
  'openai': 'OpenAI',
  'twitter': 'Twitter API'
};

let variants = tagContent.match(/export type TagVariant =([^;]+);/)[1];
Object.keys(newTags).forEach(t => variants += `\n  | "${t}"`);
tagContent = tagContent.replace(/export type TagVariant =([^;]+);/, `export type TagVariant =${variants};`);

let labels = tagContent.match(/export const tagLabels = {([^}]+)}/)[1];
Object.entries(newTags).forEach(([k, v]) => labels += `\n  ${k}: "${v}",`);
tagContent = tagContent.replace(/export const tagLabels = {([^}]+)}/, `export const tagLabels = {${labels}}`);

fs.writeFileSync(tagFile, tagContent);

// 2. Fix Project TS files
const tagMap = {
  "HTML": "html",
  "CSS": "css",
  "JS": "javascript",
  "JavaScript": "javascript",
  "React": "react",
  "Node.js": "node",
  "OpenWeather API": "api",
  "Geolocation": "geolocation",
  "Chart.js": "chartjs",
  "NODEMAILER": "nodemailer",
  "GEMINI API": "gemini",
  "Gemini API": "gemini",
  "Tailwind CSS": "tailwind",
  "MONGODB": "mongodb",
  "MongoDB": "mongodb",
  "Express.js": "express",
  "JWT": "jwt",
  "Web Scraping": "webscraping",
  "Framer Motion": "framer",
  "React Router": "router",
  "WebSockets": "websockets",
  "SpeechRecognition APIs": "speech",
  "Email automation": "email",
  "helmet": "helmet",
  "Leetcode API": "leetcode",
  "python": "python",
  "openai": "openai",
  "twitter api": "twitter"
};

const enDir = 'src/content/projects/en';
const files = fs.readdirSync(enDir);
for (const file of files) {
  if (file.endsWith('.ts')) {
    const filePath = path.join(enDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Fix tags
    content = content.replace(/tags: (\[.*?\]),/s, (match, tagsStr) => {
      let tags = [];
      try { tags = JSON.parse(tagsStr.replace(/'/g, '"')); } catch(e) { return match; }
      const mappedTags = tags.map(t => tagMap[t] || "gray");
      return `tags: ${JSON.stringify(mappedTags)},`;
    });

    // Fix component props (content -> text) for 'text' components
    content = content.replace(/type: "text",\s*props: {\s*content:/g, 'type: "text",\n      props: {\n        text:');

    fs.writeFileSync(filePath, content);
  }
}
