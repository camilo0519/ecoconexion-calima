const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace('href="assets/css/styles.css?v=3.9"', 'href="assets/css/styles.css?v=4.0"');
fs.writeFileSync('index.html', html, 'utf8');
console.log('Cache-busted styles.css to v=4.0!');
