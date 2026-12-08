const fs = require('fs');
const path = require('path');

console.log('=== Construyendo Cinematic Master Stage (Opción Arquitectónica de Ultra-Lujo) ===');

const indexPath = path.join(__dirname, '..', 'index.html');
const cssPath = path.join(__dirname, '..', 'assets', 'css', 'styles.css');

// SVGs elegantes y consistentes
const SVGS = {
  sparkle: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>`,
  shield: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  badgeRnt: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>`,
  location: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  star: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  food: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
  tree: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m17 14-5-5-5 5h10Z"/><path d="m18 9-6-6-6 6h12Z"/><path d="M12 14v8"/></svg>`,
  water: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12h20"/><path d="M2 17c3.5 0 3.5 2 7 2s3.5-2 7-2 3.5 2 7 2"/><path d="M2 7c3.5 0 3.5 2 7 2s3.5-2 7-2 3.5 2 7 2"/></svg>`,
  leaf: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  jacuzzi: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1Z"/><path d="M6 12V5a2 2 0 0 1 2-2h1"/><path d="M4 21l1-1"/><path d="M20 21l-1-1"/></svg>`,
  movie: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>`,
  dock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>`,
  pet: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a2.5 2.5 0 0 1-5 0V16"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`,
  arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  arrowLeft: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`,
  external: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  whatsapp: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.176 8.176 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24-1.45 0-2.86-.38-4.1-1.11l-.29-.17-3.05.8 1.05-2.97-.19-.3a8.18 8.18 0 0 1-1.26-4.47c0-4.54 3.7-8.24 8.24-8.24h-.01zm4.5 11.66c-.25.7-.99 1.29-1.74 1.45-.51.11-1.17.2-3.41-.73-2.86-1.19-4.7-4.1-4.84-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.36c.26-.28.58-.35.77-.35.19 0 .39 0 .56.01.18.01.42-.07.66.5.25.6.86 2.09.93 2.24.08.16.13.34.02.55-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.33.33-.14.65.19.33.85 1.4 1.82 2.26 1.25 1.11 2.3 1.46 2.63 1.62.33.16.52.14.71-.08.2-.22.84-.98 1.07-1.32.22-.34.45-.28.75-.17.3.11 1.9.9 2.23 1.06.33.16.55.25.63.39.08.13.08.77-.17 1.47z"/></svg>`
};

