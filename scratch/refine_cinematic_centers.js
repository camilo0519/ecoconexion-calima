const fs = require('fs');
const path = require('path');

console.log('=== Pulido Ultra-Luxe: 1 Santuario por cada Centro Oficial ===');

const indexPath = path.join(__dirname, '..', 'index.html');
const cssPath = path.join(__dirname, '..', 'assets', 'css', 'styles.css');

const SVGS = {
  sparkle: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>`,
  shield: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  star: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  location: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  arrowLeft: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`,
  external: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  whatsapp: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.176 8.176 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24-1.45 0-2.86-.38-4.1-1.11l-.29-.17-3.05.8 1.05-2.97-.19-.3a8.18 8.18 0 0 1-1.26-4.47c0-4.54 3.7-8.24 8.24-8.24h-.01zm4.5 11.66c-.25.7-.99 1.29-1.74 1.45-.51.11-1.17.2-3.41-.73-2.86-1.19-4.7-4.1-4.84-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.36c.26-.28.58-.35.77-.35.19 0 .39 0 .56.01.18.01.42-.07.66.5.25.6.86 2.09.93 2.24.08.16.13.34.02.55-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.33.33-.14.65.19.33.85 1.4 1.82 2.26 1.25 1.11 2.3 1.46 2.63 1.62.33.16.52.14.71-.08.2-.22.84-.98 1.07-1.32.22-.34.45-.28.75-.17.3.11 1.9.9 2.23 1.06.33.16.55.25.63.39.08.13.08.77-.17 1.47z"/></svg>`,
  check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`
};

const CENTERS = [
  {
    id: 'center-huerta',
    indexStr: '01',
    kicker: 'SANTUARIO 01 · YOTOCO',
    name: 'La Huerta Hotel',
    badge: 'Retiro Bioclimático & Turismo Regenerativo',
    rnt: 'RNT 192842',
    location: 'Yotoco · Reserva Forestal Lago Calima',
    rating: '4.98',
    reviews: '92 reseñas',
    narrative: 'Pionero en hospitalidad consciente en el Valle del Cauca. Una experiencia donde los alimentos van directamente de su huerta orgánica a tu mesa, combinada con senderismo en la Reserva de Yotoco, spa holístico climatizado y navegación en kayaks.',
    heroImg: 'assets/partners/la-huerta/la-huerta-hero.jpg',
    thumbImg: 'assets/partners/la-huerta/la-huerta-hero.jpg',
    price: '$320.000',
    unit: '/ noche',
    extra: 'Desayuno orgánico artesanal & spa incluido',
    bookingUrl: 'booking.html?product=hotel-la-huerta-suite-organica',
    whatsappUrl: 'https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20reservar%20mi%20estad%C3%ADa%20en%20La%20Huerta%20Hotel',
    officialUrl: 'https://lahuertahotel.com.co/',
    pills: ['Cocina Farm-to-Table', 'Baños de Bosque', 'Spa & Piscina', 'Kayaks en el Lago']
  },
  {
    id: 'center-mystic',
    indexStr: '02',
    kicker: 'SANTUARIO 02 · CALIMA DARIÉN',
    name: 'Mystic Paradise Glamping',
    badge: 'Domos Flotantes & Deportes Náuticos',
    rnt: 'RNT 160492',
    location: 'Darién · Muelle Exclusivo Lago Calima',
    rating: '4.95',
    reviews: '84 reseñas',
    narrative: 'El glamping más icónico sobre las aguas del Lago Calima. Domos geodésicos flotantes equipados con jacuzzi de hidromasaje privado climatizado, malla catamarán suspendida sobre el lago, veladas con cine picnic al aire libre y muelle propio para deportes náuticos.',
    heroImg: 'assets/partners/mystic-paradise/mystic-hero.jpg',
    thumbImg: 'assets/partners/mystic-paradise/mystic-hero.jpg',
    price: '$380.000',
    unit: '/ pareja',
    extra: 'Desayuno campestre & cóctel de bienvenida',
    bookingUrl: 'booking.html?product=glamping-mystic-paradise-vip',
    whatsappUrl: 'https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20reservar%20mi%20domo%20en%20Mystic%20Paradise%20Glamping',
    officialUrl: 'https://www.mysticparadiseglamping.com/',
    pills: ['Jacuzzi Hidromasaje Privado', 'Cine Picnic Bajo Estrellas', 'Muelle & Jetski', 'Pet Friendly VIP']
  }
];

const refinedHtml = `    <!-- Sección Alojamientos Insignia Oficiales (Cinematic Master Stage Luxe) -->
    <section id="aliados-showcase" class="aliados-section cinematic-resort-mode" aria-label="Santuarios y Alojamientos Insignia del Lago Calima">
        <div class="container">
            <!-- Encabezado Editorial Centrado -->
            <div class="aliados-header-luxe">
                <span class="aliados-tagline">
                    ${SVGS.sparkle} HOSPITALIDAD DE CLASE MUNDIAL · LAGO CALIMA
                </span>
                <h2 class="aliados-title-luxe">Los Grandes Santuarios del Lago Calima</h2>
                <p class="aliados-subtitle-luxe">
                    Descubre y reserva directamente en nuestros dos centros insignia oficiales. Una selección curada de hospitalidad regenerativa, domos flotantes sobre el agua y confort de resort de clase mundial con tarifa directa garantizada.
                </p>
                <div class="aliados-header-trust-pills">
                    <span>✦ 2 Centros Insignia Oficiales</span>
                    <span class="trust-pill-dot">·</span>
                    <span>⭐ 4.96/5 Calificación Verificada</span>
                    <span class="trust-pill-dot">·</span>
                    <span>🛡️ Tarifa Directa Garantizada</span>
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
                                        ${SVGS.arrowRight}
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
                                        ${SVGS.arrowRight}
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
                                    ${SVGS.arrowRight}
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

// CSS Ultra-Pulido, Editorial y Concéntrico
const refinedCss = `/* ───────────────────────────────────────────────────────────────
   SHOWCASE DE GRANDES SANTUARIOS (#aliados-showcase)
   Arquitectura: 1 Santuario por cada Centro Oficial (La Huerta / Mystic)
   Estilo: High-End Architecture Magazine (Cinematic Split Showcase)
─────────────────────────────────────────────────────────────── */
.aliados-section.cinematic-resort-mode {
    padding: 100px 0 120px;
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

/* Encabezado Editorial Centrado */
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

.trust-pill-dot {
    color: rgba(223, 161, 53, 0.5);
    font-weight: 800;
}

/* ───────────────────────────────────────────────────────────────
   CINEMATIC MASTER STAGE CONTAINER
─────────────────────────────────────────────────────────────── */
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

/* Capas de Fotografía Inmersiva (Backdrop) */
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

/* Gradiente direccional cinematográfico: Máxima legibilidad a la izquierda, transparencia viva a la derecha */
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

/* Grilla del Stage: 62% Contenido Editorial · 38% Riel Lateral */
.cinematic-stage-grid {
    position: relative;
    z-index: 3;
    display: grid;
    grid-template-columns: 62% 38%;
    min-height: 580px;
}

/* Panel Editorial Izquierdo */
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

/* Metadatos superiores */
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

.num-tabular {
    font-variant-numeric: tabular-nums;
    font-feature-settings: "tnum";
}

.stage-rating-pill .rating-count {
    color: #94a3b8;
    font-size: 0.72rem;
}

/* Titular del Santuario */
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

/* Fila de Pilares Compacta */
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

/* Barra Comercial Inferior */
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

/* Botones de Acción (CRO) */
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

.btn-stage-whatsapp:active {
    transform: scale(0.97);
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

/* Paginación Inferior */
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

/* ───────────────────────────────────────────────────────────────
   RIEL DERECHO: EXACTAMENTE 2 SANTUARIOS OFICIALES
─────────────────────────────────────────────────────────────── */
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

/* Tarjeta de Santuario en el Riel */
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

/* Foto generosa del Santuario en el Riel */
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

/* Textos de la Tarjeta */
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

/* ───────────────────────────────────────────────────────────────
   RESPONSIVIDAD MÓVIL
─────────────────────────────────────────────────────────────── */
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

// Script interactivo para 2 centros
const refinedJs = `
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

        // Fondos con crossfade
        bgImages.forEach((img, i) => {
            if (img) {
                if (i === currentIndex) {
                    img.classList.add('active');
                } else {
                    img.classList.remove('active');
                }
            }
        });

        // Contenido
        slidePanes.forEach((pane, i) => {
            if (pane) {
                if (i === currentIndex) {
                    pane.classList.add('active');
                } else {
                    pane.classList.remove('active');
                }
            }
        });

        // Riel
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

        // Contador
        if (counterNum) {
            counterNum.textContent = String(currentIndex + 1).padStart(2, '0');
        }

        stage.setAttribute('data-active-index', currentIndex);
    }

    // Clics y teclado en el riel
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

    // Flechas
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

