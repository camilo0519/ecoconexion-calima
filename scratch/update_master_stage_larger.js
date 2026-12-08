const fs = require('fs');
const path = require('path');

// 1. Update CSS in assets/css/styles.css
const cssPath = path.join(__dirname, '..', 'assets', 'css', 'styles.css');
let css = fs.readFileSync(cssPath, 'utf-8');

const cssStart = css.indexOf('/* ==========================================================================\n   MASTER STAGE & FILMSTRIP');
if (cssStart === -1) {
    console.error('Could not find MASTER STAGE CSS block');
    process.exit(1);
}

const newCss = `/* ==========================================================================
   MASTER STAGE & FILMSTRIP (Alojamientos Exclusivos de Altura Fija - CRO Luxe)
   ========================================================================== */
.lodging-stage-section {
    padding: 90px 0 100px;
    background: radial-gradient(circle at 50% 15%, rgba(13, 42, 25, 0.55) 0%, rgba(5, 14, 8, 0.98) 70%, #030805 100%);
    position: relative;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    overflow: hidden;
}

.lodging-stage-header {
    text-align: center;
    max-width: 860px;
    margin: 0 auto 34px;
}

.lodging-stage-kicker {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 7px 18px;
    background: rgba(223, 161, 53, 0.12);
    border: 1px solid rgba(223, 161, 53, 0.35);
    border-radius: 999px;
    color: var(--accent-gold, #dfa135);
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 1.6px;
    text-transform: uppercase;
    margin-bottom: 14px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.lodging-stage-title {
    font-size: clamp(2rem, 3.5vw, 2.75rem);
    font-weight: 800;
    color: #ffffff;
    line-height: 1.15;
    letter-spacing: -0.025em;
    margin: 0 0 14px;
    text-wrap: balance;
}

.lodging-stage-subtitle {
    font-size: 1.05rem;
    color: #cbd5e1;
    line-height: 1.65;
    margin: 0 auto;
    text-wrap: pretty;
    max-width: 720px;
}

/* Category Filter Tabs */
.lodging-filter-bar {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 30px;
}

.lodging-filter-tab {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 11px 22px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: #e2e8f0;
    font-size: 0.92rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.25s ease;
}

.lodging-filter-tab:hover {
    background: rgba(223, 161, 53, 0.14);
    border-color: rgba(223, 161, 53, 0.4);
    color: #ffffff;
    transform: translateY(-1px);
}

.lodging-filter-tab.active {
    background: linear-gradient(135deg, rgba(223, 161, 53, 0.25) 0%, rgba(184, 124, 30, 0.25) 100%);
    border-color: var(--accent-gold, #dfa135);
    color: #ffffff;
    box-shadow: 0 0 25px rgba(223, 161, 53, 0.35);
}

.lodging-filter-count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 2px 8px;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.45);
    font-size: 0.76rem;
    font-weight: 800;
    color: var(--accent-gold, #dfa135);
    font-variant-numeric: tabular-nums;
    border: 1px solid rgba(223, 161, 53, 0.3);
}

/* Master Stage Viewport (Más alto y cinematográfico) */
.lodging-master-stage {
    position: relative;
    border-radius: 26px;
    overflow: hidden;
    height: 550px;
    border: 1px solid rgba(223, 161, 53, 0.28);
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.15);
    margin-bottom: 26px;
    background: #06140b;
}

.lodging-stage-bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    transition: opacity 0.4s ease, transform 0.6s ease;
}

.lodging-stage-gradient {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(6, 20, 11, 0.2) 0%, rgba(6, 20, 11, 0.05) 35%, rgba(4, 12, 7, 0.96) 100%);
    pointer-events: none;
}

/* Top Badges on Stage */
.lodging-stage-top-pills {
    position: absolute;
    top: 24px;
    left: 24px;
    right: 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    z-index: 3;
    pointer-events: none;
}

.lodging-badge-tag {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 16px;
    border-radius: 999px;
    background: rgba(6, 18, 12, 0.88);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(223, 161, 53, 0.45);
    color: var(--accent-gold, #dfa135);
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 0.9px;
    text-transform: uppercase;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
}

.lodging-badge-rating {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 16px;
    border-radius: 999px;
    background: rgba(6, 18, 12, 0.88);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(255, 255, 255, 0.18);
    color: #ffffff;
    font-size: 0.85rem;
    font-weight: 700;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
}

.lodging-star-icon {
    color: #fbbf24;
}

.lodging-badge-rating strong {
    font-variant-numeric: tabular-nums;
    color: #ffffff;
}

.lodging-badge-rating span {
    color: #94a3b8;
    font-weight: 500;
}

/* Bottom Glassmorphic Control Bar (Más amplio y con jerarquía) */
.lodging-stage-floating-bar {
    position: absolute;
    bottom: 24px;
    left: 24px;
    right: 24px;
    z-index: 3;
    background: rgba(6, 18, 12, 0.92);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(223, 161, 53, 0.35);
    border-radius: 20px;
    padding: 20px 28px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    box-shadow: 0 16px 45px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.15);
}

.lodging-info-col {
    display: flex;
    flex-direction: column;
    gap: 7px;
    flex: 1;
    min-width: 0;
}

.lodging-info-kicker {
    font-size: 0.74rem;
    font-weight: 800;
    letter-spacing: 1.2px;
    color: var(--accent-gold, #dfa135);
    text-transform: uppercase;
}

.lodging-info-title {
    font-size: clamp(1.3rem, 2vw, 1.7rem);
    font-weight: 800;
    color: #ffffff;
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    letter-spacing: -0.015em;
    line-height: 1.2;
}

.lodging-perks-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 4px;
}

.lodging-perk-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
    color: #e2e8f0;
    background: rgba(255, 255, 255, 0.07);
    border: 1px solid rgba(255, 255, 255, 0.14);
    padding: 4px 11px;
    border-radius: 8px;
    font-weight: 600;
}

.lodging-action-col {
    display: flex;
    align-items: center;
    gap: 24px;
    flex-shrink: 0;
}

.lodging-price-group {
    display: flex;
    flex-direction: column;
    text-align: right;
}

.lodging-price-kicker {
    font-size: 0.74rem;
    color: #94a3b8;
    text-transform: uppercase;
    font-weight: 700;
    letter-spacing: 0.5px;
}

.lodging-price-val {
    font-size: 1.6rem;
    font-weight: 800;
    color: #ffffff;
    font-variant-numeric: tabular-nums;
    line-height: 1.1;
    letter-spacing: -0.01em;
}

.lodging-price-unit {
    font-size: 0.76rem;
    color: #a5d6a7;
    font-weight: 600;
}

.btn-lodging-reserve {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 15px 28px;
    border-radius: 999px;
    background: linear-gradient(135deg, #f3c466 0%, #dfa135 60%, #b87c1e 100%);
    color: #05140b;
    font-size: 0.98rem;
    font-weight: 800;
    text-decoration: none;
    box-shadow: 0 4px 20px rgba(223, 161, 53, 0.4);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    white-space: nowrap;
}

.btn-lodging-reserve:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(223, 161, 53, 0.6);
    color: #030805;
}

.btn-lodging-reserve:active {
    transform: scale(0.97);
    transition: transform 120ms cubic-bezier(0.2, 0, 0, 1);
}

/* Filmstrip Track & Thumbnails (TARJETAS MÁS GRANDES & DETALLADAS) */
.lodging-filmstrip-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    gap: 16px;
}

.lodging-filmstrip-btn {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: rgba(8, 22, 14, 0.92);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(223, 161, 53, 0.35);
    color: var(--accent-gold, #dfa135);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    transition: all 0.25s ease;
    z-index: 2;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
}

.lodging-filmstrip-btn:hover {
    background: var(--accent-gold, #dfa135);
    color: #05140b;
    transform: scale(1.08);
    box-shadow: 0 0 25px rgba(223, 161, 53, 0.5);
}

.lodging-filmstrip-btn:active {
    transform: scale(0.94);
}

.lodging-filmstrip-track {
    display: flex;
    align-items: center;
    gap: 16px;
    overflow-x: auto;
    scroll-behavior: smooth;
    scroll-snap-type: x mandatory;
    padding: 8px 6px;
    scrollbar-width: none;
    -ms-overflow-style: none;
    flex: 1;
}

.lodging-filmstrip-track::-webkit-scrollbar {
    display: none;
}

/* Tarjeta de Alojamiento Ampliada */
.lodging-thumb-card {
    flex: 0 0 280px;
    min-width: 270px;
    max-width: 310px;
    height: 185px;
    border-radius: 18px;
    overflow: hidden;
    position: relative;
    border: 2px solid transparent;
    cursor: pointer;
    scroll-snap-align: start;
    background: #07160d;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
    transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
}

.lodging-thumb-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
}

.lodging-thumb-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.6);
}

.lodging-thumb-card:hover img {
    transform: scale(1.08);
}

.lodging-thumb-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.35) 40%, rgba(2, 8, 4, 0.94) 100%);
    pointer-events: none;
}

/* Header badge on thumbnail */
.lodging-thumb-top-row {
    position: absolute;
    top: 10px;
    left: 12px;
    right: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    pointer-events: none;
    z-index: 2;
}

.lodging-thumb-tag {
    font-size: 0.68rem;
    font-weight: 800;
    color: var(--accent-gold, #dfa135);
    background: rgba(6, 18, 12, 0.82);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid rgba(223, 161, 53, 0.35);
    padding: 3px 8px;
    border-radius: 999px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.lodging-thumb-rating {
    font-size: 0.72rem;
    font-weight: 700;
    color: #ffffff;
    background: rgba(6, 18, 12, 0.82);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    padding: 3px 8px;
    border-radius: 999px;
    font-variant-numeric: tabular-nums;
    display: flex;
    align-items: center;
    gap: 4px;
}

.lodging-thumb-rating svg {
    color: #fbbf24;
}

/* Bottom info on thumbnail */
.lodging-thumb-content {
    position: absolute;
    bottom: 12px;
    left: 14px;
    right: 14px;
    pointer-events: none;
    z-index: 2;
}

.lodging-thumb-title {
    font-size: 0.92rem;
    font-weight: 800;
    color: #ffffff;
    line-height: 1.25;
    margin-bottom: 6px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    letter-spacing: -0.01em;
}

.lodging-thumb-footer {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
}

.lodging-thumb-price {
    font-size: 0.84rem;
    color: #a5d6a7;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
}

.lodging-thumb-unit {
    font-size: 0.68rem;
    color: #94a3b8;
    font-weight: 500;
}

/* Active State */
.lodging-thumb-card.active {
    border-color: var(--accent-gold, #dfa135);
    box-shadow: 0 0 25px rgba(223, 161, 53, 0.5), 0 10px 30px rgba(0, 0, 0, 0.7);
    transform: translateY(-3px);
}

.lodging-thumb-card.active::after {
    content: '';
    position: absolute;
    top: 10px;
    right: 10px;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--accent-gold, #dfa135);
    box-shadow: 0 0 10px #dfa135;
    z-index: 3;
}

/* Responsive adjustments */
@media (max-width: 900px) {
    .lodging-master-stage {
        height: 540px;
    }
    .lodging-stage-floating-bar {
        flex-direction: column;
        align-items: stretch;
        padding: 16px 18px;
        gap: 14px;
        bottom: 14px;
        left: 14px;
        right: 14px;
    }
    .lodging-action-col {
        justify-content: space-between;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        padding-top: 12px;
        gap: 12px;
    }
    .lodging-price-group {
        text-align: left;
    }
    .btn-lodging-reserve {
        padding: 12px 22px;
        font-size: 0.9rem;
    }
    .lodging-thumb-card {
        flex: 0 0 220px;
        min-width: 220px;
        height: 160px;
    }
}
`;

