const fs = require('fs');
const path = require('path');

console.log('=== Integrando AMBAS Secciones: 5 Story Cards + Grandes Santuarios Insignia ===');

const indexPath = path.join(__dirname, '..', 'index.html');
const cssPath = path.join(__dirname, '..', 'assets', 'css', 'styles.css');

// SVGs
const SVGS = {
    sparkle: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>`,
    arrowRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    arrowLeft: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`,
    star: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    location: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    whatsapp: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.176 8.176 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24-1.45 0-2.86-.38-4.1-1.11l-.29-.17-3.05.8 1.05-2.97-.19-.3a8.18 8.18 0 0 1-1.26-4.47c0-4.54 3.7-8.24 8.24-8.24h-.01zm4.5 11.66c-.25.7-.99 1.29-1.74 1.45-.51.11-1.17.2-3.41-.73-2.86-1.19-4.7-4.1-4.84-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.36c.26-.28.58-.35.77-.35.19 0 .39 0 .56.01.18.01.42-.07.66.5.25.6.86 2.09.93 2.24.08.16.13.34.02.55-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.33.33-.14.65.19.33.85 1.4 1.82 2.26 1.25 1.11 2.3 1.46 2.63 1.62.33.16.52.14.71-.08.2-.22.84-.98 1.07-1.32.22-.34.45-.28.75-.17.3.11 1.9.9 2.23 1.06.33.16.55.25.63.39.08.13.08.77-.17 1.47z"/></svg>`,
    external: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
};

// 1. SECCIÓN A: 5 VERTICAL STORY CARDS (Categorías de Hospedaje)
const CATEGORIES = [
    {
        num: '01',
        badge: 'PAREJAS',
        badgeClass: 'badge-gold',
        kicker: 'DOMOS & JACUZZI',
        title: 'GLAMPING',
        img: 'assets/partners/mystic-paradise/mystic-domo-celestial.webp',
        alt: 'Glamping con Jacuzzi frente al Lago Calima',
        url: 'alojamientos.html?subfilter=glamping'
    },
    {
        num: '02',
        badge: 'VISTA LAGO',
        badgeClass: 'badge-teal',
        kicker: 'MADERA & BOSQUE',
        title: 'CABAÑAS',
        img: 'assets/partners/la-huerta/la-huerta-cabana.jpg',
        alt: 'Cabañas Campestres en Madera y Piedra',
        url: 'alojamientos.html?subfilter=cabana'
    },
    {
        num: '03',
        badge: 'PISCINA & BBQ',
        badgeClass: 'badge-cyan',
        kicker: 'GRUPOS & FAMILIAS',
        title: 'FINCAS',
        img: 'assets/partners/la-huerta/la-huerta-hero.jpg',
        alt: 'Fincas y Chalets con Piscina para Grupos',
        url: 'alojamientos.html?subfilter=finca'
    },
    {
        num: '04',
        badge: 'CONFORT TOTAL',
        badgeClass: 'badge-amber',
        kicker: 'SUITES & BUFFET',
        title: 'HOTELES',
        img: 'assets/partners/la-huerta/la-huerta-suite.jpg',
        alt: 'Hoteles Boutique y Suites de Alta Gama',
        url: 'alojamientos.html?subfilter=hotel'
    },
    {
        num: '05',
        badge: 'AVENTURA',
        badgeClass: 'badge-emerald',
        kicker: 'FOGATAS & ESTRELLAS',
        title: 'CAMPING',
        img: 'assets/partners/mystic-paradise/mystic-camping.jpg',
        alt: 'Camping Natural Frente al Lago Calima',
        url: 'alojamientos.html?subfilter=camping'
    }
];

const cardsHtml = CATEGORIES.map(cat => `
                <!-- Card ${cat.num}: ${cat.title} -->
                <a href="${cat.url}" class="story-category-card" aria-label="Explorar ${cat.title} en Lago Calima">
                    <div class="story-card-media">
                        <img src="${cat.img}" 
                             alt="${cat.alt}" 
                             class="story-card-img" 
                             loading="lazy">
                        <div class="story-card-scrim"></div>
                    </div>

                    <!-- Top Bar Badges -->
                    <div class="story-card-top">
                        <span class="story-num-pill">${cat.num}</span>
                        <span class="story-tag-pill ${cat.badgeClass}">${cat.badge}</span>
                    </div>

                    <!-- Bottom Content -->
                    <div class="story-card-bottom">
                        <span class="story-card-kicker">${cat.kicker}</span>
                        <h3 class="story-card-title">${cat.title}</h3>
                        <div class="story-card-arrow-box">
                            <span class="story-arrow-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
                        </div>
                    </div>
                </a>`).join('\n');

const sectionStoriesHtml = `    <!-- Sección 1: Categorías de Alojamiento (5 Vertical Story Cards Luxe) -->
    <section id="categorias-alojamiento" class="stories-showcase-section" aria-label="Categorías de Hospedaje en Lago Calima">
        <div class="container">
            <!-- Encabezado Editorial -->
            <div class="stories-header-luxe">
                <span class="stories-tagline">
                    ${SVGS.sparkle} EXPLORA POR TIPO DE ESTADÍA · LAGO CALIMA
                </span>
                <h2 class="stories-title-luxe">Elige Tu Experiencia de Hospedaje</h2>
                <p class="stories-subtitle-luxe">
                    Descubre el refugio perfecto para cada plan: desde escapadas románticas en glamping con jacuzzi privado hasta cabañas de bosque, fincas familiares y hoteles boutique de confort total.
                </p>
                <div class="stories-header-trust-pills">
                    <span>✦ 5 Categorías de Estadía</span>
                    <span class="trust-pill-dot">·</span>
                    <span>🛡️ Tarifa Directa Garantizada</span>
                    <span class="trust-pill-dot">·</span>
                    <span>⭐ 4.96/5 Calificación Verificada</span>
                </div>
            </div>

            <!-- Grid de 5 Vertical Story Cards -->
            <div class="stories-cards-grid">
${cardsHtml}
            </div>

            <div class="stories-mobile-hint" aria-hidden="true">
                <span>Desliza para explorar categorías →</span>
            </div>
        </div>
    </section>`;