// 1. Reemplazar HTML en index.html
let indexContent = fs.readFileSync(indexPath, 'utf8');
const sectionRegex = /<!--\s*Sección[\s\S]*?id="aliados-showcase"[\s\S]*?<\/section>/;

if (sectionRegex.test(indexContent)) {
    indexContent = indexContent.replace(sectionRegex, refinedHtml.trim());
    console.log('✓ index.html: Sección #aliados-showcase reemplazada con diseño ultra-pulido (1 por centro).');
} else {
    // Fallback: match by section tag directly
    const sectionDirect = /<section id="aliados-showcase"[\s\S]*?<\/section>/;
    if (sectionDirect.test(indexContent)) {
        indexContent = indexContent.replace(sectionDirect, refinedHtml.trim());
        console.log('✓ index.html: Sección reemplazada mediante ID #aliados-showcase.');
    } else {
        console.error('✗ No se encontró la sección en index.html');
    }
}

// Actualizar script interactivo
const existingScriptRegex = /<script>[\s\S]*?initCinematicStage[\s\S]*?<\/script>/;
if (existingScriptRegex.test(indexContent)) {
    indexContent = indexContent.replace(existingScriptRegex, `<script>${refinedJs}</script>`);
    console.log('✓ index.html: Script interactivo de 2 centros actualizado.');
} else {
    indexContent = indexContent.replace('</body>', `<script>${refinedJs}</script>\n</body>`);
}

