const fs = require('fs');
const path = require('path');

function searchInFile(filePath) {
    try {
        const text = fs.readFileSync(filePath, 'utf8');
        if (/aventura\s+y\s+agua/i.test(text)) {
            console.log('Found in:', filePath);
            const lines = text.split('\n');
            lines.forEach((l, i) => {
                if (/aventura\s+y\s+agua/i.test(l)) {
                    console.log(`Line ${i + 1}: ${l.trim()}`);
                }
            });
        }
    } catch (e) {}
}

function walk(dir) {
    const files = fs.readdirSync(dir);
    for (const f of files) {
        if (f === 'node_modules' || f === '.git' || f === '.gemini') continue;
        const full = path.join(dir, f);
        const stat = fs.statSync(full);
        if (stat.isDirectory()) {
            walk(full);
        } else if (f.endsWith('.html') || f.endsWith('.js') || f.endsWith('.json')) {
            searchInFile(full);
        }
    }
}

walk('.');