const cinematicHtml = `    <!-- Sección Aliados Oficiales Insignia (Cinematic Master Stage) -->
    <section id="aliados-showcase" class="aliados-section cinematic-resort-mode" aria-label="Los Grandes Santuarios y Aliados Oficiales del Lago Calima">
        <div class="container">
            <!-- Encabezado Editorial Centrado -->
            <div class="aliados-header-luxe">
                <span class="aliados-tagline">
                    ${SVGS.sparkle} HOSPITALIDAD DE CLASE MUNDIAL · CALIMA DARIÉN &amp; YOTOCO
                </span>
                <h2 class="aliados-title-luxe">Los Grandes Santuarios del Lago Calima</h2>
                <p class="aliados-subtitle-luxe">
                    Explora y reserva directamente en nuestros centros insignia oficiales. Una experiencia inmersiva con tarifa directa garantizada, sin comisiones ocultas y atención personalizada.
                </p>
                <div class="aliados-header-trust-pills">
                    <span>✦ 2 Centros Insignia Oficiales</span>
                    <span class="trust-pill-dot">·</span>
                    <span>⭐ 4.96/5 Calificación Verificada</span>
                    <span class="trust-pill-dot">·</span>
                    <span>🛡️ Tarifa Directa Garantizada</span>
                </div>
            </div>

            <!-- Cinematic Master Stage Component -->
            <div class="cinematic-master-stage" id="sanctuaries-stage" data-active-index="0">
                
                <!-- Capas de Fotografía Inmersiva (Fondos con Crossfade) -->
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

                <!-- Grilla Interactiva: Escenario a la Izquierda · Riel de Selección a la Derecha -->
                <div class="cinematic-stage-grid">
                    
                    <!-- Panel Escenario Principal (Contenido Dinámico) -->
                    <div class="cinematic-showcase-content">
                        
                        <!-- SLIDE 0: La Huerta Hotel -->
                        <div class="sanctuary-slide-pane active" id="slide-huerta" data-index="0">
                            <!-- Badges Superiores -->
                            <div class="stage-meta-badges">
                                <span class="partner-pill-badge badge-gold">
                                    ${SVGS.shield}
                                    <span>Aliado Oficial Insignia</span>
                                </span>
                                <span class="partner-pill-badge badge-nature">
                                    ${SVGS.badgeRnt}
                                    <span>RNT 192842</span>
                                </span>
                                <span class="partner-location-chip-mini">
                                    ${SVGS.location}
                                    <span>Yotoco · Reserva Forestal</span>
                                </span>
                            </div>

                            <div class="stage-rating-row">
                                <span class="stage-kicker">✦ SANTUARIO 01 · RETIRO BIOCLIMÁTICO</span>
                                <div class="stage-rating-pill">
                                    <span class="rating-star">${SVGS.star}</span>
                                    <strong class="num-tabular">4.98</strong>
                                    <span class="rating-count">(92 reseñas)</span>
                                </div>
                            </div>

                            <h3 class="stage-title">La Huerta Hotel</h3>
                            <p class="stage-narrative">
                                Pionero en turismo regenerativo en el Valle del Cauca. Una experiencia de hospitalidad consciente donde los alimentos van directamente de su huerta orgánica a tu mesa, combinada con senderismo en la Reserva Forestal de Yotoco, spa holístico climatizado y kayaks en aguas serenas.
                            </p>

                            <!-- 4 Pilares de Experiencia en Chips Flotantes -->
                            <div class="stage-amenities-row">
                                <div class="stage-amenity-chip">
                                    ${SVGS.food}
                                    <span>Cocina Farm-to-Table</span>
                                </div>
                                <div class="stage-amenity-chip">
                                    ${SVGS.tree}
                                    <span>Baños de Bosque</span>
                                </div>
                                <div class="stage-amenity-chip">
                                    ${SVGS.water}
                                    <span>Spa &amp; Piscina</span>
                                </div>
                                <div class="stage-amenity-chip">
                                    ${SVGS.leaf}
                                    <span>Kayaks &amp; Lago</span>
                                </div>
                            </div>

                            <!-- Trust Guarantee Strip -->
                            <div class="stage-trust-strip">
                                ${SVGS.check}
                                <span>Tarifa Directa Oficial · Confirmación Inmediata · Desayuno Orgánico Incluido</span>
                            </div>

                            <!-- Footer Comercial & Botones -->
                            <div class="stage-actions-footer">
                                <div class="stage-price-box">
                                    <span class="stage-price-label">Tarifa Oficial Directa</span>
                                    <div class="stage-price-amount">
                                        <span class="price-val num-tabular">Desde $320.000</span>
                                        <span class="price-curr">COP</span>
                                        <span class="price-unit">/ noche</span>
                                    </div>
                                </div>

                                <div class="stage-buttons-cluster">
                                    <a href="booking.html?product=hotel-la-huerta-suite-organica" class="btn-resort-primary" title="Reservar estadía con tarifa directa garantizada">
                                        <span>Reservar Estadía Directa</span>
                                        ${SVGS.arrowRight}
                                    </a>
                                    <a href="https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20reservar%20mi%20estad%C3%ADa%20en%20La%20Huerta%20Hotel" target="_blank" rel="noopener noreferrer" class="btn-resort-whatsapp" title="Hablar con asesor concierge por WhatsApp">
                                        ${SVGS.whatsapp}
                                        <span>Asesor</span>
                                    </a>
                                    <a href="https://lahuertahotel.com.co/" target="_blank" rel="noopener noreferrer" class="link-resort-secondary" title="Conocer sitio web del hotel">
                                        <span>Sitio Oficial</span>
                                        ${SVGS.external}
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- SLIDE 1: Mystic Paradise Glamping -->
                        <div class="sanctuary-slide-pane" id="slide-mystic" data-index="1">
                            <!-- Badges Superiores -->
                            <div class="stage-meta-badges">
                                <span class="partner-pill-badge badge-gold">
                                    ${SVGS.shield}
                                    <span>Aliado Oficial Insignia</span>
                                </span>
                                <span class="partner-pill-badge badge-nature">
                                    ${SVGS.badgeRnt}
                                    <span>RNT 160492</span>
                                </span>
                                <span class="partner-location-chip-mini">
                                    ${SVGS.location}
                                    <span>Darién · Muelle Exclusivo</span>
                                </span>
                            </div>

                            <div class="stage-rating-row">
                                <span class="stage-kicker">✦ SANTUARIO 02 · DOMOS &amp; NÁUTICA</span>
                                <div class="stage-rating-pill">
                                    <span class="rating-star">${SVGS.star}</span>
                                    <strong class="num-tabular">4.95</strong>
                                    <span class="rating-count">(84 reseñas)</span>
                                </div>
                            </div>

                            <h3 class="stage-title">Mystic Paradise Glamping</h3>
                            <p class="stage-narrative">
                                El glamping más icónico sobre las aguas del Lago Calima. Domos geodésicos flotantes equipados con jacuzzi de hidromasaje privado climatizado, malla catamarán suspendida sobre el lago, veladas con cine picnic al aire libre y muelle propio para deportes náuticos de alta gama.
                            </p>

                            <!-- 4 Pilares de Experiencia en Chips Flotantes -->
                            <div class="stage-amenities-row">
                                <div class="stage-amenity-chip">
                                    ${SVGS.jacuzzi}
                                    <span>Jacuzzi Privado Climatizado</span>
                                </div>
                                <div class="stage-amenity-chip">
                                    ${SVGS.movie}
                                    <span>Cine Bajo Estrellas</span>
                                </div>
                                <div class="stage-amenity-chip">
                                    ${SVGS.dock}
                                    <span>Muelle &amp; Jetski</span>
                                </div>
                                <div class="stage-amenity-chip">
                                    ${SVGS.pet}
                                    <span>Pet Friendly VIP</span>
                                </div>
                            </div>

                            <!-- Trust Guarantee Strip -->
                            <div class="stage-trust-strip">
                                ${SVGS.check}
                                <span>Tarifa Directa Oficial · Desayuno Campestre &amp; Cóctel de Bienvenida</span>
                            </div>

                            <!-- Footer Comercial & Botones -->
                            <div class="stage-actions-footer">
                                <div class="stage-price-box">
                                    <span class="stage-price-label">Tarifa Oficial Directa</span>
                                    <div class="stage-price-amount">
                                        <span class="price-val num-tabular">Desde $380.000</span>
                                        <span class="price-curr">COP</span>
                                        <span class="price-unit">/ pareja</span>
                                    </div>
                                </div>

                                <div class="stage-buttons-cluster">
                                    <a href="booking.html?product=glamping-mystic-paradise-vip" class="btn-resort-primary" title="Reservar domo geodésico con tarifa directa garantizada">
                                        <span>Reservar Domo Directo</span>
                                        ${SVGS.arrowRight}
                                    </a>
                                    <a href="https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20reservar%20mi%20domo%20en%20Mystic%20Paradise%20Glamping" target="_blank" rel="noopener noreferrer" class="btn-resort-whatsapp" title="Hablar con asesor concierge por WhatsApp">
                                        ${SVGS.whatsapp}
                                        <span>Asesor</span>
                                    </a>
                                    <a href="https://www.mysticparadiseglamping.com/" target="_blank" rel="noopener noreferrer" class="link-resort-secondary" title="Conocer sitio web oficial de Mystic Paradise">
                                        <span>Sitio Oficial</span>
                                        ${SVGS.external}
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- Barra de Controles y Contador Inferior -->
                        <div class="stage-nav-controls">
                            <div class="stage-counter-display">
                                <span id="current-slide-num" class="active-num num-tabular">01</span>
                                <span class="counter-divider">/</span>
                                <span class="total-num num-tabular">02</span>
                            </div>
                            <div class="stage-arrow-btns">
                                <button type="button" class="stage-arrow-btn" id="btn-prev-sanctuary" aria-label="Santuario anterior">
                                    ${SVGS.arrowLeft}
                                </button>
                                <button type="button" class="stage-arrow-btn" id="btn-next-sanctuary" aria-label="Siguiente santuario">
                                    ${SVGS.arrowRight}
                                </button>
                            </div>
                        </div>

                    </div>


                    <!-- RIEL LATERAL INTERACTIVO (Right Vertical Rail) -->
                    <aside class="cinematic-rail" aria-label="Lista de Santuarios Oficiales">
                        <div class="rail-header">
                            <span class="rail-header-title">SELECCIÓN DE SANTUARIOS</span>
                            <span class="rail-header-badge">2 OFICIALES</span>
                        </div>

                        <div class="rail-items-stack" role="tablist">
                            
                            <!-- Rail Item 01: La Huerta Hotel -->
                            <div class="rail-card-item active" 
                                 id="rail-tab-0" 
                                 role="tab" 
                                 tabindex="0" 
                                 aria-selected="true" 
                                 data-target-index="0">
                                <div class="rail-thumb-wrapper">
                                    <img src="assets/partners/la-huerta/la-huerta-hero.jpg" 
                                         alt="La Huerta Hotel" 
                                         class="rail-thumb-img" 
                                         loading="lazy">
                                    <div class="rail-thumb-badge">★ 4.98</div>
                                </div>
                                <div class="rail-card-info">
                                    <span class="rail-item-kicker">SANTUARIO 01 · RETIRO</span>
                                    <h4 class="rail-item-title">La Huerta Hotel</h4>
                                    <span class="rail-item-meta">Yotoco · Bosque &amp; Spa</span>
                                    <div class="rail-item-price">Desde $320.000 COP</div>
                                </div>
                                <div class="rail-active-glow"></div>
                            </div>

                            <!-- Rail Item 02: Mystic Paradise -->
                            <div class="rail-card-item" 
                                 id="rail-tab-1" 
                                 role="tab" 
                                 tabindex="0" 
                                 aria-selected="false" 
                                 data-target-index="1">
                                <div class="rail-thumb-wrapper">
                                    <img src="assets/partners/mystic-paradise/mystic-hero.jpg" 
                                         alt="Mystic Paradise Glamping" 
                                         class="rail-thumb-img" 
                                         loading="lazy">
                                    <div class="rail-thumb-badge">★ 4.95</div>
                                </div>
                                <div class="rail-card-info">
                                    <span class="rail-item-kicker">SANTUARIO 02 · NÁUTICA</span>
                                    <h4 class="rail-item-title">Mystic Paradise</h4>
                                    <span class="rail-item-meta">Darién · Domos Flotantes</span>
                                    <div class="rail-item-price">Desde $380.000 COP</div>
                                </div>
                                <div class="rail-active-glow"></div>
                            </div>

                        </div>
                    </aside>

                </div>
            </div>

        </div>
    </section>`;

