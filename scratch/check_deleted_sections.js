const cp = require('child_process');
const diff = cp.execSync('git diff origin/motor-reservas index.html', { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });

const deletedSections = [];
const lines = diff.split('\n');
for (const line of lines) {
    if (line.startsWith('-') && !line.startsWith('---')) {
        const m = line.match(/<section[^>]*id="([^"]+)"/);
        if (m) deletedSections.push(m[1]);
    }
}
console.log('Deleted sections:', deletedSections);
