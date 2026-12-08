const fs = require('fs');
const path = require('path');

// 1. Update assets/css/styles.css
const cssPath = path.join(__dirname, '..', 'assets', 'css', 'styles.css');
let css = fs.readFileSync(cssPath, 'utf-8');

// Update object-position on .lodging-stage-bg to center center
css = css.replace(/(\.lodging-stage-bg\s*\{[\s\S]*?object-position:\s*)center 82%/g, '$1center center');

const bentoCss = `
/* ==========================================================================
   BENTO GRID EN L INVERTIDA (Master Stage + Tarjetas Envolventes)
   ========================================================================== */
.lodging-bento-l-grid {
    display: grid;
    grid-template-columns: 1.82fr 1fr;
    grid-template-rows: auto auto;
    gap: 20px;
    align-items: stretch;
}

/* 1. Master Stage (Top-Left del Bento) */
.lodging-bento-hero {
    grid-column: 1 / 2;
    grid-row: 1 / 2;
    margin-bottom: 0 !important;
    height: 530px !important;
}

/* 2. Columna Lateral Derecha (Brazo Vertical de la L Invertida) */
.lodging-bento-side-stack {
    grid-column: 2 / 3;
    grid-row: 1 / 2;
    display: flex;
    flex-direction: column;
    gap: 20px;
    height: 530px;
}

.lodging-bento-card-side {
    flex: 1;
    border-radius: 20px;
    overflow: hidden;
    position: relative;
    border: 2px solid transparent;
    cursor: pointer;
    background: #07160d;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
    transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
}

.lodging-bento-card-side img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center center;
    transition: transform 0.45s ease;
}

.lodging-bento-card-side:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.65);
    border-color: rgba(223, 161, 53, 0.5);
}

.lodging-bento-card-side:hover img {
    transform: scale(1.06);
}

.lodging-bento-card-side.active {
    border-color: var(--accent-gold, #dfa135);
    box-shadow: 0 0 25px rgba(223, 161, 53, 0.5), 0 10px 30px rgba(0, 0, 0, 0.7);
}

.lodging-bento-card-side.active::after {
    content: '';
    position: absolute;
    top: 12px;
    right: 12px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--accent-gold, #dfa135);
    box-shadow: 0 0 10px #dfa135;
    z-index: 3;
}

/* 3. Fila Inferior (Brazo Horizontal de la L Invertida) */
/* Ancho mermado en la última tarjeta: 1.15fr 1.15fr 0.82fr */
.lodging-bento-bottom-row {
    grid-column: 1 / 3;
    grid-row: 2 / 3;
    display: grid;
    grid-template-columns: 1.15fr 1.15fr 0.82fr;
    gap: 20px;
}

.lodging-bento-card-bottom {
    height: 195px;
    border-radius: 20px;
    overflow: hidden;
    position: relative;
    border: 2px solid transparent;
    cursor: pointer;
    background: #07160d;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
    transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
}

.lodging-bento-card-bottom img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center center;
    transition: transform 0.45s ease;
}

.lodging-bento-card-bottom:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.65);
    border-color: rgba(223, 161, 53, 0.5);
}

.lodging-bento-card-bottom:hover img {
    transform: scale(1.06);
}

.lodging-bento-card-bottom.active {
    border-color: var(--accent-gold, #dfa135);
    box-shadow: 0 0 25px rgba(223, 161, 53, 0.5), 0 10px 30px rgba(0, 0, 0, 0.7);
}

.lodging-bento-card-bottom.active::after {
    content: '';
    position: absolute;
    top: 12px;
    right: 12px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--accent-gold, #dfa135);
    box-shadow: 0 0 10px #dfa135;
    z-index: 3;
}

/* Tarjeta mermada (última del brazo horizontal) */
.lodging-bento-card-compact {
    border-color: rgba(223, 161, 53, 0.22);
}

.lodging-bento-card-compact .bento-card-content {
    left: 12px;
    right: 12px;
    bottom: 10px;
}

.lodging-bento-card-compact .bento-card-title {
    font-size: 0.88rem;
}

/* Scrim & Contenido de las tarjetas Bento */
.bento-card-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.12) 0%, rgba(0, 0, 0, 0.35) 45%, rgba(2, 8, 4, 0.95) 100%);
    pointer-events: none;
}

.bento-card-top-row {
    position: absolute;
    top: 12px;
    left: 14px;
    right: 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    pointer-events: none;
    z-index: 2;
}

.bento-card-tag {
    font-size: 0.68rem;
    font-weight: 800;
    color: var(--accent-gold, #dfa135);
    background: rgba(6, 18, 12, 0.88);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid rgba(223, 161, 53, 0.35);
    padding: 3px 9px;
    border-radius: 999px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.bento-card-rating {
    font-size: 0.74rem;
    font-weight: 700;
    color: #ffffff;
    background: rgba(6, 18, 12, 0.88);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.16);
    padding: 3px 9px;
    border-radius: 999px;
    font-variant-numeric: tabular-nums;
    display: flex;
    align-items: center;
    gap: 4px;
}

.bento-card-rating svg {
    color: #fbbf24;
}

.bento-card-content {
    position: absolute;
    bottom: 12px;
    left: 14px;
    right: 14px;
    pointer-events: none;
    z-index: 2;
}

.bento-card-title {
    font-size: 0.94rem;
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

.bento-card-footer {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
}

.bento-card-price {
    font-size: 0.88rem;
    color: #a5d6a7;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
}

.bento-card-unit {
    font-size: 0.68rem;
    color: #94a3b8;
    font-weight: 500;
}

/* Responsividad Bento L */
@media (max-width: 1080px) {
    .lodging-bento-l-grid {
        grid-template-columns: 1fr;
        grid-template-rows: auto;
    }
    .lodging-bento-hero {
        grid-column: 1 / 2;
        grid-row: 1 / 2;
        height: 500px !important;
    }
    .lodging-bento-side-stack {
        grid-column: 1 / 2;
        grid-row: 2 / 3;
        flex-direction: row;
        height: 195px;
    }
    .lodging-bento-bottom-row {
        grid-column: 1 / 2;
        grid-row: 3 / 4;
        grid-template-columns: 1fr 1fr;
    }
}

@media (max-width: 720px) {
    .lodging-bento-hero {
        height: 440px !important;
    }
    .lodging-bento-side-stack {
        flex-direction: column;
        height: auto;
    }
    .lodging-bento-card-side {
        height: 180px;
    }
    .lodging-bento-bottom-row {
        grid-template-columns: 1fr;
    }
}
`;

if (!css.includes('.lodging-bento-l-grid')) {
    css += '\n' + bentoCss;
} else {
    // Replace existing bento css block if present
    const bentoRegex = /\/\* =+\s*BENTO GRID EN L INVERTIDA[\s\S]*?@media \(max-width: 720px\) \{[\s\S]*?\}\s*\}/;
    if (bentoRegex.test(css)) {
        css = css.replace(bentoRegex, bentoCss.trim());
    } else {
        css += '\n' + bentoCss;
    }
}

