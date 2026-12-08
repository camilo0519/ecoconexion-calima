const fs = require('fs');
const path = require('path');

console.log('=== Aplicando Todas las Skills al Showcase de Santuarios del Lago Calima ===');

const indexPath = path.join(__dirname, '..', 'index.html');
const cssPath = path.join(__dirname, '..', 'assets', 'css', 'styles.css');

// SVGs elegantes
const SVGS = {
  shield: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  badgeRnt: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>`,
  camera: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
  location: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  star: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  food: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
  tree: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m17 14-5-5-5 5h10Z"/><path d="m18 9-6-6-6 6h12Z"/><path d="M12 14v8"/></svg>`,
  water: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12h20"/><path d="M2 17c3.5 0 3.5 2 7 2s3.5-2 7-2 3.5 2 7 2"/><path d="M2 7c3.5 0 3.5 2 7 2s3.5-2 7-2 3.5 2 7 2"/></svg>`,
  leaf: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  jacuzzi: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1Z"/><path d="M6 12V5a2 2 0 0 1 2-2h1"/><path d="M4 21l1-1"/><path d="M20 21l-1-1"/></svg>`,
  movie: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>`,
  dock: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>`,
  pet: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a2.5 2.5 0 0 1-5 0V16"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`,
  arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  external: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  whatsapp: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.176 8.176 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24-1.45 0-2.86-.38-4.1-1.11l-.29-.17-3.05.8 1.05-2.97-.19-.3a8.18 8.18 0 0 1-1.26-4.47c0-4.54 3.7-8.24 8.24-8.24h-.01zm4.5 11.66c-.25.7-.99 1.29-1.74 1.45-.51.11-1.17.2-3.41-.73-2.86-1.19-4.7-4.1-4.84-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.36c.26-.28.58-.35.77-.35.19 0 .39 0 .56.01.18.01.42-.07.66.5.25.6.86 2.09.93 2.24.08.16.13.34.02.55-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.33.33-.14.65.19.33.85 1.4 1.82 2.26 1.25 1.11 2.3 1.46 2.63 1.62.33.16.52.14.71-.08.2-.22.84-.98 1.07-1.32.22-.34.45-.28.75-.17.3.11 1.9.9 2.23 1.06.33.16.55.25.63.39.08.13.08.77-.17 1.47z"/></svg>`,
  sparkle: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>`
};

const newHtml = `    <!-- Sección Aliados Oficiales Insignia (Masterpiece Editorial Ultra-Luxe CRO) -->
    <section id="aliados-showcase" class="aliados-section editorial-resort-mode" aria-label="Los Grandes Santuarios y Aliados Oficiales del Lago Calima">
        <div class="container">
            <!-- Encabezado Editorial de Destino -->
            <div class="aliados-header-luxe">
                <span class="aliados-tagline">
                    ${SVGS.sparkle} HOSPITALIDAD DE CLASE MUNDIAL · CALIMA DARIÉN &amp; YOTOCO
                </span>
                <h2 class="aliados-title-luxe">Los Grandes Santuarios del Lago Calima</h2>
                <p class="aliados-subtitle-luxe">
                    Descubre y reserva directamente en nuestros centros insignia oficiales. Una selección curada de hospitalidad regenerativa, domos sobre el agua y confort de resort de clase mundial con tarifa directa garantizada.
                </p>
            </div>

            <!-- Contenedor de Santuarios en Ritmo Editorial Alternado -->
            <div class="editorial-sanctuaries-wrapper">
                
                <!-- SANTUARIO 01: La Huerta Hotel (Foto a la Izquierda · Narrativa a la Derecha) -->
                <article class="editorial-sanctuary-card" id="sanctuary-la-huerta" aria-labelledby="title-la-huerta">
                    <!-- Media Pane con Micro-Galería Interactiva -->
                    <div class="sanctuary-media-pane" id="gallery-pane-huerta">
                        <img id="huerta-main-img"
                             src="assets/partners/la-huerta/la-huerta-hero.jpg"
                             alt="La Huerta Hotel - Hotel Boutique y Turismo Regenerativo en Yotoco"
                             loading="lazy"
                             width="680"
                             height="520"
                             class="sanctuary-hero-img">
                        <div class="sanctuary-media-overlay"></div>

                        <!-- Fila Superior de Badges Flotantes -->
                        <div class="banner-badges-row">
                            <span class="partner-pill-badge badge-gold">
                                ${SVGS.shield}
                                <span>Aliado Oficial Insignia</span>
                            </span>
                            <span class="partner-pill-badge badge-nature">
                                ${SVGS.badgeRnt}
                                <span>RNT 192842</span>
                            </span>
                        </div>

                        <!-- Chip de Conteo de Vistas -->
                        <div class="media-photo-counter">
                            ${SVGS.camera}
                            <span>3 Vistas</span>
                        </div>

                        <!-- Chip de Ubicación Flotante -->
                        <div class="partner-location-chip">
                            ${SVGS.location}
                            <span>Yotoco · Reserva Forestal Lago Calima</span>
                        </div>

                        <!-- Micro-Galería Selector Táctil (landing-page-converter + better-ui) -->
                        <div class="sanctuary-gallery-nav" role="tablist" aria-label="Fotos de La Huerta Hotel">
                            <button type="button" class="sanctuary-thumb-btn active" data-img="assets/partners/la-huerta/la-huerta-hero.jpg" data-target="huerta-main-img" aria-selected="true" title="Ver Piscina Climatizada y Sol">
                                <span>Piscina &amp; Sol</span>
                            </button>
                            <button type="button" class="sanctuary-thumb-btn" data-img="assets/partners/la-huerta/la-huerta-suite.jpg" data-target="huerta-main-img" aria-selected="false" title="Ver Suites Bioclimáticas">
                                <span>Suites Boutique</span>
                            </button>
                            <button type="button" class="sanctuary-thumb-btn" data-img="assets/partners/la-huerta/la-huerta-kayak.jpg" data-target="huerta-main-img" aria-selected="false" title="Ver Kayaks &amp; Bosque">
                                <span>Kayaks &amp; Lago</span>
                            </button>
                        </div>
                    </div>

                    <!-- Content Pane Editorial -->
                    <div class="sanctuary-content-pane">
                        <div class="sanctuary-meta-bar">
                            <span class="sanctuary-kicker">✦ SANTUARIO 01 · RETIRO BIOCLIMÁTICO</span>
                            <div class="partner-rating-badge" title="4.98 sobre 5 basado en 92 opiniones reales">
                                <span class="rating-star">${SVGS.star}</span>
                                <strong class="num-tabular">4.98</strong>
                                <span class="rating-count">(92 reseñas)</span>
                            </div>
                        </div>

                        <h3 class="sanctuary-title" id="title-la-huerta">La Huerta Hotel</h3>
                        <p class="sanctuary-narrative">
                            Pionero en turismo regenerativo en el Valle del Cauca. Una experiencia de hospitalidad consciente donde los alimentos van directamente de su huerta orgánica a tu mesa, combinada con senderismo en la Reserva Forestal de Yotoco, spa holístico y navegación matutina en kayaks en aguas serenas.
                        </p>

                        <!-- 4 Pilares de Experiencia (Erradicación del box-in-a-box) -->
                        <div class="sanctuary-amenities-grid">
                            <div class="sanctuary-amenity-item">
                                <span class="amenity-icon-box">${SVGS.food}</span>
                                <div class="amenity-text-block">
                                    <strong>Cocina Farm-to-Table</strong>
                                    <span>Ingredientes 100% de la huerta propia</span>
                                </div>
                            </div>
                            <div class="sanctuary-amenity-item">
                                <span class="amenity-icon-box">${SVGS.tree}</span>
                                <div class="amenity-text-block">
                                    <strong>Baños de Bosque (Shinrin-Yoku)</strong>
                                    <span>Terapia guiada en la Reserva Forestal</span>
                                </div>
                            </div>
                            <div class="sanctuary-amenity-item">
                                <span class="amenity-icon-box">${SVGS.water}</span>
                                <div class="amenity-text-block">
                                    <strong>Spa &amp; Piscina Climatizada</strong>
                                    <span>Zonas húmedas y bienestar holístico</span>
                                </div>
                            </div>
                            <div class="sanctuary-amenity-item">
                                <span class="amenity-icon-box">${SVGS.leaf}</span>
                                <div class="amenity-text-block">
                                    <strong>Kayaks &amp; Acceso al Lago</strong>
                                    <span>Aguas serenas y entorno virgen</span>
                                </div>
                            </div>
                        </div>

                        <!-- Trust Strip (landing-page-converter) -->
                        <div class="sanctuary-trust-strip">
                            ${SVGS.check}
                            <span>Tarifa Directa Oficial · Confirmación Inmediata · Sin intermediarios</span>
                        </div>

                        <!-- Footer Comercial & Botones -->
                        <div class="sanctuary-card-footer">
                            <div class="sanctuary-price-info">
                                <span class="price-kicker">Tarifa Directa Oficial</span>
                                <div class="price-amount-box">
                                    <span class="price-val num-tabular">Desde $320.000</span>
                                    <span class="price-curr">COP</span>
                                    <span class="price-unit">/ noche</span>
                                </div>
                                <span class="price-extra">✓ Incluye desayuno orgánico artesanal</span>
                            </div>

                            <div class="sanctuary-actions-group">
                                <a href="booking.html?product=hotel-la-huerta-suite-organica" class="btn-resort-primary" title="Reservar estadía con tarifa directa garantizada">
                                    <span>Reservar Estadía Directa</span>
                                    ${SVGS.arrowRight}
                                </a>
                                <a href="https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20reservar%20mi%20estad%C3%ADa%20en%20La%20Huerta%20Hotel" target="_blank" rel="noopener noreferrer" class="btn-resort-whatsapp" title="Hablar con un concierge por WhatsApp">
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
                </article>


                <!-- SANTUARIO 02: Mystic Paradise (Narrativa a la Izquierda · Foto Panorámica a la Derecha) -->
                <article class="editorial-sanctuary-card editorial-reverse" id="sanctuary-mystic-paradise" aria-labelledby="title-mystic-paradise">
                    <!-- Media Pane con Micro-Galería Interactiva -->
                    <div class="sanctuary-media-pane" id="gallery-pane-mystic">
                        <img id="mystic-main-img"
                             src="assets/partners/mystic-paradise/mystic-hero.jpg"
                             alt="Mystic Paradise Glamping - Vista Panorámica Oficial del Lago Calima"
                             loading="lazy"
                             width="680"
                             height="520"
                             class="sanctuary-hero-img">
                        <div class="sanctuary-media-overlay"></div>

                        <!-- Fila Superior de Badges Flotantes -->
                        <div class="banner-badges-row">
                            <span class="partner-pill-badge badge-gold">
                                ${SVGS.shield}
                                <span>Aliado Oficial Insignia</span>
                            </span>
                            <span class="partner-pill-badge badge-nature">
                                ${SVGS.badgeRnt}
                                <span>RNT 160492</span>
                            </span>
                        </div>

                        <!-- Chip de Conteo de Vistas -->
                        <div class="media-photo-counter">
                            ${SVGS.camera}
                            <span>3 Vistas</span>
                        </div>

                        <!-- Chip de Ubicación Flotante -->
                        <div class="partner-location-chip">
                            ${SVGS.location}
                            <span>Darién · Muelle Exclusivo Lago Calima</span>
                        </div>

                        <!-- Micro-Galería Selector Táctil (landing-page-converter + better-ui) -->
                        <div class="sanctuary-gallery-nav" role="tablist" aria-label="Fotos de Mystic Paradise Glamping">
                            <button type="button" class="sanctuary-thumb-btn active" data-img="assets/partners/mystic-paradise/mystic-hero.jpg" data-target="mystic-main-img" aria-selected="true" title="Ver Vista Panorámica y Muelle">
                                <span>Panorámica Lago</span>
                            </button>
                            <button type="button" class="sanctuary-thumb-btn" data-img="assets/partners/mystic-paradise/mystic-domo-vip.webp" data-target="mystic-main-img" aria-selected="false" title="Ver Domo VIP con Jacuzzi Privado">
                                <span>Domo VIP Jacuzzi</span>
                            </button>
                            <button type="button" class="sanctuary-thumb-btn" data-img="assets/partners/mystic-paradise/mystic-cine.jpeg" data-target="mystic-main-img" aria-selected="false" title="Ver Noches de Cine Picnic Bajo las Estrellas">
                                <span>Cine Bajo Estrellas</span>
                            </button>
                        </div>
                    </div>

                    <!-- Content Pane Editorial -->
                    <div class="sanctuary-content-pane">
                        <div class="sanctuary-meta-bar">
                            <span class="sanctuary-kicker">✦ SANTUARIO 02 · DOMOS &amp; NÁUTICA</span>
                            <div class="partner-rating-badge" title="4.95 sobre 5 basado en 84 opiniones reales">
                                <span class="rating-star">${SVGS.star}</span>
                                <strong class="num-tabular">4.95</strong>
                                <span class="rating-count">(84 reseñas)</span>
                            </div>
                        </div>

                        <h3 class="sanctuary-title" id="title-mystic-paradise">Mystic Paradise Glamping &amp; Camping</h3>
                        <p class="sanctuary-narrative">
                            El glamping más icónico sobre las aguas del Lago Calima. Domos geodésicos flotantes equipados con jacuzzi de hidromasaje privado climatizado, malla catamarán suspendida sobre el lago, veladas con cine picnic al aire libre y muelle propio para deportes náuticos de alta gama.
                        </p>

                        <!-- 4 Pilares de Experiencia (Erradicación del box-in-a-box) -->
                        <div class="sanctuary-amenities-grid">
                            <div class="sanctuary-amenity-item">
                                <span class="amenity-icon-box">${SVGS.jacuzzi}</span>
                                <div class="amenity-text-block">
                                    <strong>Jacuzzi Hidromasaje Privado</strong>
                                    <span>Climatizado con vista panorámica libre al lago</span>
                                </div>
                            </div>
                            <div class="sanctuary-amenity-item">
                                <span class="amenity-icon-box">${SVGS.movie}</span>
                                <div class="amenity-text-block">
                                    <strong>Cine Picnic Bajo las Estrellas</strong>
                                    <span>Pantalla gigante junto al agua &amp; fogata</span>
                                </div>
                            </div>
                            <div class="sanctuary-amenity-item">
                                <span class="amenity-icon-box">${SVGS.dock}</span>
                                <div class="amenity-text-block">
                                    <strong>Muelle Propio &amp; Jetski</strong>
                                    <span>Motos acuáticas, pontón y paddle board</span>
                                </div>
                            </div>
                            <div class="sanctuary-amenity-item">
                                <span class="amenity-icon-box">${SVGS.pet}</span>
                                <div class="amenity-text-block">
                                    <strong>Pet Friendly VIP</strong>
                                    <span>Vacaciones de lujo en la naturaleza con tu mascota</span>
                                </div>
                            </div>
                        </div>

                        <!-- Trust Strip (landing-page-converter) -->
                        <div class="sanctuary-trust-strip">
                            ${SVGS.check}
                            <span>Tarifa Directa Oficial · Confirmación Inmediata · Sin intermediarios</span>
                        </div>

                        <!-- Footer Comercial & Botones -->
                        <div class="sanctuary-card-footer">
                            <div class="sanctuary-price-info">
                                <span class="price-kicker">Tarifa Directa Oficial</span>
                                <div class="price-amount-box">
                                    <span class="price-val num-tabular">Desde $380.000</span>
                                    <span class="price-curr">COP</span>
                                    <span class="price-unit">/ pareja</span>
                                </div>
                                <span class="price-extra">✓ Incluye desayuno campestre y cóctel de bienvenida</span>
                            </div>

                            <div class="sanctuary-actions-group">
                                <a href="booking.html?product=glamping-mystic-paradise-vip" class="btn-resort-primary" title="Reservar domo geodésico con tarifa directa garantizada">
                                    <span>Reservar Domo Directo</span>
                                    ${SVGS.arrowRight}
                                </a>
                                <a href="https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20reservar%20mi%20domo%20en%20Mystic%20Paradise%20Glamping" target="_blank" rel="noopener noreferrer" class="btn-resort-whatsapp" title="Hablar con un concierge por WhatsApp">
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
                </article>

            </div>
        </div>
    </section>`;

// CSS Maestro con todas las Skills
const newCss = `/* ───────────────────────────────────────────────────────────────
   SHOWCASE DE GRANDES SANTUARIOS (#aliados-showcase)
   Masterpiece UI/UX Pro Max · Better-Colors · Better-Typography · Better-UI · CRO
─────────────────────────────────────────────────────────────── */
.aliados-section.editorial-resort-mode {
    padding: 110px 0 130px;
    background: radial-gradient(circle at 50% 0%, rgba(16, 42, 28, 0.45) 0%, rgba(4, 11, 7, 0.98) 70%, #020704 100%);
    position: relative;
    border-top: 1px solid rgba(223, 161, 53, 0.22);
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    overflow: hidden;
}

/* Resplandor ambiental de fondo */
.aliados-section.editorial-resort-mode::before {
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

.editorial-sanctuaries-wrapper {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 56px;
    max-width: 1360px;
    margin: 0 auto;
}

/* Tarjeta Editorial de Santuario (better-ui + better-colors) */
.editorial-sanctuary-card {
    background: linear-gradient(145deg, rgba(14, 32, 22, 0.94) 0%, rgba(6, 17, 11, 0.98) 100%);
    border: 1px solid rgba(223, 161, 53, 0.28);
    border-radius: 26px;
    overflow: hidden;
    display: grid;
    grid-template-columns: 48% 52%;
    box-shadow: 
        0 2px 4px rgba(0, 0, 0, 0.2),
        0 12px 28px rgba(0, 0, 0, 0.38),
        0 36px 72px rgba(0, 0, 0, 0.55),
        inset 0 1px 0 rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    transition: transform 0.35s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.35s ease, border-color 0.35s ease;
    position: relative;
}

.editorial-sanctuary-card:hover {
    transform: translateY(-5px);
    border-color: rgba(223, 161, 53, 0.6);
    box-shadow: 
        0 4px 12px rgba(0, 0, 0, 0.25),
        0 18px 40px rgba(0, 0, 0, 0.45),
        0 44px 90px rgba(0, 0, 0, 0.68),
        0 0 45px rgba(223, 161, 53, 0.18),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

/* Alternancia en Desktop */
@media (min-width: 993px) {
    .editorial-sanctuary-card.editorial-reverse {
        grid-template-columns: 52% 48%;
    }

    .editorial-sanctuary-card.editorial-reverse .sanctuary-media-pane {
        order: 2;
    }

    .editorial-sanctuary-card.editorial-reverse .sanctuary-content-pane {
        order: 1;
    }
}

/* Panel Multimedia con micro-galería */
.sanctuary-media-pane {
    position: relative;
    min-height: 520px;
    background: #030805;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
}

.sanctuary-hero-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.75s cubic-bezier(0.2, 0, 0, 1), opacity 0.3s ease;
    z-index: 1;
}

.editorial-sanctuary-card:hover .sanctuary-hero-img {
    transform: scale(1.04);
}

.sanctuary-media-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(4, 12, 8, 0.65) 0%, rgba(4, 12, 8, 0.08) 45%, rgba(4, 12, 8, 0.88) 100%);
    pointer-events: none;
    z-index: 2;
}

/* Badges superiores */
.banner-badges-row {
    position: absolute;
    top: 20px;
    left: 20px;
    z-index: 3;
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
}

.partner-pill-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 13px;
    border-radius: 999px;
    font-size: 0.73rem;
    font-weight: 700;
    letter-spacing: 0.3px;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
}

