const fs = require('fs');
let content = fs.readFileSync('src/content/projects/previews/en.ts', 'utf8');
content = content.replace(/id: /g, 'slug: ');
content = content.replace(/tags: \[(.*?)\]/g, 'description: "Migrated Project"');
fs.writeFileSync('src/content/projects/previews/en.ts', content);