// 2. SECCIÓN B: LOS GRANDES SANTUARIOS DEL LAGO CALIMA (Cinematic Master Stage)
const sectionSanctuariesHtml = `    <!-- Sección 2: Aliados y Santuarios Insignia Oficiales (#aliados) -->
    <section id="aliados-showcase" class="aliados-section cinematic-resort-mode" aria-label="Santuarios Oficiales Insignia del Lago Calima">
        <div class="container">
            <!-- Encabezado Editorial -->
            <div class="aliados-header-luxe">
                <span class="aliados-tagline">
                    ${SVGS.sparkle} HOSPITALIDAD DE CLASE MUNDIAL · CENTROS INSIGNIA OFICIALES
                </span>
                <h2 class="aliados-title-luxe">Los Grandes Santuarios del Lago Calima</h2>
                <p class="aliados-subtitle-luxe">
                    Conoce y reserva directamente en nuestros dos centros insignia oficiales. Una selección curada de hospitalidad regenerativa, domos flotantes sobre el agua y confort de resort con tarifa directa garantizada.
                </p>
                <div class="aliados-header-trust-pills">
                    <span>✦ 2 Centros Insignia Oficiales</span>
                    <span class="trust-pill-dot">·</span>
                    <span>🛡️ Tarifa Directa Garantizada</span>
                    <span class="trust-pill-dot">·</span>
                    <span>⭐ 4.96/5 Calificación Verificada</span>
                </div>
            </div>

            <!-- Master Stage Component: 1 Santuario Activo a la Izquierda · Riel de Selección a la Derecha -->
            <div class="cinematic-master-stage" id="sanctuaries-stage" data-active-index="0">
                
                <!-- Fondos Fotográficos Panorámicos en Crossfade -->
                <div class="cinematic-backdrop-layer">
                    <img id="stage-bg-0" 
                         src="assets/partners/la-huerta/la-huerta-hero.jpg" 
                         alt="La Huerta Hotel - Hotel Boutique y Turismo Regenerativo" 
                         class="stage-backdrop-img active"
                         loading="lazy">
                    <img id="stage-bg-1" 
                         src="assets/partners/mystic-paradise/mystic-hero.jpg" 
                         alt="Mystic Paradise Glamping - Vista Panorámica Oficial" 
                         class="stage-backdrop-img"
                         loading="lazy">
                    <div class="stage-scrim-overlay"></div>
                </div>

                <!-- Grilla Principal -->
                <div class="cinematic-stage-grid">
                    
                    <!-- Lado Izquierdo: Contenido Editorial del Centro Activo -->
                    <div class="cinematic-showcase-content">
                        
                        <!-- SLIDE 0: La Huerta Hotel -->
                        <div class="sanctuary-slide-pane active" id="slide-center-0" data-index="0">
                            <div class="stage-top-meta">
                                <span class="stage-kicker">✦ SANTUARIO 01 · RETIRO BIOCLIMÁTICO</span>
                                <div class="stage-rating-pill">
                                    <span class="rating-star">${SVGS.star}</span>
                                    <strong class="num-tabular">4.98</strong>
                                    <span class="rating-count">(92 reseñas)</span>
                                </div>
                            </div>

                            <h3 class="stage-title">La Huerta Hotel</h3>
                            <div class="stage-location-row">
                                ${SVGS.location}
                                <span>Yotoco · Reserva Forestal Lago Calima · RNT 192842</span>
                            </div>

                            <p class="stage-narrative">
                                Pionero en hospitalidad consciente en el Valle del Cauca. Una experiencia donde los alimentos van directamente de su huerta orgánica a tu mesa, combinada con senderismo en la Reserva Forestal de Yotoco, spa holístico climatizado y navegación en kayaks.
                            </p>

                            <!-- 4 Pilares en una sola fila compacta -->
                            <div class="stage-pills-row">
                                <span class="stage-pill-item">Cocina Farm-to-Table</span>
                                <span class="stage-pill-item">Baños de Bosque</span>
                                <span class="stage-pill-item">Spa &amp; Piscina</span>
                                <span class="stage-pill-item">Kayaks en el Lago</span>
                            </div>

                            <!-- Footer Comercial Limpio y Decisivo -->
                            <div class="stage-bottom-bar">
                                <div class="stage-price-group">
                                    <span class="stage-price-kicker">Tarifa Directa Oficial</span>
                                    <div class="stage-price-digits">
                                        <span class="price-val num-tabular">Desde $320.000</span>
                                        <span class="price-curr">COP</span>
                                        <span class="price-unit">/ noche</span>
                                    </div>
                                    <span class="stage-price-benefit">✓ Desayuno orgánico artesanal incluido</span>
                                </div>

                                <div class="stage-cta-cluster">
                                    <a href="booking.html?product=hotel-la-huerta-suite-organica" class="btn-stage-primary" title="Reservar estadía con tarifa directa">
                                        <span>Reservar Estadía</span>
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                                    </a>
                                    <a href="https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20reservar%20mi%20estad%C3%ADa%20en%20La%20Huerta%20Hotel" target="_blank" rel="noopener noreferrer" class="btn-stage-whatsapp" title="Hablar con asesor concierge por WhatsApp">
                                        ${SVGS.whatsapp}
                                        <span>Asesor</span>
                                    </a>
                                    <a href="https://lahuertahotel.com.co/" target="_blank" rel="noopener noreferrer" class="btn-stage-link" title="Sitio oficial del hotel">
                                        <span>Sitio Oficial</span>
                                        ${SVGS.external}
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- SLIDE 1: Mystic Paradise Glamping -->
                        <div class="sanctuary-slide-pane" id="slide-center-1" data-index="1">
                            <div class="stage-top-meta">
                                <span class="stage-kicker">✦ SANTUARIO 02 · DOMOS &amp; NÁUTICA</span>
                                <div class="stage-rating-pill">
                                    <span class="rating-star">${SVGS.star}</span>
                                    <strong class="num-tabular">4.95</strong>
                                    <span class="rating-count">(84 reseñas)</span>
                                </div>
                            </div>

                            <h3 class="stage-title">Mystic Paradise Glamping</h3>
                            <div class="stage-location-row">
                                ${SVGS.location}
                                <span>Darién · Muelle Exclusivo Lago Calima · RNT 160492</span>
                            </div>

                            <p class="stage-narrative">
                                El glamping más icónico sobre las aguas del Lago Calima. Domos geodésicos flotantes equipados con jacuzzi de hidromasaje privado climatizado, malla catamarán suspendida sobre el lago, veladas con cine picnic al aire libre y muelle propio para deportes náuticos.
                            </p>

                            <!-- 4 Pilares en una sola fila compacta -->
                            <div class="stage-pills-row">
                                <span class="stage-pill-item">Jacuzzi Hidromasaje Privado</span>
                                <span class="stage-pill-item">Cine Picnic Bajo Estrellas</span>
                                <span class="stage-pill-item">Muelle Propio &amp; Jetski</span>
                                <span class="stage-pill-item">Pet Friendly VIP</span>
                            </div>

                            <!-- Footer Comercial Limpio y Decisivo -->
                            <div class="stage-bottom-bar">
                                <div class="stage-price-group">
                                    <span class="stage-price-kicker">Tarifa Directa Oficial</span>
                                    <div class="stage-price-digits">
                                        <span class="price-val num-tabular">Desde $380.000</span>
                                        <span class="price-curr">COP</span>
                                        <span class="price-unit">/ pareja</span>
                                    </div>
                                    <span class="stage-price-benefit">✓ Desayuno campestre &amp; cóctel de bienvenida</span>
                                </div>

                                <div class="stage-cta-cluster">
                                    <a href="booking.html?product=glamping-mystic-paradise-vip" class="btn-stage-primary" title="Reservar domo geodésico con tarifa directa">
                                        <span>Reservar Domo</span>
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                                    </a>
                                    <a href="https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20reservar%20mi%20domo%20en%20Mystic%20Paradise%20Glamping" target="_blank" rel="noopener noreferrer" class="btn-stage-whatsapp" title="Hablar con asesor concierge por WhatsApp">
                                        ${SVGS.whatsapp}
                                        <span>Asesor</span>
                                    </a>
                                    <a href="https://www.mysticparadiseglamping.com/" target="_blank" rel="noopener noreferrer" class="btn-stage-link" title="Sitio oficial de Mystic Paradise">
                                        <span>Sitio Oficial</span>
                                        ${SVGS.external}
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- Barra de Navegación Numérica Minimalista -->
                        <div class="stage-pagination-strip">
                            <div class="stage-counter-box">
                                <span id="current-slide-num" class="num-tabular counter-active">01</span>
                                <span class="counter-slash">/</span>
                                <span class="num-tabular counter-total">02</span>
                            </div>
                            <div class="stage-nav-arrows">
                                <button type="button" class="stage-arrow-btn" id="btn-prev-sanctuary" aria-label="Santuario anterior">
                                    ${SVGS.arrowLeft}
                                </button>
                                <button type="button" class="stage-arrow-btn" id="btn-next-sanctuary" aria-label="Siguiente santuario">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                                </button>
                            </div>
                        </div>

                    </div>


                    <!-- Lado Derecho: Riel Elegante con Exactamente 2 Santuarios Oficiales -->
                    <aside class="cinematic-rail" aria-label="Selección de Santuarios Oficiales">
                        <div class="rail-header">
                            <span class="rail-header-title">SANTUARIOS INSIGNIA</span>
                            <span class="rail-header-tag">2 OFICIALES</span>
                        </div>

                        <div class="rail-cards-container" role="tablist">
                            
                            <!-- Tarjeta 01: La Huerta Hotel -->
                            <div class="rail-center-card active" 
                                 id="rail-tab-0" 
                                 role="tab" 
                                 tabindex="0" 
                                 aria-selected="true" 
                                 data-target-index="0">
                                <div class="rail-center-media">
                                    <img src="assets/partners/la-huerta/la-huerta-hero.jpg" 
                                         alt="La Huerta Hotel" 
                                         class="rail-center-img" 
                                         loading="lazy">
                                    <div class="rail-center-badge">★ 4.98</div>
                                </div>
                                <div class="rail-center-body">
                                    <span class="rail-center-kicker">SANTUARIO 01 · YOTOCO</span>
                                    <h4 class="rail-center-name">La Huerta Hotel</h4>
                                    <p class="rail-center-desc">Retiro Bioclimático &amp; Spa Holístico</p>
                                    <div class="rail-center-rate">
                                        <span class="rate-val">Desde $320.000</span>
                                        <span class="rate-unit">COP / noche</span>
                                    </div>
                                </div>
                                <div class="rail-active-indicator"></div>
                            </div>

                            <!-- Tarjeta 02: Mystic Paradise Glamping -->
                            <div class="rail-center-card" 
                                 id="rail-tab-1" 
                                 role="tab" 
                                 tabindex="0" 
                                 aria-selected="false" 
                                 data-target-index="1">
                                <div class="rail-center-media">
                                    <img src="assets/partners/mystic-paradise/mystic-hero.jpg" 
                                         alt="Mystic Paradise Glamping" 
                                         class="rail-center-img" 
                                         loading="lazy">
                                    <div class="rail-center-badge">★ 4.95</div>
                                </div>
                                <div class="rail-center-body">
                                    <span class="rail-center-kicker">SANTUARIO 02 · DARIÉN</span>
                                    <h4 class="rail-center-name">Mystic Paradise</h4>
                                    <p class="rail-center-desc">Domos Flotantes &amp; Deportes Náuticos</p>
                                    <div class="rail-center-rate">
                                        <span class="rate-val">Desde $380.000</span>
                                        <span class="rate-unit">COP / pareja</span>
                                    </div>
                                </div>
                                <div class="rail-active-indicator"></div>
                            </div>

                        </div>
                    </aside>

                </div>
            </div>

        </div>
    </section>`;