.partner-pill-badge.badge-gold {
    background: rgba(18, 38, 25, 0.88);
    border: 1px solid rgba(223, 161, 53, 0.65);
    color: #f7d58b;
}

.partner-pill-badge.badge-nature {
    background: rgba(10, 24, 16, 0.88);
    border: 1px solid rgba(52, 211, 153, 0.45);
    color: #a7f3d0;
}

/* Contador de fotos en esquina superior derecha */
.media-photo-counter {
    position: absolute;
    top: 20px;
    right: 20px;
    z-index: 3;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(5, 14, 9, 0.78);
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: #f1f5f9;
    padding: 6px 12px;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 700;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
}

/* Chip de Ubicación Flotante */
.partner-location-chip {
    position: absolute;
    bottom: 68px;
    left: 20px;
    z-index: 3;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background: rgba(4, 13, 8, 0.82);
    border: 1px solid rgba(223, 161, 53, 0.3);
    color: #f8fafc;
    padding: 7px 14px;
    border-radius: 10px;
    font-size: 0.76rem;
    font-weight: 600;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4);
}

.partner-location-chip svg {
    color: var(--accent-gold, #dfa135);
}

/* Micro-Galería Selector Táctil (landing-page-converter + better-ui) */
.sanctuary-gallery-nav {
    position: relative;
    z-index: 3;
    margin: 0 20px 20px;
    display: flex;
    gap: 8px;
    background: rgba(4, 11, 7, 0.75);
    padding: 5px;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
}

.sanctuary-thumb-btn {
    flex: 1;
    padding: 8px 10px;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 8px;
    color: #cbd5e1;
    font-family: inherit;
    font-size: 0.74rem;
    font-weight: 700;
    cursor: pointer;
    text-align: center;
    transition: all 0.2s ease;
    white-space: nowrap;
}

.sanctuary-thumb-btn:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.08);
}

