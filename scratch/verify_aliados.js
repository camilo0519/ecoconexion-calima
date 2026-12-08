const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const startTag = '<!-- Sección Aliados Oficiales Insignia';
const endTag = '<!-- Sección Galería de Experiencias';
const startIdx = html.indexOf(startTag);
const endIdx = html.indexOf(endTag);
const section = html.substring(startIdx, endIdx);

// Check emojis
const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}]/u;
console.log('Emojis found:', section.match(emojiRegex) ? 'YES' : 'NONE (ZERO EMOJIS)');

// Check images
const imgMatches = section.match(/src="([^"]+)"/g) || [];
console.log(`Total images in aliados section: ${imgMatches.length}`);
imgMatches.forEach((src, i) => {
    console.log(`  ${i + 1}: ${src}`);
});

console.log('Total partner cards:', (section.match(/class="partner-card-luxe"/g) || []).length);
console.log('Any individual product cards left?:', section.includes('partner-inventory-card'));
console.log('Any subfilters left?:', section.includes('subfilter-pill'));
console.log('Any market tabs left?:', section.includes('partner-market-tab'));