// CSS Combinado Completo
const combinedCss = `/* ───────────────────────────────────────────────────────────────
   1. PORTAL DE ALOJAMIENTOS: 5 VERTICAL STORY CARDS (LUXE EDITION)
─────────────────────────────────────────────────────────────── */
.stories-showcase-section {
    padding: 105px 0 115px;
    background: radial-gradient(circle at 50% 0%, rgba(16, 42, 28, 0.45) 0%, rgba(4, 11, 7, 0.98) 70%, #020704 100%);
    position: relative;
    border-top: 1px solid rgba(223, 161, 53, 0.22);
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    overflow: hidden;
}

.stories-showcase-section::before {
    content: "";
    position: absolute;
    top: 5%;
    left: 50%;
    transform: translateX(-50%);
    width: 950px;
    height: 520px;
    background: radial-gradient(circle, rgba(223, 161, 53, 0.09) 0%, rgba(52, 211, 153, 0.04) 40%, transparent 70%);
    pointer-events: none;
    z-index: 0;
}

.stories-header-luxe {
    text-align: center;
    max-width: 900px;
    margin: 0 auto 52px;
    position: relative;
    z-index: 2;
    padding: 0 20px;
}

.stories-tagline {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 7px 18px;
    border-radius: 999px;
    background: rgba(223, 161, 53, 0.1);
    border: 1px solid rgba(223, 161, 53, 0.35);
    color: #f7d58b;
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-bottom: 18px;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
}

.stories-tagline svg {
    color: var(--accent-gold, #dfa135);
}

.stories-title-luxe {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: clamp(2.2rem, 3.8vw, 3.2rem);
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.03em;
    line-height: 1.15;
    margin: 0 0 16px 0;
    text-wrap: balance;
}

.stories-subtitle-luxe {
    font-size: clamp(0.98rem, 1.4vw, 1.08rem);
    color: #cbd5e1;
    max-width: 65ch;
    margin: 0 auto;
    line-height: 1.68;
    text-wrap: pretty;
    font-weight: 400;
}

.stories-header-trust-pills {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-top: 20px;
    flex-wrap: wrap;
    font-size: 0.78rem;
    font-weight: 600;
    color: #94a3b8;
}

.stories-header-trust-pills span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
}

.trust-pill-dot {
    color: rgba(223, 161, 53, 0.5);
    font-weight: 800;
}

.stories-cards-grid {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 18px;
    max-width: 1400px;
    margin: 0 auto;
}

.story-category-card {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 520px;
    border-radius: 24px;
    overflow: hidden;
    padding: 22px 20px 26px;
    text-decoration: none;
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 
        0 4px 14px rgba(0, 0, 0, 0.4),
        0 16px 36px rgba(0, 0, 0, 0.5),
        inset 0 1px 0 rgba(255, 255, 255, 0.18);
    transition: transform 0.38s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.38s ease, border-color 0.38s ease;
    cursor: pointer;
    background: #040c07;
}

.story-category-card:hover {
    transform: translateY(-10px);
    border-color: rgba(223, 161, 53, 0.7);
    box-shadow: 
        0 8px 20px rgba(0, 0, 0, 0.4),
        0 24px 50px rgba(0, 0, 0, 0.65),
        0 0 35px rgba(223, 161, 53, 0.22),
        inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.story-category-card:active {
    transform: scale(0.98);
}

.story-category-card:focus-visible {
    outline: 2px solid var(--accent-gold, #dfa135);
    outline-offset: 4px;
}

.story-card-media {
    position: absolute;
    inset: 0;
    z-index: 1;
    overflow: hidden;
}

.story-card-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    transition: transform 0.65s cubic-bezier(0.2, 0, 0, 1), filter 0.4s ease;
    filter: brightness(0.92);
}

.story-category-card:hover .story-card-img {
    transform: scale(1.08);
    filter: brightness(1.02);
}

.story-card-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        180deg, 
        rgba(2, 8, 4, 0.68) 0%, 
        rgba(2, 8, 4, 0.08) 32%, 
        rgba(2, 8, 4, 0.22) 55%, 
        rgba(2, 8, 4, 0.94) 100%
    );
    transition: background 0.4s ease;
}

.story-category-card:hover .story-card-scrim {
    background: linear-gradient(
        180deg, 
        rgba(2, 8, 4, 0.75) 0%, 
        rgba(2, 8, 4, 0.05) 30%, 
        rgba(2, 8, 4, 0.15) 50%, 
        rgba(2, 8, 4, 0.97) 100%
    );
}

.story-card-top {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
}

.story-num-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 26px;
    border-radius: 8px;
    background: rgba(3, 10, 6, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.14);
    color: #e2e8f0;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.5px;
    font-variant-numeric: tabular-nums;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
}

.story-tag-pill {
    display: inline-flex;
    align-items: center;
    padding: 5px 12px;
    border-radius: 999px;
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}

.story-tag-pill.badge-gold {
    background: rgba(223, 161, 53, 0.22);
    border: 1px solid rgba(223, 161, 53, 0.55);
    color: #f7d58b;
}

.story-tag-pill.badge-teal {
    background: rgba(45, 212, 191, 0.2);
    border: 1px solid rgba(45, 212, 191, 0.5);
    color: #5eead4;
}

.story-tag-pill.badge-cyan {
    background: rgba(56, 189, 248, 0.2);
    border: 1px solid rgba(56, 189, 248, 0.5);
    color: #7dd3fc;
}

.story-tag-pill.badge-amber {
    background: rgba(251, 191, 36, 0.22);
    border: 1px solid rgba(251, 191, 36, 0.55);
    color: #fde68a;
}

.story-tag-pill.badge-emerald {
    background: rgba(52, 211, 153, 0.22);
    border: 1px solid rgba(52, 211, 153, 0.5);
    color: #a7f3d0;
}

.story-card-bottom {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.story-card-kicker {
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 2px;
    color: #cbd5e1;
    text-transform: uppercase;
    margin-bottom: 6px;
    opacity: 0.9;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
}

.story-card-title {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: clamp(1.4rem, 1.6vw, 1.85rem);
    font-weight: 800;
    letter-spacing: 0.12em;
    color: #ffffff;
    text-transform: uppercase;
    margin: 0 0 12px 0;
    line-height: 1.1;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.8);
}

.story-card-arrow-box {
    display: flex;
    align-items: center;
    justify-content: center;
}

.story-arrow-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    transition: transform 0.3s cubic-bezier(0.2, 0, 0, 1), color 0.3s ease;
}

.story-category-card:hover .story-arrow-icon {
    transform: translateX(6px);
    color: var(--accent-gold, #dfa135);
}

.stories-mobile-hint {
    display: none;
    text-align: center;
    color: #94a3b8;
    font-size: 0.76rem;
    font-weight: 600;
    margin-top: 16px;
}

@media (max-width: 1200px) {
    .stories-cards-grid {
        gap: 14px;
    }

    .story-category-card {
        height: 480px;
        padding: 18px 16px 22px;
    }

    .story-card-title {
        font-size: 1.45rem;
    }
}

@media (max-width: 992px) {
    .stories-cards-grid {
        display: flex;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        gap: 16px;
        padding: 10px 20px 24px;
        margin: 0 -20px;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
    }

    .stories-cards-grid::-webkit-scrollbar {
        display: none;
    }

    .story-category-card {
        flex: 0 0 240px;
        height: 460px;
        scroll-snap-align: center;
        border-radius: 20px;
    }

    .stories-mobile-hint {
        display: block;
    }
}

@media (max-width: 640px) {
    .stories-showcase-section {
        padding: 80px 0 95px;
    }

    .stories-header-luxe {
        margin-bottom: 36px;
    }

    .story-category-card {
        flex: 0 0 220px;
        height: 430px;
        padding: 16px 14px 20px;
    }

    .story-card-title {
        font-size: 1.35rem;
    }
}

/* ───────────────────────────────────────────────────────────────
   2. SHOWCASE DE GRANDES SANTUARIOS (#aliados-showcase)
─────────────────────────────────────────────────────────────── */
.aliados-section.cinematic-resort-mode {
    padding: 110px 0 130px;
    background: radial-gradient(circle at 50% 0%, rgba(16, 42, 28, 0.45) 0%, rgba(4, 11, 7, 0.98) 70%, #020704 100%);
    position: relative;
    border-top: 1px solid rgba(223, 161, 53, 0.22);
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    overflow: hidden;
}

.aliados-section.cinematic-resort-mode::before {
    content: "";
    position: absolute;
    top: 5%;
    left: 50%;
    transform: translateX(-50%);
    width: 900px;
    height: 500px;
    background: radial-gradient(circle, rgba(223, 161, 53, 0.08) 0%, rgba(52, 211, 153, 0.04) 40%, transparent 70%);
    pointer-events: none;
    z-index: 0;
}

.aliados-header-luxe {
    text-align: center;
    max-width: 920px;
    margin: 0 auto 50px;
    position: relative;
    z-index: 2;
    padding: 0 20px;
}

.aliados-tagline {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 7px 18px;
    border-radius: 999px;
    background: rgba(223, 161, 53, 0.1);
    border: 1px solid rgba(223, 161, 53, 0.35);
    color: #f7d58b;
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-bottom: 18px;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
}

.aliados-tagline svg {
    color: var(--accent-gold, #dfa135);
}

.aliados-title-luxe {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: clamp(2.1rem, 3.8vw, 3.1rem);
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.03em;
    line-height: 1.15;
    margin: 0 0 16px 0;
    text-wrap: balance;
}

.aliados-subtitle-luxe {
    font-size: clamp(0.98rem, 1.4vw, 1.08rem);
    color: #cbd5e1;
    max-width: 65ch;
    margin: 0 auto;
    line-height: 1.68;
    text-wrap: pretty;
    font-weight: 400;
}

.aliados-header-trust-pills {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-top: 20px;
    flex-wrap: wrap;
    font-size: 0.78rem;
    font-weight: 600;
    color: #94a3b8;
}

.aliados-header-trust-pills span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
}

.cinematic-master-stage {
    position: relative;
    max-width: 1360px;
    margin: 0 auto;
    border-radius: 28px;
    overflow: hidden;
    background: #030805;
    border: 1px solid rgba(223, 161, 53, 0.32);
    box-shadow: 
        0 4px 12px rgba(0, 0, 0, 0.35),
        0 24px 56px rgba(0, 0, 0, 0.6),
        0 48px 96px rgba(0, 0, 0, 0.75),
        inset 0 1px 0 rgba(255, 255, 255, 0.15);
}

.cinematic-backdrop-layer {
    position: absolute;
    inset: 0;
    z-index: 1;
    overflow: hidden;
}

.stage-backdrop-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    opacity: 0;
    transform: scale(1.03);
    transition: opacity 0.7s cubic-bezier(0.2, 0, 0, 1), transform 1.2s ease;
}

.stage-backdrop-img.active {
    opacity: 1;
    transform: scale(1);
}

.stage-scrim-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        90deg, 
        rgba(2, 7, 4, 0.98) 0%, 
        rgba(2, 7, 4, 0.92) 38%, 
        rgba(2, 7, 4, 0.68) 60%, 
        rgba(2, 7, 4, 0.25) 100%
    );
    z-index: 2;
    pointer-events: none;
}

.cinematic-stage-grid {
    position: relative;
    z-index: 3;
    display: grid;
    grid-template-columns: 62% 38%;
    min-height: 580px;
}

.cinematic-showcase-content {
    padding: 52px 56px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.sanctuary-slide-pane {
    display: none;
    animation: fadeInSlide 0.45s cubic-bezier(0.2, 0, 0, 1) forwards;
}

.sanctuary-slide-pane.active {
    display: block;
}

@keyframes fadeInSlide {
    from {
        opacity: 0;
        transform: translateY(12px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.stage-top-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 12px;
}

.stage-kicker {
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 2px;
    color: var(--accent-gold, #dfa135);
    text-transform: uppercase;
}

.stage-rating-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    background: rgba(223, 161, 53, 0.12);
    border: 1px solid rgba(223, 161, 53, 0.35);
    padding: 4px 11px;
    border-radius: 999px;
    font-size: 0.78rem;
    color: #ffffff;
}

.stage-rating-pill .rating-star {
    color: var(--accent-gold, #dfa135);
    display: inline-flex;
}

.stage-rating-pill .rating-count {
    color: #94a3b8;
    font-size: 0.72rem;
}

.stage-title {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: clamp(2.3rem, 3.6vw, 3.2rem);
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.03em;
    line-height: 1.1;
    margin: 0 0 10px 0;
    text-wrap: balance;
}

.stage-location-row {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    color: #cbd5e1;
    font-size: 0.82rem;
    font-weight: 600;
    margin-bottom: 18px;
}

.stage-location-row svg {
    color: var(--accent-gold, #dfa135);
}

.stage-narrative {
    font-size: 0.96rem;
    line-height: 1.68;
    color: #e2e8f0;
    margin: 0 0 24px 0;
    max-width: 58ch;
    text-wrap: pretty;
}

.stage-pills-row {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 26px;
}

.stage-pill-item {
    display: inline-flex;
    align-items: center;
    padding: 6px 14px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #f1f5f9;
    font-size: 0.78rem;
    font-weight: 600;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
}

.stage-bottom-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding-top: 20px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    flex-wrap: wrap;
}

.stage-price-group {
    display: flex;
    flex-direction: column;
}

.stage-price-kicker {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: var(--accent-gold, #dfa135);
    margin-bottom: 2px;
}

.stage-price-digits {
    display: flex;
    align-items: baseline;
    gap: 5px;
}

.stage-price-digits .price-val {
    font-size: 1.55rem;
    font-weight: 800;
    color: #ffffff;
    font-family: var(--font-main, 'Outfit', sans-serif);
}

.stage-price-digits .price-curr {
    font-size: 0.85rem;
    font-weight: 700;
    color: #cbd5e1;
}

.stage-price-digits .price-unit {
    font-size: 0.8rem;
    color: #94a3b8;
}

.stage-price-benefit {
    font-size: 0.75rem;
    color: #34d399;
    font-weight: 600;
    margin-top: 3px;
}

.stage-cta-cluster {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
}

.btn-stage-primary {
    background: linear-gradient(135deg, var(--accent-gold, #dfa135) 0%, #ba8323 100%);
    color: #041007;
    font-weight: 700;
    font-size: 0.9rem;
    padding: 13px 24px;
    border-radius: 12px;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0 4px 18px rgba(223, 161, 53, 0.38);
    transition: transform 0.2s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.2s ease;
    white-space: nowrap;
}

.btn-stage-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(223, 161, 53, 0.52);
    filter: brightness(1.08);
}

.btn-stage-primary:active {
    transform: scale(0.97);
}

.btn-stage-whatsapp {
    background: rgba(37, 211, 102, 0.14);
    border: 1px solid rgba(37, 211, 102, 0.4);
    color: #25d366;
    font-weight: 700;
    font-size: 0.86rem;
    padding: 12px 18px;
    border-radius: 12px;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    transition: all 0.2s ease;
    white-space: nowrap;
}

.btn-stage-whatsapp:hover {
    background: rgba(37, 211, 102, 0.24);
    border-color: #25d366;
    color: #ffffff;
    transform: translateY(-2px);
}

.btn-stage-link {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: #94a3b8;
    font-size: 0.8rem;
    font-weight: 600;
    text-decoration: none;
    padding: 8px 6px;
    transition: color 0.2s ease;
}

.btn-stage-link:hover {
    color: var(--accent-gold, #dfa135);
    text-decoration: underline;
}

.stage-pagination-strip {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 18px;
    margin-top: 16px;
    border-top: 1px dashed rgba(255, 255, 255, 0.08);
}

.stage-counter-box {
    display: flex;
    align-items: baseline;
    gap: 4px;
    font-size: 0.88rem;
    font-weight: 700;
}

.counter-active {
    color: var(--accent-gold, #dfa135);
    font-size: 1.1rem;
}

.counter-slash {
    color: #475569;
}

.counter-total {
    color: #94a3b8;
}

.stage-nav-arrows {
    display: flex;
    align-items: center;
    gap: 8px;
}

.stage-arrow-btn {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: #f1f5f9;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
}

.stage-arrow-btn:hover {
    background: rgba(223, 161, 53, 0.2);
    border-color: rgba(223, 161, 53, 0.5);
    color: #ffffff;
}

.stage-arrow-btn:active {
    transform: scale(0.92);
}

.cinematic-rail {
    padding: 44px 34px;
    background: rgba(3, 10, 6, 0.75);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border-left: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.rail-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
    padding-bottom: 14px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.rail-header-title {
    font-size: 0.74rem;
    font-weight: 800;
    letter-spacing: 2px;
    color: #94a3b8;
    text-transform: uppercase;
}

.rail-header-tag {
    font-size: 0.68rem;
    font-weight: 800;
    padding: 3px 10px;
    border-radius: 999px;
    background: rgba(223, 161, 53, 0.15);
    color: var(--accent-gold, #dfa135);
    border: 1px solid rgba(223, 161, 53, 0.3);
}

.rail-cards-container {
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.rail-center-card {
    position: relative;
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 16px 20px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.035);
    border: 1px solid rgba(255, 255, 255, 0.09);
    cursor: pointer;
    transition: all 0.28s cubic-bezier(0.2, 0, 0, 1);
    overflow: hidden;
}

.rail-center-card:hover {
    background: rgba(255, 255, 255, 0.07);
    border-color: rgba(223, 161, 53, 0.35);
    transform: translateX(4px);
}

.rail-center-card.active {
    background: linear-gradient(135deg, rgba(20, 52, 34, 0.92) 0%, rgba(9, 24, 16, 0.98) 100%);
    border-color: rgba(223, 161, 53, 0.85);
    box-shadow: 
        0 8px 24px rgba(0, 0, 0, 0.4), 
        0 0 28px rgba(223, 161, 53, 0.15),
        inset 0 1px 0 rgba(255, 255, 255, 0.18);
    transform: translateX(6px);
}

.rail-active-indicator {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: var(--accent-gold, #dfa135);
    opacity: 0;
    transition: opacity 0.25s ease;
}

.rail-center-card.active .rail-active-indicator {
    opacity: 1;
}

.rail-center-media {
    position: relative;
    width: 104px;
    height: 84px;
    border-radius: 12px;
    overflow: hidden;
    flex-shrink: 0;
    border: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}

.rail-center-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
}

.rail-center-card:hover .rail-center-img {
    transform: scale(1.08);
}

.rail-center-badge {
    position: absolute;
    bottom: 4px;
    right: 4px;
    background: rgba(2, 8, 4, 0.88);
    padding: 2px 6px;
    border-radius: 6px;
    font-size: 0.68rem;
    font-weight: 800;
    color: var(--accent-gold, #dfa135);
    backdrop-filter: blur(4px);
    border: 1px solid rgba(223, 161, 53, 0.3);
}

.rail-center-body {
    display: flex;
    flex-direction: column;
    min-width: 0;
}

.rail-center-kicker {
    font-size: 0.66rem;
    font-weight: 800;
    letter-spacing: 1.2px;
    color: var(--accent-gold, #dfa135);
    margin-bottom: 2px;
    text-transform: uppercase;
}

.rail-center-name {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: 1.15rem;
    font-weight: 800;
    color: #ffffff;
    margin: 0 0 2px 0;
    line-height: 1.2;
}

.rail-center-desc {
    font-size: 0.74rem;
    color: #94a3b8;
    margin-bottom: 6px;
    line-height: 1.3;
}

.rail-center-rate {
    display: flex;
    align-items: baseline;
    gap: 4px;
}

.rail-center-rate .rate-val {
    font-size: 0.84rem;
    font-weight: 800;
    color: #34d399;
}

.rail-center-rate .rate-unit {
    font-size: 0.7rem;
    color: #94a3b8;
}

@media (max-width: 1100px) {
    .cinematic-stage-grid {
        grid-template-columns: 58% 42%;
    }

    .cinematic-showcase-content {
        padding: 42px 38px;
    }

    .cinematic-rail {
        padding: 34px 24px;
    }
}

@media (max-width: 992px) {
    .cinematic-stage-grid {
        grid-template-columns: 1fr;
    }

    .stage-scrim-overlay {
        background: linear-gradient(
            180deg, 
            rgba(2, 7, 4, 0.35) 0%, 
            rgba(2, 7, 4, 0.88) 32%, 
            rgba(2, 7, 4, 0.98) 100%
        );
    }

    .cinematic-showcase-content {
        padding: 40px 28px 24px;
        order: 1;
    }

    .cinematic-rail {
        order: 2;
        border-left: none;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        padding: 24px 20px;
    }

    .rail-cards-container {
        flex-direction: row;
        gap: 12px;
    }

    .rail-center-card {
        flex: 1;
        transform: none !important;
        padding: 14px;
    }

    .rail-center-media {
        width: 80px;
        height: 68px;
    }
}

@media (max-width: 640px) {
    .cinematic-showcase-content {
        padding: 26px 18px 20px;
    }

    .stage-title {
        font-size: 2rem;
    }

    .stage-bottom-bar {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
    }

    .stage-cta-cluster {
        width: 100%;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
    }

    .btn-stage-primary {
        grid-column: 1 / -1;
        justify-content: center;
        padding: 14px;
    }

    .btn-stage-whatsapp,
    .btn-stage-link {
        justify-content: center;
    }

    .rail-cards-container {
        flex-direction: column;
    }
}
`;