// CSS Maestro para el Cinematic Master Stage
const cinematicCss = `/* ───────────────────────────────────────────────────────────────
   SHOWCASE DE GRANDES SANTUARIOS (#aliados-showcase)
   Opción Arquitectónica: Cinematic Master Stage con Riel Interactivo
   Skills: ui-ux-pro-max · better-colors · better-typography · better-ui · CRO
─────────────────────────────────────────────────────────────── */
.aliados-section.cinematic-resort-mode {
    padding: 100px 0 120px;
    background: radial-gradient(circle at 50% 0%, rgba(16, 42, 28, 0.45) 0%, rgba(4, 11, 7, 0.98) 70%, #020704 100%);
    position: relative;
    border-top: 1px solid rgba(223, 161, 53, 0.22);
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    overflow: hidden;
}

/* Resplandor ambiental de fondo */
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

/* Encabezado Editorial Centrado y Pulido */
.aliados-header-luxe {
    text-align: center;
    max-width: 920px;
    margin: 0 auto 52px;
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
   CINEMATIC MASTER STAGE CONTAINER (better-ui)
─────────────────────────────────────────────────────────────── */
.cinematic-master-stage {
    position: relative;
    max-width: 1360px;
    margin: 0 auto;
    border-radius: 28px;
    overflow: hidden;
    background: #040c07;
    border: 1px solid rgba(223, 161, 53, 0.32);
    box-shadow: 
        0 4px 10px rgba(0, 0, 0, 0.3),
        0 20px 48px rgba(0, 0, 0, 0.55),
        0 48px 96px rgba(0, 0, 0, 0.7),
        inset 0 1px 0 rgba(255, 255, 255, 0.14);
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
    transform: scale(1.02);
    transition: opacity 0.65s cubic-bezier(0.2, 0, 0, 1), transform 1.2s ease;
    filter: brightness(0.92);
}

.stage-backdrop-img.active {
    opacity: 1;
    transform: scale(1);
}

/* Gradiente direccional de contraste cinematográfico (better-colors) */
.stage-scrim-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        90deg, 
        rgba(3, 9, 6, 0.97) 0%, 
        rgba(3, 9, 6, 0.90) 36%, 
        rgba(3, 9, 6, 0.65) 62%, 
        rgba(3, 9, 6, 0.28) 100%
    );
    z-index: 2;
    pointer-events: none;
}

/* Grilla del Stage: Contenido a la Izquierda · Riel a la Derecha */
.cinematic-stage-grid {
    position: relative;
    z-index: 3;
    display: grid;
    grid-template-columns: 63% 37%;
    min-height: 560px;
}

/* Panel Escenario Principal */
.cinematic-showcase-content {
    padding: 50px 54px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

/* Slides de Contenido */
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

/* Fila de Badges y Metadatos */
.stage-meta-badges {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 14px;
}

.partner-pill-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: 999px;
    font-size: 0.73rem;
    font-weight: 700;
    letter-spacing: 0.3px;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
}

.partner-pill-badge.badge-gold {
    background: rgba(18, 38, 25, 0.9);
    border: 1px solid rgba(223, 161, 53, 0.65);
    color: #f7d58b;
}

.partner-pill-badge.badge-nature {
    background: rgba(10, 24, 16, 0.9);
    border: 1px solid rgba(52, 211, 153, 0.45);
    color: #a7f3d0;
}

.partner-location-chip-mini {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 6px 12px;
    border-radius: 999px;
    background: rgba(4, 13, 8, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: #e2e8f0;
    font-size: 0.73rem;
    font-weight: 600;
}

.partner-location-chip-mini svg {
    color: var(--accent-gold, #dfa135);
}

/* Fila de Rating y Kicker */
.stage-rating-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 10px;
    flex-wrap: wrap;
}

.stage-kicker {
    font-size: 0.76rem;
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
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 0.78rem;
    color: #ffffff;
}

.rating-star {
    color: var(--accent-gold, #dfa135);
    display: inline-flex;
}

.num-tabular {
    font-variant-numeric: tabular-nums;
    font-feature-settings: "tnum";
}

.rating-count {
    color: #94a3b8;
    font-size: 0.72rem;
    font-weight: 500;
}

/* Titular del Escenario (better-typography) */
.stage-title {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: clamp(2.1rem, 3.4vw, 2.85rem);
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.028em;
    line-height: 1.14;
    margin: 0 0 14px 0;
    text-wrap: balance;
}

.stage-narrative {
    font-size: 0.95rem;
    line-height: 1.65;
    color: #e2e8f0; /* Warm ivory/slate, sin fatiga verde */
    margin: 0 0 20px 0;
    max-width: 58ch;
    text-wrap: pretty;
}

/* Chips de Amenidades Flotantes */
.stage-amenities-row {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 18px;
}

.stage-amenity-chip {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 13px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #f1f5f9;
    font-size: 0.78rem;
    font-weight: 600;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: all 0.2s ease;
}

.stage-amenity-chip svg {
    color: var(--accent-gold, #dfa135);
    flex-shrink: 0;
}

.stage-amenity-chip:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(223, 161, 53, 0.4);
}

/* Trust Strip (CRO) */
.stage-trust-strip {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    color: #a7f3d0;
    font-size: 0.76rem;
    font-weight: 600;
    margin-bottom: 22px;
    padding: 7px 14px;
    border-radius: 8px;
    background: rgba(16, 185, 129, 0.08);
    border: 1px solid rgba(16, 185, 129, 0.22);
    width: fit-content;
}

.stage-trust-strip svg {
    color: #34d399;
}

/* Footer Comercial y Botones */
.stage-actions-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding-top: 18px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    flex-wrap: wrap;
}

.stage-price-box {
    display: flex;
    flex-direction: column;
}

.stage-price-label {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: var(--accent-gold, #dfa135);
    margin-bottom: 2px;
}

.stage-price-amount {
    display: flex;
    align-items: baseline;
    gap: 4px;
}

.price-val {
    font-size: 1.45rem;
    font-weight: 800;
    color: #ffffff;
    font-family: var(--font-main, 'Outfit', sans-serif);
}

.price-curr {
    font-size: 0.85rem;
    font-weight: 700;
    color: #cbd5e1;
}

.price-unit {
    font-size: 0.78rem;
    color: #94a3b8;
}

/* Botones con jerarquía CRO estricta */
.stage-buttons-cluster {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
}

.btn-resort-primary {
    background: linear-gradient(135deg, var(--accent-gold, #dfa135) 0%, #b88122 100%);
    color: #051208;
    font-weight: 700;
    font-size: 0.88rem;
    padding: 13px 22px;
    border-radius: 12px;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0 4px 18px rgba(223, 161, 53, 0.38);
    transition: transform 0.2s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.2s ease, filter 0.2s ease;
    white-space: nowrap;
}

.btn-resort-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(223, 161, 53, 0.52);
    filter: brightness(1.08);
}

.btn-resort-primary:active {
    transform: scale(0.97);
}

.btn-resort-whatsapp {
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

.btn-resort-whatsapp:hover {
    background: rgba(37, 211, 102, 0.24);
    border-color: #25d366;
    color: #ffffff;
    transform: translateY(-2px);
}

.btn-resort-whatsapp:active {
    transform: scale(0.97);
}

.link-resort-secondary {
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

.link-resort-secondary:hover {
    color: var(--accent-gold, #dfa135);
    text-decoration: underline;
}

/* Barra de Controles y Contador Inferior */
.stage-nav-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 18px;
    margin-top: 14px;
    border-top: 1px dashed rgba(255, 255, 255, 0.08);
}

.stage-counter-display {
    display: flex;
    align-items: baseline;
    gap: 4px;
    font-size: 0.88rem;
    font-weight: 700;
    letter-spacing: 1px;
}

.stage-counter-display .active-num {
    color: var(--accent-gold, #dfa135);
    font-size: 1.05rem;
}

.stage-counter-display .counter-divider {
    color: #475569;
}

.stage-counter-display .total-num {
    color: #94a3b8;
}

.stage-arrow-btns {
    display: flex;
    align-items: center;
    gap: 8px;
}

.stage-arrow-btn {
    width: 36px;
    height: 36px;
    border-radius: 9px;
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
   RIEL LATERAL DERECHO (better-ui Glassmorphism & Active Rail)
─────────────────────────────────────────────────────────────── */
.cinematic-rail {
    padding: 34px 28px;
    background: rgba(4, 12, 8, 0.72);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-left: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.rail-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.rail-header-title {
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 1.8px;
    color: #94a3b8;
    text-transform: uppercase;
}

.rail-header-badge {
    font-size: 0.68rem;
    font-weight: 800;
    padding: 3px 8px;
    border-radius: 999px;
    background: rgba(223, 161, 53, 0.15);
    color: var(--accent-gold, #dfa135);
    border: 1px solid rgba(223, 161, 53, 0.3);
}

.rail-items-stack {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

/* Tarjeta individual del Riel (better-ui) */
.rail-card-item {
    position: relative;
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 14px 16px;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    cursor: pointer;
    transition: all 0.25s cubic-bezier(0.2, 0, 0, 1);
    overflow: hidden;
}

.rail-card-item:hover {
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(223, 161, 53, 0.3);
    transform: translateX(4px);
}

.rail-card-item.active {
    background: linear-gradient(135deg, rgba(20, 48, 32, 0.9) 0%, rgba(10, 26, 17, 0.95) 100%);
    border-color: rgba(223, 161, 53, 0.75);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15);
    transform: translateX(6px);
}

/* Indicador de pestaña activa */
.rail-active-glow {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: var(--accent-gold, #dfa135);
    opacity: 0;
    transition: opacity 0.25s ease;
}

.rail-card-item.active .rail-active-glow {
    opacity: 1;
}

/* Miniatura del Riel */
.rail-thumb-wrapper {
    position: relative;
    width: 84px;
    height: 72px;
    border-radius: 10px;
    overflow: hidden;
    flex-shrink: 0;
    border: 1px solid rgba(255, 255, 255, 0.12);
}

.rail-thumb-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
}

.rail-card-item:hover .rail-thumb-img {
    transform: scale(1.08);
}

.rail-thumb-badge {
    position: absolute;
    bottom: 4px;
    right: 4px;
    background: rgba(4, 11, 7, 0.85);
    padding: 2px 6px;
    border-radius: 5px;
    font-size: 0.65rem;
    font-weight: 700;
    color: var(--accent-gold, #dfa135);
    backdrop-filter: blur(4px);
}

/* Información del Riel */
.rail-card-info {
    display: flex;
    flex-direction: column;
    min-width: 0;
}

.rail-item-kicker {
    font-size: 0.65rem;
    font-weight: 800;
    letter-spacing: 1px;
    color: var(--accent-gold, #dfa135);
    margin-bottom: 2px;
    text-transform: uppercase;
}

.rail-item-title {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: 1.05rem;
    font-weight: 800;
    color: #ffffff;
    margin: 0 0 2px 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.rail-item-meta {
    font-size: 0.72rem;
    color: #94a3b8;
    margin-bottom: 4px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.rail-item-price {
    font-size: 0.78rem;
    font-weight: 700;
    color: #34d399;
}

/* ───────────────────────────────────────────────────────────────
   RESPONSIVIDAD IMPECABLE (Mobile First Ergonomics)
─────────────────────────────────────────────────────────────── */
@media (max-width: 1100px) {
    .cinematic-stage-grid {
        grid-template-columns: 58% 42%;
    }

    .cinematic-showcase-content {
        padding: 40px 36px;
    }
}

@media (max-width: 992px) {
    .cinematic-stage-grid {
        grid-template-columns: 1fr;
    }

    .stage-scrim-overlay {
        background: linear-gradient(
            180deg, 
            rgba(3, 9, 6, 0.3) 0%, 
            rgba(3, 9, 6, 0.88) 35%, 
            rgba(3, 9, 6, 0.98) 100%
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

    .rail-items-stack {
        flex-direction: row;
        gap: 12px;
    }

    .rail-card-item {
        flex: 1;
        transform: none !important;
    }
}

@media (max-width: 640px) {
    .cinematic-showcase-content {
        padding: 28px 18px 20px;
    }

    .stage-title {
        font-size: 1.85rem;
    }

    .stage-actions-footer {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
    }

    .stage-buttons-cluster {
        width: 100%;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
    }

    .btn-resort-primary {
        grid-column: 1 / -1;
        justify-content: center;
        padding: 14px;
    }

    .btn-resort-whatsapp,
    .link-resort-secondary {
        justify-content: center;
    }

    .rail-items-stack {
        flex-direction: column;
    }

    .rail-card-item {
        padding: 12px;
    }

    .rail-thumb-wrapper {
        width: 68px;
        height: 60px;
    }
}
`;

