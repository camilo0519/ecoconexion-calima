const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf-8');

// The new HTML for Master Stage & Filmstrip
const newLodgingSection = `    <!-- Sección: Alojamientos Exclusivos - The Master Stage & Filmstrip (CRO Luxe) -->
    <section id="alojamientos" class="lodging-stage-section" aria-label="Alojamientos exclusivos en el Lago Calima">
        <div class="container">
            
            <!-- Encabezado Editorial -->
            <div class="lodging-stage-header">
                <span class="lodging-stage-kicker">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>
                    ALOJAMIENTOS EXCLUSIVOS · LAGO CALIMA
                </span>
                <h2 class="lodging-stage-title">Refugios de Ensueño: Glampings, Domos &amp; Hoteles Boutique</h2>
                <p class="lodging-stage-subtitle">
                    Despierta suspendido sobre las aguas o inmerso en la serenidad del bosque de niebla. Estadías certificadas con jacuzzi climatizado, arquitectura sostenible y vistas privilegiadas.
                </p>
            </div>

            <!-- Filtros por Categoría de Hospedaje -->
            <div class="lodging-filter-bar" role="tablist">
                <button type="button" class="lodging-filter-tab active" data-category="all" role="tab" aria-selected="true">
                    <span>Todos los Alojamientos</span>
                    <span class="lodging-filter-count" id="count-all">6</span>
                </button>
                <button type="button" class="lodging-filter-tab" data-category="domos" role="tab" aria-selected="false">
                    <span>🛖 Glamping &amp; Domos Flotantes</span>
                    <span class="lodging-filter-count" id="count-domos">3</span>
                </button>
                <button type="button" class="lodging-filter-tab" data-category="hoteles" role="tab" aria-selected="false">
                    <span>🌿 Hoteles Boutique &amp; Suites</span>
                    <span class="lodging-filter-count" id="count-hoteles">1</span>
                </button>
                <button type="button" class="lodging-filter-tab" data-category="cabanas" role="tab" aria-selected="false">
                    <span>🏡 Cabañas &amp; Eco-Camping</span>
                    <span class="lodging-filter-count" id="count-cabanas">2</span>
                </button>
            </div>

            <!-- Escenario Principal (The Master Stage) -->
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

                <!-- Barra de Control Flotante de Cristal (Luxe Bottom Bar) -->
                <div class="lodging-stage-floating-bar">
                    <div class="lodging-info-col">
                        <span class="lodging-info-kicker" id="stage-info-partner">MYSTIC PARADISE GLAMPING</span>
                        <h3 class="lodging-info-title" id="stage-info-title">Domo Flotante VIP con Jacuzzi Hidromasaje</h3>
                        <div class="lodging-perks-row" id="stage-info-perks">
                            <span class="lodging-perk-pill">♨️ Jacuzzi 38°C</span>
                            <span class="lodging-perk-pill">🕸️ Malla Catamarán</span>
                            <span class="lodging-perk-pill">🍳 Desayuno Campestre</span>
                            <span class="lodging-perk-pill">🎬 Cine Picnic</span>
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

            <!-- Tira Fílmica Deslizable (Filmstrip Carousel) -->
            <div class="lodging-filmstrip-wrapper">
                <button type="button" class="lodging-filmstrip-btn" id="filmstrip-prev" aria-label="Alojamiento anterior">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m15 18-6-6 6-6"/></svg>
                </button>

                <div class="lodging-filmstrip-track" id="filmstrip-track" role="list" aria-label="Lista de alojamientos disponibles">
                    <!-- Cards se renderizan dinámicamente -->
                </div>

                <button type="button" class="lodging-filmstrip-btn" id="filmstrip-next" aria-label="Siguiente alojamiento">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg>
                </button>
            </div>

        </div>
    </section>`;

// Replace old #modos-viaje
const sectionStartRegex = /<!-- Sección 4: Estilos de Viaje[\s\S]*?<section id="modos-viaje"[\s\S]*?<\/section>/;