.sanctuary-thumb-btn.active {
    background: linear-gradient(135deg, rgba(223, 161, 53, 0.95) 0%, rgba(186, 131, 35, 0.95) 100%);
    color: #061208;
    box-shadow: 0 2px 8px rgba(223, 161, 53, 0.35);
}

.sanctuary-thumb-btn:focus-visible {
    outline: 2px solid var(--accent-gold, #dfa135);
    outline-offset: 2px;
}

/* Panel de Contenido Editorial (better-typography & better-colors) */
.sanctuary-content-pane {
    padding: 44px 48px;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.sanctuary-meta-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    margin-bottom: 12px;
}

.sanctuary-kicker {
    font-size: 0.76rem;
    font-weight: 800;
    letter-spacing: 2px;
    color: var(--accent-gold, #dfa135);
    text-transform: uppercase;
}

.partner-rating-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    background: rgba(223, 161, 53, 0.12);
    border: 1px solid rgba(223, 161, 53, 0.35);
    padding: 5px 11px;
    border-radius: 999px;
    font-size: 0.78rem;
    color: #ffffff;
}

.rating-star {
    color: var(--accent-gold, #dfa135);
    display: inline-flex;
    align-items: center;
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

.sanctuary-title {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: clamp(1.85rem, 2.5vw, 2.35rem);
    font-weight: 800;
    color: #ffffff;
    margin: 0 0 14px 0;
    letter-spacing: -0.025em;
    line-height: 1.15;
    text-wrap: balance;
}

.sanctuary-narrative {
    font-size: 0.95rem;
    line-height: 1.65;
    color: #e2e8f0; /* Warm ivory/slate, sin fatiga verde */
    margin: 0 0 24px 0;
    max-width: 62ch;
    text-wrap: pretty;
}

/* 4 Pilares de Experiencia (Sin caja pesada exterior) */
.sanctuary-amenities-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px 16px;
    margin-bottom: 22px;
}

.sanctuary-amenity-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    background: rgba(255, 255, 255, 0.025);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 14px;
    padding: 11px 14px;
    transition: background 0.2s ease, border-color 0.2s ease;
}

.sanctuary-amenity-item:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: rgba(223, 161, 53, 0.25);
}

