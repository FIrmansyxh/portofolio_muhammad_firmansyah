/* Generate crawlable social previews for the static GitHub Pages deployment. */
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.resolve(__dirname, '..');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/projects-data.js'), 'utf8'), context);
const template = fs.readFileSync(path.join(root, 'project.html'), 'utf8');
const site = 'https://firmansyxh.github.io/portofolio_muhammad_firmansyah/';
const escape = value => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
fs.mkdirSync(path.join(root, 'projects'), { recursive: true });
for (const project of context.window.PORTFOLIO_PROJECTS) {
  const title = escape(project.title + ' | Muhammad Firmansyah');
  const description = escape(project.summary || project.overview[0]);
  const url = site + 'projects/' + encodeURIComponent(project.id) + '.html';
  const image = site + project.cover;
  const page = template
    .replace('<html lang="en">', `<html lang="en" data-project-id="${escape(project.id)}">`)
    .replace('<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n  <base href="../" />')
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${image}" />\n  <meta property="og:url" content="${url}" />\n  <link rel="canonical" href="${url}" />\n  <meta name="twitter:title" content="${title}" />\n  <meta name="twitter:description" content="${description}" />\n  <meta name="twitter:image" content="${image}" />`)
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`);
  fs.writeFileSync(path.join(root, 'projects', project.id + '.html'), page);
}
console.log(`Generated ${context.window.PORTFOLIO_PROJECTS.length} project pages.`);