fs.writeFileSync(cssPath, css, 'utf-8');
console.log('styles.css updated successfully!');

// 2. Update index.html
const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf-8');

// Replace the markup of the lodging section
const oldMarkupRegex = /<!-- Escenario Principal \(The Master Stage\) -->[\s\S]*?<!-- Tira Fílmica Deslizable \(Filmstrip Carousel\) -->[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/;

const newBentoMarkup = `<!-- Disposición Bento en L Invertida (Master Stage + Tarjetas Envolventes) -->
            <div class="lodging-bento-l-grid" id="lodging-bento-container">
                
                <!-- 1. Escenario Principal (Top-Left del Bento) -->
                <div class="lodging-master-stage lodging-bento-hero" id="lodging-stage-view">
                    <img id="stage-main-img" src="assets/partners/mystic-paradise/mystic-flotante-vip.webp" alt="Domo Flotante VIP con Jacuzzi Hidromasaje" class="lodging-stage-bg">
                    <div class="lodging-stage-gradient"></div>

                    <!-- Badges Superiores Flotantes -->
                    <div class="lodging-stage-top-pills">
                        <div class="lodging-top-left-badges">
                            <span class="lodging-badge-tag" id="stage-badge-tag">DOMO FLOTANTE VIP</span>
                            <span class="lodging-badge-sub">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                                <span>Operador RNT Oficial</span>
                            </span>
                        </div>

                        <div class="lodging-top-right-badges">
                            <span class="lodging-badge-loc" id="stage-location-tag">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                                <span id="stage-location-text">Lago Calima · Darién</span>
                            </span>
                            <div class="lodging-badge-rating">
                                <svg class="lodging-star-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                                <strong id="stage-rating-val">4.98</strong>
                                <span id="stage-reviews-val">(84 reseñas)</span>
                            </div>
                            <a href="booking.html?product=glamping-mystic-paradise-vip" class="btn-stage-gallery-trigger" id="stage-gallery-link" aria-label="Ver fotos del alojamiento">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                                <span>Ver Fotos</span>
                            </a>
                        </div>
                    </div>

                    <!-- Información Integrada en Escenario (Seamless Scrim Overlay) -->
                    <div class="lodging-stage-content-overlay">
                        <div class="lodging-info-col">
                            <span class="lodging-info-kicker" id="stage-info-partner">MYSTIC PARADISE GLAMPING</span>
                            <h3 class="lodging-info-title" id="stage-info-title">Domo Flotante VIP con Jacuzzi Hidromasaje</h3>
                            <p class="lodging-info-desc" id="stage-info-desc">Despierta suspendido sobre el espejo del lago con hidromasaje privado a 38°C, malla catamarán de 360° y desayuno campestre servido en tu terraza.</p>
                            
                            <div class="lodging-perks-inline" id="stage-info-perks">
                                <span class="lodging-perk-item">Jacuzzi 38°C</span>
                                <span class="perk-dot">·</span>
                                <span class="lodging-perk-item">Malla Catamarán</span>
                                <span class="perk-dot">·</span>
                                <span class="lodging-perk-item">Desayuno Campestre</span>
                                <span class="perk-dot">·</span>
                                <span class="lodging-perk-item">Cine Picnic</span>
                            </div>

                            <div class="lodging-trust-seal">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.3"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                                <span>Póliza de asistencia médica en agua y tierra incluida · Tarifa directa garantizada</span>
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
                    </div>
                </div>

                <!-- 2. Brazo Vertical de la L (Columna Derecha: 2 Tarjetas) -->
                <div class="lodging-bento-side-stack" id="bento-side-stack">
                    <!-- Cards se renderizan dinámicamente -->
                </div>

                <!-- 3. Brazo Horizontal de la L (Fila Inferior: 3 Tarjetas con la última mermada) -->
                <div class="lodging-bento-bottom-row" id="bento-bottom-row">
                    <!-- Cards se renderizan dinámicamente -->
                </div>

            </div>
        </div>
    </section>`;

if (oldMarkupRegex.test(html)) {
    html = html.replace(oldMarkupRegex, newBentoMarkup);
    console.log('Markup replaced successfully in index.html!');
} else {
    console.error('Could not find oldMarkupRegex in index.html');
}

// Replace the script renderFilmstrip with renderBentoGrid
const oldScriptRegex = /function renderFilmstrip\(\)\s*\{[\s\S]*?\}\s*if \(document\.readyState === 'loading'\)/;

const newScript = `function renderBentoGrid() {
        const sideStack = document.getElementById('bento-side-stack');
        const bottomRow = document.getElementById('bento-bottom-row');
        if (!sideStack || !bottomRow) return;

        const filtered = currentCategory === 'all'
            ? LODGINGS
            : LODGINGS.filter(l => l.category === currentCategory);

        // Los que no están en el Hero se distribuyen en el brazo lateral (2) y el brazo inferior (3)
        const otherLodgings = filtered.filter(l => l.id !== currentLodgingId);

        // Si la categoría tiene pocos elementos, aseguramos que el Hero siempre tenga contenido
        if (otherLodgings.length === 0 && filtered.length > 0) {
            sideStack.innerHTML = '';
            bottomRow.innerHTML = '';
            return;
        }

        // Asignamos hasta 2 al lateral y el resto al inferior
        const sideItems = otherLodgings.slice(0, 2);
        const bottomItems = otherLodgings.slice(2);

        // Render Side Stack (Brazo vertical)
        sideStack.innerHTML = sideItems.map(lodging => {
            return '<div class="lodging-bento-card-side" data-id="' + lodging.id + '" role="button" tabindex="0" aria-label="' + lodging.title + '">' +
                '<img src="' + lodging.image + '" alt="' + lodging.title + '" loading="lazy">' +
                '<div class="bento-card-scrim"></div>' +
                '<div class="bento-card-top-row">' +
                    '<span class="bento-card-tag">' + lodging.tag + '</span>' +
                    '<span class="bento-card-rating"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> ' + lodging.rating + '</span>' +
                '</div>' +
                '<div class="bento-card-content">' +
                    '<div class="bento-card-title">' + lodging.title + '</div>' +
                    '<div class="bento-card-footer">' +
                        '<span class="bento-card-price">' + lodging.price + '</span>' +
                        '<span class="bento-card-unit">' + lodging.unit + '</span>' +
                    '</div>' +
                '</div>' +
            '</div>';
        }).join('');

        // Render Bottom Row (Brazo horizontal con la última de ancho mermado)
        bottomRow.innerHTML = bottomItems.map((lodging, idx) => {
            const isLast = (idx === bottomItems.length - 1 && bottomItems.length >= 3) ? 'lodging-bento-card-compact' : '';
            return '<div class="lodging-bento-card-bottom ' + isLast + '" data-id="' + lodging.id + '" role="button" tabindex="0" aria-label="' + lodging.title + '">' +
                '<img src="' + lodging.image + '" alt="' + lodging.title + '" loading="lazy">' +
                '<div class="bento-card-scrim"></div>' +
                '<div class="bento-card-top-row">' +
                    '<span class="bento-card-tag">' + lodging.tag + '</span>' +
                    '<span class="bento-card-rating"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> ' + lodging.rating + '</span>' +
                '</div>' +
                '<div class="bento-card-content">' +
                    '<div class="bento-card-title">' + lodging.title + '</div>' +
                    '<div class="bento-card-footer">' +
                        '<span class="bento-card-price">' + lodging.price + '</span>' +
                        '<span class="bento-card-unit">' + lodging.unit + '</span>' +
                    '</div>' +
                '</div>' +
            '</div>';
        }).join('');

        // Click listeners para cambiar el alojamiento activo
        document.querySelectorAll('.lodging-bento-card-side, .lodging-bento-card-bottom').forEach(card => {
            card.addEventListener('click', () => {
                const id = card.dataset.id;
                const lodging = LODGINGS.find(l => l.id === id);
                if (lodging) {
                    currentLodgingId = id;
                    renderStage(lodging);
                    renderBentoGrid();
                    const stageView = document.getElementById('lodging-stage-view');
                    if (stageView) stageView.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            });
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    card.click();
                }
            });
        });
    }

    function initEvents() {
        document.querySelectorAll('.lodging-filter-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.lodging-filter-tab').forEach(t => {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');
                currentCategory = tab.dataset.category;

                const filtered = currentCategory === 'all'
                    ? LODGINGS
                    : LODGINGS.filter(l => l.category === currentCategory);

                if (filtered.length > 0 && !filtered.some(l => l.id === currentLodgingId)) {
                    currentLodgingId = filtered[0].id;
                    renderStage(filtered[0]);
                }
                renderBentoGrid();
            });
        });

        renderBentoGrid();
    }

    if (document.readyState === 'loading')`;

if (oldScriptRegex.test(html)) {
    html = html.replace(oldScriptRegex, newScript);
    console.log('Script replaced successfully in index.html!');
} else {
    console.error('Could not find oldScriptRegex in index.html');
}

fs.writeFileSync(indexPath, html, 'utf-8');
console.log('index.html saved successfully!');
