const fs = require('fs');

function extractImages(filePath, label) {
    console.log(`\n================== ${label} ==================`);
    if (!fs.existsSync(filePath)) {
        console.log(`File not found: ${filePath}`);
        return [];
    }
    const text = fs.readFileSync(filePath, 'utf8');
    const regex = /https?:\/\/[^\s"'()><]+\.(?:jpg|jpeg|png|webp)/gi;
    const matches = text.match(regex) || [];
    const unique = [...new Set(matches)];
    console.log(`Total found: ${unique.length}`);
    unique.forEach((url, i) => {
        console.log(`${i + 1}: ${url}`);
    });
    return unique;
}

extractImages('C:/Users/danie/.gemini/antigravity-ide/brain/eed2a818-644b-40eb-97d2-655b2d0750f4/.system_generated/steps/1027/content.md', 'LA HUERTA HOTEL');
extractImages('C:/Users/danie/.gemini/antigravity-ide/brain/eed2a818-644b-40eb-97d2-655b2d0750f4/.system_generated/steps/1029/content.md', 'MYSTIC PARADISE');
