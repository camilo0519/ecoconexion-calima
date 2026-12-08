const fs = require('fs');

console.log('--- Enhancing Luxury Badges in build_partner_hub.js ---');
let code = fs.readFileSync('scratch/build_partner_hub.js', 'utf8');

const newBadgeCheck = `badgeCheck: \`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>\`,
  badgeRnt: \`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>\``;

code = code.replace(/badgeCheck:\s*`<svg[\s\S]*?<\/svg>`/, newBadgeCheck);

// Replace RNT tags in banners
code = code.replace(
    '<span class="partner-pill-badge badge-nature">RNT 192842</span>',
    '<span class="partner-pill-badge badge-nature">${SVGS.badgeRnt} <span>RNT 192842</span></span>'
);
code = code.replace(
    '<span class="partner-pill-badge badge-nature">RNT 160492</span>',
    '<span class="partner-pill-badge badge-nature">${SVGS.badgeRnt} <span>RNT 160492</span></span>'
);

const luxuryBadgeCss = `/* Luxury Pill Badges System */
.banner-badges-row {
    position: absolute;
    top: 18px;
    left: 18px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    z-index: 4;
}

.partner-pill-badge {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 15px;
    border-radius: 100px;
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    line-height: 1;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.18);
    white-space: nowrap;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.partner-pill-badge svg {
    flex-shrink: 0;
}

.partner-pill-badge.badge-gold {
    background: linear-gradient(135deg, rgba(223, 161, 53, 0.98) 0%, rgba(186, 131, 35, 1) 100%);
    color: #07130a !important;
    border: 1px solid rgba(255, 255, 255, 0.45);
    box-shadow: 0 4px 18px rgba(223, 161, 53, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.35);
    font-weight: 800;
}

.partner-pill-badge.badge-gold svg {
    stroke: #07130a !important;
}

.partner-pill-badge.badge-nature {
    background: rgba(6, 26, 15, 0.94);
    color: #4ade80 !important;
    border: 1px solid rgba(74, 222, 128, 0.45);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(74, 222, 128, 0.25);
    font-weight: 800;
}

.partner-pill-badge.badge-nature svg {
    stroke: #4ade80 !important;
}

.partner-pill-badge.badge-partner-name {
    background: rgba(6, 18, 12, 0.9);
    color: #f1f5f9;
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
}

.banner-split-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(5, 14, 9, 0.78) 0%, rgba(5, 14, 9, 0.12) 36%, rgba(5, 14, 9, 0.9) 100%);
    pointer-events: none;
    z-index: 2;
}`;

code = code.replace(
    /\.banner-split-overlay\s*\{[\s\S]*?z-index:\s*2;\s*\}/,
    luxuryBadgeCss
);

// If banner-badges-row is still there, replace it
code = code.replace(
    /\.banner-badges-row\s*\{[\s\S]*?z-index:\s*2;\s*\}/,
    ''
);

fs.writeFileSync('scratch/build_partner_hub.js', code, 'utf8');
console.log('build_partner_hub.js successfully updated!');

// Now run the build script to compile and update index.html and styles.css
require('./scratch/build_partner_hub.js');
console.log('All changes compiled to index.html and styles.css!');