// Script interactivo para el Stage
const stageJs = `
// --- Cinematic Master Stage Controller: 2 Centros Oficiales ---
function initCinematicStage() {
    const stage = document.getElementById('sanctuaries-stage');
    if (!stage) return;

    let currentIndex = 0;
    const totalSlides = 2;

    const bgImages = [
        document.getElementById('stage-bg-0'),
        document.getElementById('stage-bg-1')
    ];

    const slidePanes = [
        document.getElementById('slide-center-0'),
        document.getElementById('slide-center-1')
    ];

    const railItems = [
        document.getElementById('rail-tab-0'),
        document.getElementById('rail-tab-1')
    ];

    const counterNum = document.getElementById('current-slide-num');

    function goToSlide(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        currentIndex = index;

        bgImages.forEach((img, i) => {
            if (img) {
                if (i === currentIndex) {
                    img.classList.add('active');
                } else {
                    img.classList.remove('active');
                }
            }
        });

        slidePanes.forEach((pane, i) => {
            if (pane) {
                if (i === currentIndex) {
                    pane.classList.add('active');
                } else {
                    pane.classList.remove('active');
                }
            }
        });

        railItems.forEach((item, i) => {
            if (item) {
                if (i === currentIndex) {
                    item.classList.add('active');
                    item.setAttribute('aria-selected', 'true');
                } else {
                    item.classList.remove('active');
                    item.setAttribute('aria-selected', 'false');
                }
            }
        });

        if (counterNum) {
            counterNum.textContent = String(currentIndex + 1).padStart(2, '0');
        }

        stage.setAttribute('data-active-index', currentIndex);
    }

    railItems.forEach((item, i) => {
        if (!item) return;
        item.addEventListener('click', () => goToSlide(i));
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                goToSlide(i);
            }
        });
    });

    const btnPrev = document.getElementById('btn-prev-sanctuary');
    const btnNext = document.getElementById('btn-next-sanctuary');

    if (btnPrev) btnPrev.addEventListener('click', () => goToSlide(currentIndex - 1));
    if (btnNext) btnNext.addEventListener('click', () => goToSlide(currentIndex + 1));
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCinematicStage);
} else {
    initCinematicStage();
}
`;

