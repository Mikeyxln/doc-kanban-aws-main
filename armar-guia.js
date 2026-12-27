// Arma index.html: incrusta las capturas de ./capturas y el contenido de ../kanban-deploy.
// Uso:  node armar-guia.js
const fs = require('fs');
const path = require('path');

const leer = (...p) => fs.readFileSync(path.join(__dirname, ...p));
const escapar = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const html = leer('guia.template.html').toString('utf8')
  .replace(/\{\{IMG:([^}]+)\}\}/g, (_, f) => 'data:image/png;base64,' + leer('capturas', f).toString('base64'))
  .replace(/\{\{FILE:([^}]+)\}\}/g, (_, f) => escapar(leer('..', 'kanban-deploy', f).toString('utf8').trimEnd()));

fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('index.html listo (' + Math.round(html.length / 1024) + ' KB)');
