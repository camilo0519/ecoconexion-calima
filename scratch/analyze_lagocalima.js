const fs = require('fs');
const content = fs.readFileSync('C:/Users/danie/.gemini/antigravity-ide/brain/4790c76b-c109-4a81-8894-77c21d944637/.system_generated/steps/452/content.md', 'utf8');

// Colors
const colors = content.match(/#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)/g) || [];
const uniqueColors = [...new Set(colors)].slice(0, 20);

// Fonts
const fonts = content.match(/font-family:[^;]+/gi) || [];
const uniqueFonts = [...new Set(fonts)].slice(0, 10);

// CTAs / Buttons
const buttons = [...content.matchAll(/<(?:a|button)[^>]*class="[^"]*(?:btn|button|reservar|wp-block-button__link)[^"]*"[^>]*>([\s\S]*?)<\/(?:a|button)>/gi)]
  .map(m => m[1].replace(/<[^>]+>/g, '').trim())
  .filter(t => t.length > 0 && t.length < 50);

console.log('--- Colors detected:', uniqueColors);
console.log('--- Fonts detected:', uniqueFonts);
console.log('--- Sample CTAs:', buttons.slice(0, 15));
console.log('--- Total HTML size:', (content.length / 1024).toFixed(1), 'KB');
