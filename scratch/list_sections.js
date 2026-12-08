const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const re = /<section[^>]*id="([^"]+)"/g;
let m;
let count = 1;
while ((m = re.exec(html)) !== null) {
    console.log(`${count++}. #${m[1]}`);
}