css = css.substring(0, cssStart) + newCss;
fs.writeFileSync(cssPath, css, 'utf-8');
console.log('Successfully updated styles.css with larger, high-density cards');

// 2. Update index.html script to render the richer thumbnail HTML structure
const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf-8');

// Update renderFilmstrip in index.html to render top row and footer
const oldCardHtmlRegex = /track\.innerHTML\s*=\s*filtered\.map\(lodging\s*=>\s*\{[\s\S]*?\}\)\.join\(''\);/;

const newCardHtml = `track.innerHTML = filtered.map(lodging => {
            const isActive = lodging.id === currentLodgingId ? 'active' : '';
            return '<div class="lodging-thumb-card ' + isActive + '" data-id="' + lodging.id + '" role="button" tabindex="0" aria-label="' + lodging.title + '">' +
                '<img src="' + lodging.image + '" alt="' + lodging.title + '" loading="lazy">' +
                '<div class="lodging-thumb-scrim"></div>' +
                '<div class="lodging-thumb-top-row">' +
                    '<span class="lodging-thumb-tag">' + lodging.tag + '</span>' +
                    '<span class="lodging-thumb-rating"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> ' + lodging.rating + '</span>' +
                '</div>' +
                '<div class="lodging-thumb-content">' +
                    '<div class="lodging-thumb-title">' + lodging.title + '</div>' +
                    '<div class="lodging-thumb-footer">' +
                        '<span class="lodging-thumb-price">' + lodging.price + '</span>' +
                        '<span class="lodging-thumb-unit">' + lodging.unit + '</span>' +
                    '</div>' +
                '</div>' +
            '</div>';
        }).join('');`;

if (oldCardHtmlRegex.test(html)) {
    html = html.replace(oldCardHtmlRegex, newCardHtml);
    console.log('Successfully updated renderFilmstrip thumbnail template in index.html');
} else {
    console.warn('Could not find exact oldCardHtmlRegex, checking alternatives...');
}

// Ensure the header title displays "Refugios de Ensueño: Domos, Glamping & Hoteles Boutique"
html = html.replace(
    /<h2 class="lodging-stage-title">[\s\S]*?<\/h2>/,
    '<h2 class="lodging-stage-title">Refugios de Ensueño: Domos, Glamping &amp; Hoteles Boutique</h2>'
);

// Smooth scroll to active thumbnail on card click
html = html.replace(
    /card\.classList\.add\('active'\);\s*renderStage\(lodging\);/,
    "card.classList.add('active');\n                    card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });\n                    renderStage(lodging);"
);

fs.writeFileSync(indexPath, html, 'utf-8');
console.log('Updated index.html successfully!');