// HTML consolidado con AMBAS secciones consecutivas
const bothSectionsHtml = `${sectionStoriesHtml}\n\n${sectionSanctuariesHtml}`;

// 1. Reemplazar en index.html
let indexContent = fs.readFileSync(indexPath, 'utf8');

// Buscar desde donde empieza cualquiera de las secciones hasta </section> antes de #galeria
const replaceTargetRegex = /<!--\s*Sección[\s\S]*?id="(?:alojamientos-showcase|categorias-alojamiento|aliados-showcase)"[\s\S]*?<\/section>(?=\s*<!--\s*Sección Galería)/;

if (replaceTargetRegex.test(indexContent)) {
    indexContent = indexContent.replace(replaceTargetRegex, bothSectionsHtml.trim());
    console.log('✓ index.html: Ambas secciones integradas consecutivas antes de la galería.');
} else {
    // Si no hace match con lookahead, buscar directo por ID
    const directRegex = /<section id="(?:alojamientos-showcase|categorias-alojamiento|aliados-showcase)"[\s\S]*?<\/section>/;
    if (directRegex.test(indexContent)) {
        indexContent = indexContent.replace(directRegex, bothSectionsHtml.trim());
        console.log('✓ index.html: Reemplazado mediante selector directo.');
    } else {
        console.error('✗ No se encontró el bloque en index.html');
    }
}

