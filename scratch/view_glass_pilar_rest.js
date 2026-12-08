const fs = require('fs');
const css = fs.readFileSync('assets/css/styles.css', 'utf8');

const idx = css.indexOf('.pilar-glass-card p');
console.log(css.substring(idx, idx + 1500));
