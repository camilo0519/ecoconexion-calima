const fs = require('fs');
const path = require('path');

// 1. Update CSS in assets/css/styles.css
const cssPath = path.join(__dirname, '..', 'assets', 'css', 'styles.css');
let css = fs.readFileSync(cssPath, 'utf-8');

const additionalCss = `
/* Stage Storytelling & Micro-Trust Elements */
.lodging-top-left-badges {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.lodging-top-right-badges {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.lodging-badge-sub {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 14px;
    border-radius: 999px;
    background: rgba(6, 18, 12, 0.88);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(52, 211, 153, 0.35);
    color: #a5d6a7;
    font-size: 0.78rem;
    font-weight: 700;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
}

.lodging-badge-loc {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 14px;
    border-radius: 999px;
    background: rgba(6, 18, 12, 0.88);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(223, 161, 53, 0.35);
    color: #e2e8f0;
    font-size: 0.8rem;
    font-weight: 600;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
}

.lodging-badge-loc svg {
    color: var(--accent-gold, #dfa135);
}

.btn-stage-gallery-trigger {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 15px;
    border-radius: 999px;
    background: rgba(6, 18, 12, 0.88);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(223, 161, 53, 0.45);
    color: #ffffff;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
    transition: all 0.25s ease;
    text-decoration: none;
}

.btn-stage-gallery-trigger:hover {
    background: rgba(223, 161, 53, 0.25);
    border-color: var(--accent-gold, #dfa135);
    color: var(--accent-gold, #dfa135);
    transform: translateY(-2px);
}

.lodging-info-desc {
    font-size: 0.98rem;
    color: #e2e8f0;
    line-height: 1.55;
    margin: 4px 0 10px;
    max-width: 720px;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.85);
    text-wrap: pretty;
}

.lodging-trust-seal {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    margin-top: 10px;
    font-size: 0.8rem;
    font-weight: 600;
    color: #a5d6a7;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85);
}

@media (max-width: 900px) {
    .lodging-top-left-badges,
    .lodging-top-right-badges {
        gap: 6px;
    }
    .lodging-badge-sub,
    .lodging-badge-loc {
        display: none;
    }
}
`;

if (!css.includes('.lodging-info-desc')) {
    css += '\n' + additionalCss;
    fs.writeFileSync(cssPath, css, 'utf-8');
    console.log('Appended additional CSS to styles.css');
}

// 2. Update index.html
const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf-8');

// Replace the stage HTML block
const oldStageHtml = `            <!-- Escenario Principal (The Master Stage) -->
            <div class="lodging-master-stage" id="lodging-stage-view">
                <img id="stage-main-img" src="assets/partners/mystic-paradise/mystic-domo-vip.webp" alt="Domo Flotante VIP con Jacuzzi Hidromasaje" class="lodging-stage-bg">
                <div class="lodging-stage-gradient"></div>

                <!-- Badges Superiores Flotantes -->
                <div class="lodging-stage-top-pills">
                    <span class="lodging-badge-tag" id="stage-badge-tag">DOMO FLOTANTE VIP</span>
                    <div class="lodging-badge-rating">
                        <svg class="lodging-star-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <strong id="stage-rating-val">4.98</strong>
                        <span id="stage-reviews-val">(84 reseñas)</span>
                    </div>
                </div>

                <!-- Información Integrada en Escenario (Seamless Scrim Overlay) -->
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
                </div>
            </div>`;

const newStageHtml = `            <!-- Escenario Principal (The Master Stage) -->
            <div class="lodging-master-stage" id="lodging-stage-view">
                <img id="stage-main-img" src="assets/partners/mystic-paradise/mystic-romance.webp" alt="Domo Flotante VIP con Jacuzzi Hidromasaje" class="lodging-stage-bg">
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
            </div>`;

