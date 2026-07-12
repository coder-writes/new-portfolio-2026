const fs = require('fs');

const files = [
  'public/privacy.html',
  'public/legal.html',
  'public/de/privacy.html',
  'public/de/legal.html',
  'README.md',
  'license.md'
];

files.forEach(f => {
  if (fs.existsSync(f)) {
    let content = fs.readFileSync(f, 'utf8');
    content = content.replace(/David Heckhoff/g, 'Rishi Verma');
    content = content.replace(/David/g, 'Rishi');
    content = content.replace(/david-hckh\.com/g, 'risshi.me');
    content = content.replace(/me@david-hckh\.com/g, 'Vrishi7654@gmail.com');
    fs.writeFileSync(f, content);
  }
});
