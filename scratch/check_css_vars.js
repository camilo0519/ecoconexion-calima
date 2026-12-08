const fs = require('fs');
const css = fs.readFileSync('assets/css/styles.css', 'utf8');

const m = css.match(/--bg-light:[^;]+;/);
console.log('Definition of --bg-light:', m ? m[0] : 'not found');

const m2 = css.match(/--bg-dark:[^;]+;/);
console.log('Definition of --bg-dark:', m2 ? m2[0] : 'not found');