if (html.includes(oldStageHtml)) {
    html = html.replace(oldStageHtml, newStageHtml);
    console.log('Replaced stage HTML with enriched layout');
} else {
    // Regex replace
    html = html.replace(/<!-- Escenario Principal \(The Master Stage\) -->[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/, newStageHtml);
    console.log('Replaced stage HTML via regex');
}

// 3. Update the LODGINGS data array and renderStage function in index.html
const oldScriptStart = '(function initLodgingMasterStage() {';
const newScript = `(function initLodgingMasterStage() {
    const LODGINGS = [
        {
            id: 'mystic-domo-vip',
            category: 'domos',
            tag: 'DOMO FLOTANTE VIP',
            partner: 'MYSTIC PARADISE GLAMPING',
            location: 'Lago Calima · Darién',
            title: 'Domo Flotante VIP con Jacuzzi Hidromasaje',
            desc: 'Despierta suspendido sobre el espejo del lago con hidromasaje privado a 38°C, malla catamarán de 360° y desayuno campestre servido en tu terraza.',
            rating: '4.98',
            reviews: '(84 reseñas)',
            price: '$420.000',
            unit: 'COP / noche pareja',
            image: 'assets/partners/mystic-paradise/mystic-romance.webp',
            perks: ['Jacuzzi 38°C', 'Malla Catamarán', 'Desayuno Campestre', 'Cine Picnic'],
            url: 'booking.html?product=glamping-mystic-paradise-vip'
        },
        {
            id: 'mystic-domo-celestial',
            category: 'domos',
            tag: 'DOMO MIRADOR 360°',
            partner: 'MYSTIC PARADISE GLAMPING',
            location: 'Colina Alta · Lago Calima',
            title: 'Domo Celestial Mirador de Estrellas',
            desc: 'Domo geodésico en altura con telescopio astronómico privado, jacuzzi climatizado al aire libre y fogatero íntimo bajo la vía láctea.',
            rating: '4.95',
            reviews: '(61 reseñas)',
            price: '$380.000',
            unit: 'COP / noche pareja',
            image: 'assets/partners/mystic-paradise/mystic-domo-celestial.webp',
            perks: ['Telescopio Astronómico', 'Jacuzzi Exterior', 'Fogatero Íntimo', 'Desayuno Incluido'],
            url: 'booking.html?product=glamping-mystic-celestial'
        },
        {
            id: 'mystic-suite-romance',
            category: 'domos',
            tag: 'ESCAPADA ROMÁNTICA',
            partner: 'MYSTIC PARADISE GLAMPING',
            location: 'Muelle Mystic · Lago Calima',
            title: 'Suite Domo Noche Romántica VIP',
            desc: 'La velada romántica definitiva con botella de vino reserva, cena servida a la luz de las velas y jacuzzi con pétalos e hidromasaje.',
            rating: '5.0',
            reviews: '(98 reseñas)',
            price: '$590.000',
            unit: 'COP / noche pareja',
            image: 'assets/partners/mystic-paradise/mystic-domo-vip.webp',
            perks: ['Botella Reserva', 'Cena Gourmet a Velas', 'Decoración Romántica', 'Jacuzzi con Pétalos'],
            url: 'booking.html?product=paquete-mystic-noche-romantica'
        },
        {
            id: 'la-huerta-superior',
            category: 'hoteles',
            tag: 'HOTEL BOUTIQUE',
            partner: 'LA HUERTA HOTEL & SPA',
            location: 'Reserva Yotoco · Lago Calima',
            title: 'Habitación Superior Campestre',
            desc: 'Arquitectura bioclimática en maderas nobles con balcón privado al bosque de niebla, baño de bosque y gastronomía orgánica farm-to-table.',
            rating: '4.96',
            reviews: '(58 reseñas)',
            price: '$320.000',
            unit: 'COP / noche',
            image: 'assets/partners/la-huerta/la-huerta-superior.jpg',
            perks: ['Jardín Privado', 'Cocina de Huerta', 'Piscina Campestre', 'Baño de Bosque'],
            url: 'booking.html?product=hotel-la-huerta-habitacion-superior'
        },
        {
            id: 'la-huerta-cabana',
            category: 'cabanas',
            tag: 'CABAÑA FAMILIAR',
            partner: 'LA HUERTA HOTEL & SPA',
            location: 'Valle Calima · Yotoco',
            title: 'Cabaña Campestre El Huerto (Hasta 6 Pers)',
            desc: 'Cabaña campestre privada para familias y amigos con deck exterior, asador BBQ, cocina equipada y acceso total a piscinas.',
            rating: '4.97',
            reviews: '(42 reseñas)',
            price: '$650.000',
            unit: 'COP / noche grupo',
            image: 'assets/partners/la-huerta/la-huerta-cabana.jpg',
            perks: ['Deck con Asador BBQ', 'Cocina Equipada', 'Acceso a Piscina', 'Fogata Familiar'],
            url: 'booking.html?product=hotel-la-huerta-cabana-familiar'
        },
        {
            id: 'mystic-camping-vip',
            category: 'cabanas',
            tag: 'ECO-CAMPING VIP',
            partner: 'MYSTIC PARADISE GLAMPING',
            location: 'Orilla del Lago · Darién',
            title: 'Camping Boutique Frente al Lago',
            desc: 'Camping de estándar boutique con plataforma techada de madera, muelle náutico directo al agua, duchas calientes y fogata comunitaria.',
            rating: '4.91',
            reviews: '(73 reseñas)',
            price: '$190.000',
            unit: 'COP / noche',
            image: 'assets/partners/mystic-paradise/mystic-camping.jpg',
            perks: ['Plataforma Techada', 'Muelle Privado', 'Duchas Calientes', 'Zona de Fogatas'],
            url: 'booking.html?product=glamping-mystic-camping-vip'
        }
    ];

    let currentCategory = 'all';
    let currentLodgingId = LODGINGS[0].id;

    function renderStage(lodging) {
        const stageImg = document.getElementById('stage-main-img');
        const badgeTag = document.getElementById('stage-badge-tag');
        const ratingVal = document.getElementById('stage-rating-val');
        const reviewsVal = document.getElementById('stage-reviews-val');
        const partner = document.getElementById('stage-info-partner');
        const title = document.getElementById('stage-info-title');
        const desc = document.getElementById('stage-info-desc');
        const locationText = document.getElementById('stage-location-text');
        const perksRow = document.getElementById('stage-info-perks');
        const priceVal = document.getElementById('stage-price-val');
        const priceUnit = document.getElementById('stage-price-unit');
        const reserveBtn = document.getElementById('stage-reserve-btn');
        const galleryLink = document.getElementById('stage-gallery-link');

        if (!stageImg) return;

        // Smooth transition
        stageImg.style.opacity = '0.35';
        stageImg.style.transform = 'scale(1.02)';

        setTimeout(() => {
            stageImg.src = lodging.image;
            stageImg.alt = lodging.title;
            badgeTag.textContent = lodging.tag;
            ratingVal.textContent = lodging.rating;
            reviewsVal.textContent = lodging.reviews;
            partner.textContent = lodging.partner;
            title.textContent = lodging.title;
            if (desc) desc.textContent = lodging.desc;
            if (locationText) locationText.textContent = lodging.location;
            priceVal.textContent = lodging.price;
            priceUnit.textContent = lodging.unit;
            reserveBtn.href = lodging.url;
            if (galleryLink) galleryLink.href = lodging.url;

            perksRow.innerHTML = lodging.perks.map(p => '<span class="lodging-perk-item">' + p + '</span>').join('<span class="perk-dot">·</span>');

            stageImg.style.opacity = '1';
            stageImg.style.transform = 'scale(1)';
        }, 150);
    }

    function renderFilmstrip() {
        const track = document.getElementById('filmstrip-track');
        if (!track) return;

        const filtered = currentCategory === 'all'
            ? LODGINGS
            : LODGINGS.filter(l => l.category === currentCategory);

        track.innerHTML = filtered.map(lodging => {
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
        }).join('');

        track.querySelectorAll('.lodging-thumb-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = card.dataset.id;
                const lodging = LODGINGS.find(l => l.id === id);
                if (lodging) {
                    currentLodgingId = id;
                    track.querySelectorAll('.lodging-thumb-card').forEach(c => c.classList.remove('active'));
                    card.classList.add('active');
                    card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                    renderStage(lodging);
                }
            });
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    card.click();
                }
            });
        });

        if (!filtered.some(l => l.id === currentLodgingId) && filtered.length > 0) {
            currentLodgingId = filtered[0].id;
            renderStage(filtered[0]);
            const firstCard = track.querySelector('.lodging-thumb-card');
            if (firstCard) firstCard.classList.add('active');
        }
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
                renderFilmstrip();
            });
        });

        const track = document.getElementById('filmstrip-track');
        const prevBtn = document.getElementById('filmstrip-prev');
        const nextBtn = document.getElementById('filmstrip-next');

        if (prevBtn && track) {
            prevBtn.addEventListener('click', () => {
                track.scrollBy({ left: -280, behavior: 'smooth' });
            });
        }
        if (nextBtn && track) {
            nextBtn.addEventListener('click', () => {
                track.scrollBy({ left: 280, behavior: 'smooth' });
            });
        }

        renderFilmstrip();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initEvents);
    } else {
        initEvents();
    }
})();`;

const oldScriptRegex = /\(function initLodgingMasterStage\(\) \{[\s\S]*?\}\)\(\);/;
if (oldScriptRegex.test(html)) {
    html = html.replace(oldScriptRegex, newScript);
    console.log('Replaced initLodgingMasterStage script with enriched version');
} else {
    console.warn('Could not find old initLodgingMasterStage script');
}

fs.writeFileSync(indexPath, html, 'utf-8');
console.log('index.html enriched successfully!');