// Bump cache buster
indexContent = indexContent.replace(/styles\.css\?v=[0-9.]+/, 'styles.css?v=7.0');
console.log('✓ index.html: Cache buster actualizado a styles.css?v=7.0');

fs.writeFileSync(indexPath, indexContent, 'utf8');

// 2. Reemplazar bloque CSS en styles.css
let cssContent = fs.readFileSync(cssPath, 'utf8');
const oldCssBlockRegex = /\/\* ───+\s+SHOWCASE DE GRANDES SANTUARIOS \(#aliados-showcase\)[\s\S]*?@media \(max-width: 640px\) \{[\s\S]*?\}\s*\}/;

if (oldCssBlockRegex.test(cssContent)) {
    cssContent = cssContent.replace(oldCssBlockRegex, refinedCss.trim());
    console.log('✓ styles.css: Bloque CSS reemplazado con diseño ultra-pulido.');
} else {
    const fallbackRegex = /\.aliados-section\.cinematic-resort-mode[\s\S]*?@media \(max-width: 640px\) \{[\s\S]*?\}\s*\}/;
    if (fallbackRegex.test(cssContent)) {
        cssContent = cssContent.replace(fallbackRegex, refinedCss.trim());
        console.log('✓ styles.css: Bloque CSS reemplazado por selector alternativo.');
    } else {
        cssContent += '\n' + refinedCss;
    }
}

fs.writeFileSync(cssPath, cssContent, 'utf8');

console.log('=== ¡Listo! Diseño limpio, ultra-elegante y exactamente 1 tarjeta por centro. ===');