if (sectionStartRegex.test(html)) {
    html = html.replace(sectionStartRegex, newLodgingSection);
    console.log('Successfully replaced #modos-viaje with new Master Stage section');
} else {
    console.error('Could not find #modos-viaje section to replace');
    process.exit(1);
}

// Add the Master Stage interactive script before </body>
const masterStageScript = `
<script>
// ==========================================================================
// MASTER STAGE & FILMSTRIP INTERACTIVE CONTROLLER (Alojamientos Eco Calima)
// ==========================================================================
(function initLodgingMasterStage() {
    const LODGINGS = [
        {
            id: 'mystic-domo-vip',
            category: 'domos',
            tag: 'DOMO FLOTANTE VIP',
            partner: 'MYSTIC PARADISE GLAMPING',
            title: 'Domo Flotante VIP con Jacuzzi Hidromasaje',
            rating: '4.98',
            reviews: '(84 reseñas)',
            price: '$420.000',
            unit: 'COP / noche pareja',
            image: 'assets/partners/mystic-paradise/mystic-domo-vip.webp',
            perks: ['♨️ Jacuzzi 38°C', '🕸️ Malla Catamarán', '🍳 Desayuno Campestre', '🎬 Cine Picnic'],
            url: 'booking.html?product=glamping-mystic-paradise-vip'
        },
        {
            id: 'mystic-domo-celestial',
            category: 'domos',
            tag: 'DOMO MIRADOR 360°',
            partner: 'MYSTIC PARADISE GLAMPING',
            title: 'Domo Celestial Mirador de Estrellas',
            rating: '4.95',
            reviews: '(61 reseñas)',
            price: '$380.000',
            unit: 'COP / noche pareja',
            image: 'assets/partners/mystic-paradise/mystic-domo-celestial.webp',
            perks: ['🔭 Telescopio Astronómico', '♨️ Jacuzzi Exterior', '🔥 Fogatero Íntimo', '🍳 Desayuno Incluido'],
            url: 'booking.html?product=glamping-mystic-celestial'
        },
        {
            id: 'mystic-suite-romance',
            category: 'domos',
            tag: 'ESCAPADA ROMÁNTICA',
            partner: 'MYSTIC PARADISE GLAMPING',
            title: 'Suite Domo Noche Romántica VIP',
            rating: '5.0',
            reviews: '(98 reseñas)',
            price: '$590.000',
            unit: 'COP / noche pareja',
            image: 'assets/partners/mystic-paradise/mystic-romance.webp',
            perks: ['🍷 Botella Reserva', '🕯️ Cena Gourmet Velas', '🌹 Decoración Romántica', '♨️ Jacuzzi Pétalos'],
            url: 'booking.html?product=paquete-mystic-noche-romantica'
        },
        {
            id: 'la-huerta-superior',
            category: 'hoteles',
            tag: 'HOTEL BOUTIQUE',
            partner: 'LA HUERTA HOTEL & SPA',
            title: 'Habitación Superior Campestre',
            rating: '4.96',
            reviews: '(58 reseñas)',
            price: '$320.000',
            unit: 'COP / noche',
            image: 'assets/partners/la-huerta/la-huerta-superior.jpg',
            perks: ['🌿 Jardín Privado', '🍳 Cocina de Huerta', '🏊 Piscina Campestre', '🌲 Baño de Bosque'],
            url: 'booking.html?product=hotel-la-huerta-habitacion-superior'
        },
        {
            id: 'la-huerta-cabana',
            category: 'cabanas',
            tag: 'CABAÑA FAMILIAR',
            partner: 'LA HUERTA HOTEL & SPA',
            title: 'Cabaña Campestre El Huerto (Hasta 6 Pers)',
            rating: '4.97',
            reviews: '(42 reseñas)',
            price: '$650.000',
            unit: 'COP / noche grupo',
            image: 'assets/partners/la-huerta/la-huerta-cabana.jpg',
            perks: ['🍖 Deck con Asador BBQ', '🍳 Cocina Equipada', '🏊 Acceso a Piscina', '🔥 Fogata Familiar'],
            url: 'booking.html?product=hotel-la-huerta-cabana-familiar'
        },
        {
            id: 'mystic-camping-vip',
            category: 'cabanas',
            tag: 'ECO-CAMPING VIP',
            partner: 'MYSTIC PARADISE GLAMPING',
            title: 'Camping Boutique Frente al Lago',
            rating: '4.91',
            reviews: '(73 reseñas)',
            price: '$190.000',
            unit: 'COP / noche',
            image: 'assets/partners/mystic-paradise/mystic-camping.jpg',
            perks: ['🪵 Plataforma Techada', '🚤 Muelle Privado', '🚿 Duchas Calientes', '🔥 Zona de Fogatas'],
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
        const perksRow = document.getElementById('stage-info-perks');
        const priceVal = document.getElementById('stage-price-val');
        const priceUnit = document.getElementById('stage-price-unit');
        const reserveBtn = document.getElementById('stage-reserve-btn');

        if (!stageImg) return;

        // Smooth transition
        stageImg.style.opacity = '0.3';
        stageImg.style.transform = 'scale(1.02)';

        setTimeout(() => {
            stageImg.src = lodging.image;
            stageImg.alt = lodging.title;
            badgeTag.textContent = lodging.tag;
            ratingVal.textContent = lodging.rating;
            reviewsVal.textContent = lodging.reviews;
            partner.textContent = lodging.partner;
            title.textContent = lodging.title;
            priceVal.textContent = lodging.price;
            priceUnit.textContent = lodging.unit;
            reserveBtn.href = lodging.url;

            perksRow.innerHTML = lodging.perks.map(p => '<span class="lodging-perk-pill">' + p + '</span>').join('');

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
                '<div class="lodging-thumb-content">' +
                    '<span class="lodging-thumb-tag">' + lodging.tag + '</span>' +
                    '<div class="lodging-thumb-title">' + lodging.title + '</div>' +
                    '<div class="lodging-thumb-price">' + lodging.price + '</div>' +
                '</div>' +
            '</div>';
        }).join('');

        // Attach click listeners to cards
        track.querySelectorAll('.lodging-thumb-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = card.dataset.id;
                const lodging = LODGINGS.find(l => l.id === id);
                if (lodging) {
                    currentLodgingId = id;
                    track.querySelectorAll('.lodging-thumb-card').forEach(c => c.classList.remove('active'));
                    card.classList.add('active');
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

        // Ensure active lodging is in the filtered list
        if (!filtered.some(l => l.id === currentLodgingId) && filtered.length > 0) {
            currentLodgingId = filtered[0].id;
            renderStage(filtered[0]);
            const firstCard = track.querySelector('.lodging-thumb-card');
            if (firstCard) firstCard.classList.add('active');
        }
    }

    function initEvents() {
        // Filter tabs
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

        // Prev / Next filmstrip controls
        const track = document.getElementById('filmstrip-track');
        const prevBtn = document.getElementById('filmstrip-prev');
        const nextBtn = document.getElementById('filmstrip-next');

        if (prevBtn && track) {
            prevBtn.addEventListener('click', () => {
                track.scrollBy({ left: -240, behavior: 'smooth' });
            });
        }
        if (nextBtn && track) {
            nextBtn.addEventListener('click', () => {
                track.scrollBy({ left: 240, behavior: 'smooth' });
            });
        }

        renderFilmstrip();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initEvents);
    } else {
        initEvents();
    }
})();
</script>
`;

if (!html.includes('initLodgingMasterStage')) {
    html = html.replace('</body>', masterStageScript + '\n</body>');
    console.log('Appended initLodgingMasterStage script before </body>');
}

fs.writeFileSync(indexPath, html, 'utf-8');
console.log('index.html updated successfully with Master Stage & Filmstrip!');