.amenity-icon-box {
    width: 32px;
    height: 32px;
    border-radius: 9px;
    background: rgba(223, 161, 53, 0.14);
    border: 1px solid rgba(223, 161, 53, 0.35);
    color: var(--accent-gold, #dfa135);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 1px;
}

.amenity-text-block {
    display: flex;
    flex-direction: column;
}

.amenity-text-block strong {
    font-size: 0.85rem;
    font-weight: 700;
    color: #ffffff;
    line-height: 1.25;
}

.amenity-text-block span {
    font-size: 0.74rem;
    color: #94a3b8;
    line-height: 1.35;
    margin-top: 2px;
}

/* Trust Strip Reassurance (landing-page-converter) */
.sanctuary-trust-strip {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: #a7f3d0;
    font-size: 0.76rem;
    font-weight: 600;
    margin-bottom: 22px;
    padding: 8px 14px;
    border-radius: 8px;
    background: rgba(16, 185, 129, 0.08);
    border: 1px solid rgba(16, 185, 129, 0.2);
    width: fit-content;
}

.sanctuary-trust-strip svg {
    color: #34d399;
    flex-shrink: 0;
}

/* Footer Comercial & Acciones */
.sanctuary-card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding-top: 20px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    margin-top: auto;
    flex-wrap: wrap;
}

