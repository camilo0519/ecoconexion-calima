const fs = require('fs');
const path = require('path');

// 1. Update CSS in assets/css/styles.css
const cssPath = path.join(__dirname, '..', 'assets', 'css', 'styles.css');
let css = fs.readFileSync(cssPath, 'utf-8');

const targetOldCss = `/* Bottom Glassmorphic Control Bar (Más amplio y con jerarquía) */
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
}`;

const newSeamlessCss = `/* Bottom Seamless Scrim Overlay (Sin caja tosca ni borders anidados - Estilo Aman / Relais & Châteaux) */
.lodging-stage-content-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 3;
    background: linear-gradient(180deg, transparent 0%, rgba(3, 10, 6, 0.3) 25%, rgba(2, 7, 4, 0.88) 70%, rgba(1, 4, 2, 0.98) 100%);
    padding: 50px 36px 30px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 28px;
}`;

if (css.includes(targetOldCss)) {
    css = css.replace(targetOldCss, newSeamlessCss);
} else {
    // If not exact, replace by regex
    css = css.replace(/\/\* Bottom Glassmorphic Control Bar[\s\S]*?box-shadow: 0 16px 45px rgba\(0, 0, 0, 0\.5\), inset 0 1px 0 rgba\(255, 255, 255, 0\.15\);\s*\}/, newSeamlessCss);
}

// Also update perks styling in CSS
const oldPerkPillCss = `.lodging-perks-row {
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
}`;

const newPerkInlineCss = `.lodging-perks-inline {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 6px;
    font-size: 0.92rem;
    color: #cbd5e1;
    font-weight: 500;
}

.lodging-perk-item {
    color: #e2e8f0;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
}

.perk-dot {
    color: var(--accent-gold, #dfa135);
    font-weight: 800;
    opacity: 0.8;
}`;

css = css.replace(oldPerkPillCss, newPerkInlineCss);

// Update responsive class name
css = css.replace('.lodging-stage-floating-bar {', '.lodging-stage-content-overlay {');

fs.writeFileSync(cssPath, css, 'utf-8');
console.log('styles.css updated with seamless scrim overlay!');

// 2. Update index.html HTML markup & JS render
const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf-8');

// Replace the markup in index.html
const oldFloatingBarHtml = `                <!-- Barra de Control Flotante de Cristal (Luxe Bottom Bar) -->
                <div class="lodging-stage-floating-bar">
                    <div class="lodging-info-col">
                        <span class="lodging-info-kicker" id="stage-info-partner">MYSTIC PARADISE GLAMPING</span>
                        <h3 class="lodging-info-title" id="stage-info-title">Domo Flotante VIP con Jacuzzi Hidromasaje</h3>
                        <div class="lodging-perks-row" id="stage-info-perks">
                            <span class="lodging-perk-pill">Jacuzzi 38°C</span>
                            <span class="lodging-perk-pill">Malla Catamarán</span>
                            <span class="lodging-perk-pill">Desayuno Campestre</span>
                            <span class="lodging-perk-pill">Cine Picnic</span>
                        </div>
                    </div>
                    
                    <div class="lodging-action-col">
                        <div class="lodging-price-group">
                            <span class="lodging-price-kicker">Tarifa Directa</span>
                            <span class="lodging-price-val" id="stage-price-val">$420.000</span>
                            <span class="lodging-price-unit" id="stage-price-unit">COP / noche pareja</span>
                        </div>
                        <a href="booking.html?product=glamping-mystic-paradise-vip" class="btn-lodging-reserve" id="stage-reserve-btn">
                            <span>Reservar Estancia</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                        </a>
                    </div>
                </div>`;

const newSeamlessHtml = `                <!-- Información Integrada en Escenario (Seamless Scrim Overlay) -->
                <div class="lodging-stage-content-overlay">
                    <div class="lodging-info-col">
                        <span class="lodging-info-kicker" id="stage-info-partner">MYSTIC PARADISE GLAMPING</span>
                        <h3 class="lodging-info-title" id="stage-info-title">Domo Flotante VIP con Jacuzzi Hidromasaje</h3>
                        <div class="lodging-perks-inline" id="stage-info-perks">
                            <span class="lodging-perk-item">Jacuzzi 38°C</span>
                            <span class="perk-dot">·</span>
                            <span class="lodging-perk-item">Malla Catamarán</span>
                            <span class="perk-dot">·</span>
                            <span class="lodging-perk-item">Desayuno Campestre</span>
                            <span class="perk-dot">·</span>
                            <span class="lodging-perk-item">Cine Picnic</span>
                        </div>
                    </div>
                    
                    <div class="lodging-action-col">
                        <div class="lodging-price-group">
                            <span class="lodging-price-kicker">Tarifa Directa</span>
                            <span class="lodging-price-val" id="stage-price-val">$420.000</span>
                            <span class="lodging-price-unit" id="stage-price-unit">COP / noche pareja</span>
                        </div>
                        <a href="booking.html?product=glamping-mystic-paradise-vip" class="btn-lodging-reserve" id="stage-reserve-btn">
                            <span>Reservar Estancia</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                        </a>
                    </div>
                </div>`;

if (html.includes(oldFloatingBarHtml)) {
    html = html.replace(oldFloatingBarHtml, newSeamlessHtml);
    console.log('index.html markup updated successfully');
} else {
    html = html.replace(/<div class="lodging-stage-floating-bar">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/, newSeamlessHtml);
    console.log('index.html markup updated via regex fallback');
}

// Update JS perks rendering in index.html
html = html.replace(
    /perksRow\.innerHTML\s*=\s*lodging\.perks\.map\(p\s*=>\s*'<span class="lodging-perk-pill">'[\s\S]*?<\/span>'\)\.join\(''\);/,
    "perksRow.innerHTML = lodging.perks.map(p => '<span class=\"lodging-perk-item\">' + p + '</span>').join('<span class=\"perk-dot\">·</span>');"
);

fs.writeFileSync(indexPath, html, 'utf-8');
console.log('index.html script updated with seamless perks render!');