// Asegurar script interactivo para el Cinematic Stage
const scriptRegex = /<script>[\s\S]*?initCinematicStage[\s\S]*?<\/script>/;
if (scriptRegex.test(indexContent)) {
    indexContent = indexContent.replace(scriptRegex, `<script>${stageJs}</script>`);
    console.log('✓ index.html: Script de Cinematic Stage actualizado.');
} else {
    indexContent = indexContent.replace('</body>', `<script>${stageJs}</script>\n</body>`);
}

// Actualizar cache buster
indexContent = indexContent.replace(/styles\.css\?v=[0-9.]+/, 'styles.css?v=9.0');
console.log('✓ index.html: Cache buster actualizado a styles.css?v=9.0');

fs.writeFileSync(indexPath, indexContent, 'utf8');

// 2. Reemplazar CSS en styles.css
let cssContent = fs.readFileSync(cssPath, 'utf8');

const cssStartMarker = '/* ───────────────────────────────────────────────────────────────\n   PORTAL DE ALOJAMIENTOS: 5 VERTICAL STORY CARDS';
const cssAltMarker = '/* ───────────────────────────────────────────────────────────────\n   SHOWCASE DE GRANDES SANTUARIOS (#aliados-showcase)';

if (cssContent.includes(cssStartMarker)) {
    const endMarkerRegex = /\/\* ───+\s+PORTAL DE ALOJAMIENTOS[\s\S]*?@media \(max-width: 640px\) \{[\s\S]*?\}\s*\}/;
    cssContent = cssContent.replace(endMarkerRegex, combinedCss.trim());
    console.log('✓ styles.css: Bloque CSS actualizado con ambos estilos.');
} else if (cssContent.includes(cssAltMarker)) {
    const endMarkerRegex = /\/\* ───+\s+SHOWCASE DE GRANDES SANTUARIOS[\s\S]*?@media \(max-width: 640px\) \{[\s\S]*?\}\s*\}/;
    cssContent = cssContent.replace(endMarkerRegex, combinedCss.trim());
    console.log('✓ styles.css: Bloque CSS de santuarios reemplazado con CSS consolidado.');
} else {
    cssContent += '\n' + combinedCss.trim();
    console.log('✓ styles.css: CSS consolidado agregado al final.');
}

fs.writeFileSync(cssPath, cssContent, 'utf8');

console.log('=== ¡Listo! AMBAS secciones coexisten perfectamente en la página. ===');
