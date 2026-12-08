const cp = require('child_process');
const oldHtml = cp.execSync('git show origin/motor-reservas:index.html', { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });

const re = /<section[^>]*id="([^"]+)"/g;
let m;
console.log('Original sections in origin/motor-reservas:index.html:');
while ((m = re.exec(oldHtml)) !== null) {
    console.log(`- #${m[1]}`);
}
