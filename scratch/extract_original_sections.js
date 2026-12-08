const cp = require('child_process');
const oldHtml = cp.execSync('git show origin/motor-reservas:index.html', { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });

const startIndex = oldHtml.indexOf('<section id="pilares"');
const endIndex = oldHtml.indexOf('<section id="galeria"');

console.log('Block length:', endIndex - startIndex);
console.log('Start snippet:', oldHtml.substring(startIndex, startIndex + 300));
console.log('End snippet:', oldHtml.substring(endIndex - 300, endIndex));