.sanctuary-price-info {
    display: flex;
    flex-direction: column;
}

.price-kicker {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: var(--accent-gold, #dfa135);
    margin-bottom: 2px;
}

.price-amount-box {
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

.price-extra {
    font-size: 0.73rem;
    color: #34d399;
    font-weight: 600;
    margin-top: 3px;
}

/* Grupo de botones jerarquizado (CRO) */
.sanctuary-actions-group {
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
    transition: transform 120ms cubic-bezier(0.2, 0, 0, 1);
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

/* Responsividad Impecable */
@media (max-width: 1200px) {
    .editorial-sanctuary-card,
    .editorial-sanctuary-card.editorial-reverse {
        grid-template-columns: 46% 54%;
    }

    .sanctuary-content-pane {
        padding: 36px 32px;
    }

    .sanctuary-media-pane {
        min-height: 460px;
    }
}

@media (max-width: 992px) {
    .editorial-sanctuaries-wrapper {
        gap: 40px;
    }

    .editorial-sanctuary-card,
    .editorial-sanctuary-card.editorial-reverse {
        grid-template-columns: 1fr;
    }

    .editorial-sanctuary-card.editorial-reverse .sanctuary-media-pane {
        order: 1;
    }

    .editorial-sanctuary-card.editorial-reverse .sanctuary-content-pane {
        order: 2;
    }

    .sanctuary-media-pane {
        min-height: 340px;
        height: 340px;
    }

    .sanctuary-content-pane {
        padding: 32px 24px;
    }

    .partner-location-chip {
        bottom: 60px;
    }
}

@media (max-width: 640px) {
    .sanctuary-content-pane {
        padding: 26px 18px;
    }

    .sanctuary-amenities-grid {
        grid-template-columns: 1fr;
        gap: 10px;
    }

    .sanctuary-card-footer {
        flex-direction: column;
        align-items: flex-start;
        gap: 18px;
    }

    .sanctuary-actions-group {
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

    .btn-resort-whatsapp {
        justify-content: center;
    }

    .link-resort-secondary {
        justify-content: center;
        align-self: center;
    }

    .sanctuary-gallery-nav {
        margin: 0 12px 12px;
    }

    .sanctuary-thumb-btn {
        padding: 6px 6px;
        font-size: 0.7rem;
    }
}
`;

// Script interactivo para las micro-galerías
const microGalleryJs = `
// --- Micro-Galería Interactiva para Santuarios (skills: landing-page-converter + better-ui) ---
function initSanctuaryGalleries() {
    document.querySelectorAll('.sanctuary-thumb-btn').forEach(btn => {
        const switchImage = () => {
            const targetId = btn.getAttribute('data-target');
            const newSrc = btn.getAttribute('data-img');
            const targetImg = document.getElementById(targetId);
            if (!targetImg || !newSrc) return;

            // Transición suave
            targetImg.style.opacity = '0.4';
            setTimeout(() => {
                targetImg.src = newSrc;
                targetImg.style.opacity = '1';
            }, 120);

            // Actualizar estado activo en botones hermanos
            const nav = btn.closest('.sanctuary-gallery-nav');
            if (nav) {
                nav.querySelectorAll('.sanctuary-thumb-btn').forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');
            }
        };

        btn.addEventListener('click', switchImage);
        btn.addEventListener('mouseenter', switchImage);
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSanctuaryGalleries);
} else {
    initSanctuaryGalleries();
}
`;

// 1. Actualizar index.html
let indexContent = fs.readFileSync(indexPath, 'utf8');

const sectionRegex = /<!-- Sección Aliados Oficiales Insignia[\s\S]*?<\/section>/;
if (sectionRegex.test(indexContent)) {
    indexContent = indexContent.replace(sectionRegex, newHtml);
    console.log('✓ index.html: Sección #aliados-showcase reemplazada con éxito.');
} else {
    console.error('✗ No se encontró la sección en index.html');
}

// Asegurar que el script de micro-galería esté en index.html
if (!indexContent.includes('initSanctuaryGalleries')) {
    indexContent = indexContent.replace('</body>', `<script>${microGalleryJs}</script>\n</body>`);
    console.log('✓ index.html: Script interactivo de micro-galerías inyectado.');
} else {
    // Si ya existe, reemplazarlo
    const scriptRegex = /<script>[\s\S]*?initSanctuaryGalleries[\s\S]*?<\/script>/;
    indexContent = indexContent.replace(scriptRegex, `<script>${microGalleryJs}</script>`);
    console.log('✓ index.html: Script de micro-galerías actualizado.');
}

fs.writeFileSync(indexPath, indexContent, 'utf8');

// 2. Actualizar styles.css
let cssContent = fs.readFileSync(cssPath, 'utf8');
const cssRegex = /\/\* ───+\s+SHOWCASE DE ALIADOS OFICIALES INSIGNIA[\s\S]*?@media \(max-width: 640px\) \{[\s\S]*?\}\s*\}/;

if (cssRegex.test(cssContent)) {
    cssContent = cssContent.replace(cssRegex, newCss.trim());
    console.log('✓ styles.css: Bloque CSS de santuarios actualizado.');
} else {
    // Buscar selector .editorial-resort-mode
    const fallbackRegex = /\.aliados-section\.editorial-resort-mode[\s\S]*?@media \(max-width: 640px\) \{[\s\S]*?\}\s*\}/;
    if (fallbackRegex.test(cssContent)) {
        cssContent = cssContent.replace(fallbackRegex, newCss.trim());
        console.log('✓ styles.css: Bloque CSS reemplazado mediante selector.');
    } else {
        console.error('✗ No se encontró el bloque CSS existente, agregando al final.');
        cssContent += '\n' + newCss;
    }
}

fs.writeFileSync(cssPath, cssContent, 'utf8');

console.log('=== ¡Listo! Todas las skills aplicadas impecablemente. ===');
