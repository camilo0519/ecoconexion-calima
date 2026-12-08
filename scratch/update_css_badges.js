const fs = require('fs');

console.log('--- Updating assets/css/styles.css with Luxury Badge System ---');
const cssPath = 'assets/css/styles.css';
let css = fs.readFileSync(cssPath, 'utf8');

const targetSnippet = `.banner-badges-row {
    position: absolute;
    top: 18px;
    left: 18px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    z-index: 2;
}`;

const luxuryBadgesCss = `/* ==========================================================================
   SISTEMA DE BADGES DE LUJO Y GARANTÍAS DE ALIADOS (#aliados-showcase)
   ========================================================================== */
.banner-badges-row {
    position: absolute;
    top: 20px;
    left: 20px;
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
    letter-spacing: 0.4px;
    text-transform: uppercase;
    line-height: 1;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.2);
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
}

.product-badges-wrap {
    position: absolute;
    top: 14px;
    left: 14px;
    right: 14px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    z-index: 3;
}

.product-media-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(5, 14, 9, 0.65) 0%, rgba(5, 14, 9, 0.08) 42%, rgba(5, 14, 9, 0.85) 100%);
    pointer-events: none;
    z-index: 1;
}`;

if (css.includes('.banner-badges-row')) {
    css = css.replace(
        /\.banner-badges-row\s*\{[\s\S]*?z-index:\s*2;\s*\}/,
        luxuryBadgesCss
    );
    fs.writeFileSync(cssPath, css, 'utf8');
    console.log('Successfully updated assets/css/styles.css with luxury badges system!');
} else {
    console.log('Could not find .banner-badges-row in styles.css');
}