// Script interactivo para el Cinematic Stage
const cinematicJs = `
// --- Cinematic Master Stage Interactive Controller (ui-ux-pro-max + landing-page-converter) ---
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
        document.getElementById('slide-huerta'),
        document.getElementById('slide-mystic')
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

        // Actualizar Fondos
        bgImages.forEach((img, i) => {
            if (img) {
                if (i === currentIndex) {
                    img.classList.add('active');
                } else {
                    img.classList.remove('active');
                }
            }
        });

        // Actualizar Contenido
        slidePanes.forEach((pane, i) => {
            if (pane) {
                if (i === currentIndex) {
                    pane.classList.add('active');
                } else {
                    pane.classList.remove('active');
                }
            }
        });

        // Actualizar Riel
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

        // Actualizar Contador
        if (counterNum) {
            counterNum.textContent = String(currentIndex + 1).padStart(2, '0');
        }

        stage.setAttribute('data-active-index', currentIndex);
    }

    // Eventos en tarjetas del riel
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

    // Botones flecha anterior / siguiente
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

// 1. Reemplazar en index.html la sección anterior
let indexContent = fs.readFileSync(indexPath, 'utf8');
const sectionRegex = /<!-- Sección Aliados Oficiales Insignia[\s\S]*?<\/section>/;

if (sectionRegex.test(indexContent)) {
    indexContent = indexContent.replace(sectionRegex, cinematicHtml);
    console.log('✓ index.html: Sección #aliados-showcase reemplazada con Cinematic Master Stage.');
} else {
    console.error('✗ No se encontró la sección en index.html');
}

// Inyectar el script de Cinematic Stage
const oldScriptRegex = /<script>[\s\S]*?initSanctuaryGalleries[\s\S]*?<\/script>/;
if (oldScriptRegex.test(indexContent)) {
    indexContent = indexContent.replace(oldScriptRegex, `<script>${cinematicJs}</script>`);
    console.log('✓ index.html: Script de micro-galería reemplazado por Cinematic Stage controller.');
} else if (indexContent.includes('initCinematicStage')) {
    const existingScriptRegex = /<script>[\s\S]*?initCinematicStage[\s\S]*?<\/script>/;
    indexContent = indexContent.replace(existingScriptRegex, `<script>${cinematicJs}</script>`);
    console.log('✓ index.html: Script de Cinematic Stage actualizado.');
} else {
    indexContent = indexContent.replace('</body>', `<script>${cinematicJs}</script>\n</body>`);
    console.log('✓ index.html: Script de Cinematic Stage inyectado antes de </body>.');
}

// Bump cache buster en index.html
indexContent = indexContent.replace(/styles\.css\?v=[0-9.]+/, 'styles.css?v=5.0');
console.log('✓ index.html: Cache buster actualizado a styles.css?v=5.0');

fs.writeFileSync(indexPath, indexContent, 'utf8');

// 2. Reemplazar en styles.css el bloque de la sección
let cssContent = fs.readFileSync(cssPath, 'utf8');
const oldCssBlockRegex = /\/\* ───+\s+SHOWCASE DE GRANDES SANTUARIOS \(#aliados-showcase\)[\s\S]*?@media \(max-width: 640px\) \{[\s\S]*?\}\s*\}/;

if (oldCssBlockRegex.test(cssContent)) {
    cssContent = cssContent.replace(oldCssBlockRegex, cinematicCss.trim());
    console.log('✓ styles.css: Bloque CSS reemplazado por Cinematic Master Stage CSS.');
} else {
    const fallbackRegex = /\.aliados-section\.editorial-resort-mode[\s\S]*?@media \(max-width: 640px\) \{[\s\S]*?\}\s*\}/;
    if (fallbackRegex.test(cssContent)) {
        cssContent = cssContent.replace(fallbackRegex, cinematicCss.trim());
        console.log('✓ styles.css: Bloque CSS reemplazado por selector alternativo.');
    } else {
        console.warn('! Bloque no encontrado, agregando al final de styles.css');
        cssContent += '\n' + cinematicCss;
    }
}

fs.writeFileSync(cssPath, cssContent, 'utf8');

console.log('=== ¡Listo! Cinematic Master Stage completado con éxito. ===');
