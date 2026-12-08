const fs = require('fs');

console.log('=== Building Option B: Alternating Editorial Luxury Resort Showcases ===');

const SVGS = {
  shield: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  badgeRnt: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>`,
  location: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  star: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  food: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
  tree: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m17 14-5-5-5 5h10Z"/><path d="m18 9-6-6-6 6h12Z"/><path d="M12 14v8"/></svg>`,
  water: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12h20"/><path d="M2 17c3.5 0 3.5 2 7 2s3.5-2 7-2 3.5 2 7 2"/><path d="M2 7c3.5 0 3.5 2 7 2s3.5-2 7-2 3.5 2 7 2"/></svg>`,
  leaf: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  jacuzzi: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1Z"/><path d="M6 12V5a2 2 0 0 1 2-2h1"/><path d="M4 21l1-1"/><path d="M20 21l-1-1"/></svg>`,
  movie: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="20 6 9 17 4 12"/></svg>`,
  arrowRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  external: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  whatsapp: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.176 8.176 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24-1.45 0-2.86-.38-4.1-1.11l-.29-.17-3.05.8 1.05-2.97-.19-.3a8.18 8.18 0 0 1-1.26-4.47c0-4.54 3.7-8.24 8.24-8.24h-.01zm4.5 11.66c-.25.7-.99 1.29-1.74 1.45-.51.11-1.17.2-3.41-.73-2.86-1.19-4.7-4.1-4.84-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.36c.26-.28.58-.35.77-.35.19 0 .39 0 .56.01.18.01.42-.07.66.5.25.6.86 2.09.93 2.24.08.16.13.34.02.55-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.33.33-.14.65.19.33.85 1.4 1.82 2.26 1.25 1.11 2.3 1.46 2.63 1.62.33.16.52.14.71-.08.2-.22.84-.98 1.07-1.32.22-.34.45-.28.75-.17.3.11 1.9.9 2.23 1.06.33.16.55.25.63.39.08.13.08.77-.17 1.47z"/></svg>`,
  sparkle: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>`
};

const editorialHtml = `
    <!-- Sección Aliados Oficiales Insignia (Módulos Editoriales Alternados de Ultra-Lujo) -->
    <section id="aliados-showcase" class="aliados-section editorial-resort-mode" aria-label="Los Grandes Santuarios y Aliados Oficiales del Lago Calima">
        <div class="container">
            <!-- Encabezado Editorial de Destino -->
            <div class="aliados-header-luxe">
                <span class="aliados-tagline">HOSPITALIDAD DE CLASE MUNDIAL · CALIMA DARIÉN &amp; YOTOCO</span>
                <h2 class="aliados-title-luxe">Los Grandes Santuarios del Lago Calima</h2>
                <p class="aliados-subtitle-luxe">
                    Descubre y reserva directamente en nuestros dos centros insignia oficiales. Una selección curada de hospitalidad regenerativa, domos flotantes sobre el agua y confort de resort con tarifa directa garantizada.
                </p>
            </div>

            <!-- Contenedor de Santuarios en Ritmo Editorial Alternado -->
            <div class="editorial-sanctuaries-wrapper">
                
                <!-- SANTUARIO 01: La Huerta Hotel (Foto a la Izquierda · Narrativa a la Derecha) -->
                <article class="editorial-sanctuary-card" id="sanctuary-la-huerta">
                    <!-- Media Pane -->
                    <div class="sanctuary-media-pane">
                        <img src="assets/partners/la-huerta/la-huerta-hero.jpg"
                             alt="La Huerta Hotel - Hotel Boutique y Turismo Regenerativo en Yotoco"
                             loading="lazy"
                             class="sanctuary-hero-img">
                        <div class="sanctuary-media-overlay"></div>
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
                        <div class="partner-location-chip">
                            ${SVGS.location}
                            <span>Yotoco · Reserva Forestal Lago Calima</span>
                        </div>
                    </div>

                    <!-- Content Pane -->
                    <div class="sanctuary-content-pane">
                        <div class="sanctuary-meta-bar">
                            <span class="sanctuary-kicker">SANTUARIO 01 · RETIRO BIOCLIMÁTICO</span>
                            <div class="partner-rating-badge">
                                <span class="rating-star">${SVGS.star}</span>
                                <strong>4.98</strong>
                                <span class="rating-count">(92 reseñas)</span>
                            </div>
                        </div>

                        <h3 class="sanctuary-title">La Huerta Hotel</h3>
                        <p class="sanctuary-narrative">
                            Pionero en turismo regenerativo en el Valle del Cauca. Una experiencia de hospitalidad consciente donde los alimentos van directamente de su huerta orgánica a tu mesa, combinada con senderismo en la Reserva Forestal de Yotoco, spa holístico y navegación matutina en kayaks en aguas calmas.
                        </p>

                        <!-- 4 Pilares de Experiencia -->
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

                        <!-- Footer Comercial & Botones -->
                        <div class="sanctuary-card-footer">
                            <div class="sanctuary-price-info">
                                <span class="price-kicker">Tarifa Directa Oficial</span>
                                <div class="price-amount-box">
                                    <span class="price-val">Desde $320.000</span>
                                    <span class="price-curr">COP</span>
                                    <span class="price-unit">/ noche</span>
                                </div>
                                <span class="price-extra">Incluye desayuno orgánico artesanal</span>
                            </div>

                            <div class="sanctuary-actions-group">
                                <a href="booking.html?product=hotel-la-huerta-suite-organica" class="btn-resort-primary" title="Reservar estadía en La Huerta Hotel">
                                    <span>Reservar Estadía</span>
                                    ${SVGS.arrowRight}
                                </a>
                                <a href="https://lahuertahotel.com.co/" target="_blank" rel="noopener noreferrer" class="btn-resort-ghost" title="Conocer sitio oficial de La Huerta">
                                    <span>Sitio Oficial</span>
                                    ${SVGS.external}
                                </a>
                                <a href="https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20reservar%20mi%20estad%C3%ADa%20en%20La%20Huerta%20Hotel" target="_blank" rel="noopener noreferrer" class="btn-resort-whatsapp" title="Hablar con asesor directo por WhatsApp">
                                    ${SVGS.whatsapp}
                                    <span>Asesor</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </article>


                <!-- SANTUARIO 02: Mystic Paradise (Narrativa a la Izquierda · Foto Panorámica a la Derecha) -->
                <article class="editorial-sanctuary-card editorial-reverse" id="sanctuary-mystic-paradise">
                    <!-- Media Pane (En desktop se muestra a la derecha gracias a editorial-reverse) -->
                    <div class="sanctuary-media-pane">
                        <img src="assets/partners/mystic-paradise/mystic-hero.jpg"
                             alt="Mystic Paradise Glamping - Vista Panorámica Oficial del Lago Calima"
                             loading="lazy"
                             class="sanctuary-hero-img">
                        <div class="sanctuary-media-overlay"></div>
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
                        <div class="partner-location-chip">
                            ${SVGS.location}
                            <span>Darién · Muelle Exclusivo Lago Calima</span>
                        </div>
                    </div>

                    <!-- Content Pane -->
                    <div class="sanctuary-content-pane">
                        <div class="sanctuary-meta-bar">
                            <span class="sanctuary-kicker">SANTUARIO 02 · DOMOS &amp; NÁUTICA</span>
                            <div class="partner-rating-badge">
                                <span class="rating-star">${SVGS.star}</span>
                                <strong>4.95</strong>
                                <span class="rating-count">(84 reseñas)</span>
                            </div>
                        </div>

                        <h3 class="sanctuary-title">Mystic Paradise Glamping &amp; Camping</h3>
                        <p class="sanctuary-narrative">
                            El glamping más icónico sobre las aguas del Lago Calima. Domos geodésicos flotantes equipados con jacuzzi de hidromasaje privado climatizado, malla catamarán suspendida sobre el lago, veladas con cine picnic al aire libre y muelle propio para deportes náuticos de alta gama.
                        </p>

                        <!-- 4 Pilares de Experiencia -->
                        <div class="sanctuary-amenities-grid">
                            <div class="sanctuary-amenity-item">
                                <span class="amenity-icon-box">${SVGS.jacuzzi}</span>
                                <div class="amenity-text-block">
                                    <strong>Jacuzzi Hidromasaje Privado</strong>
                                    <span>Climatizado con vista libre al lago</span>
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
                                <span class="amenity-icon-box">${SVGS.water}</span>
                                <div class="amenity-text-block">
                                    <strong>Muelle Propio &amp; Jetski</strong>
                                    <span>Motos acuáticas y paddle board</span>
                                </div>
                            </div>
                            <div class="sanctuary-amenity-item">
                                <span class="amenity-icon-box">${SVGS.check}</span>
                                <div class="amenity-text-block">
                                    <strong>Pet Friendly VIP</strong>
                                    <span>Vacaciones de lujo junto a tu mascota</span>
                                </div>
                            </div>
                        </div>

                        <!-- Footer Comercial & Botones -->
                        <div class="sanctuary-card-footer">
                            <div class="sanctuary-price-info">
                                <span class="price-kicker">Tarifa Directa Oficial</span>
                                <div class="price-amount-box">
                                    <span class="price-val">Desde $380.000</span>
                                    <span class="price-curr">COP</span>
                                    <span class="price-unit">/ pareja</span>
                                </div>
                                <span class="price-extra">Incluye desayuno campestre y cóctel de bienvenida</span>
                            </div>

                            <div class="sanctuary-actions-group">
                                <a href="booking.html?product=glamping-mystic-paradise-vip" class="btn-resort-primary" title="Reservar domo en Mystic Paradise">
                                    <span>Reservar Domo</span>
                                    ${SVGS.arrowRight}
                                </a>
                                <a href="https://www.mysticparadiseglamping.com/" target="_blank" rel="noopener noreferrer" class="btn-resort-ghost" title="Conocer sitio oficial de Mystic Paradise">
                                    <span>Sitio Oficial</span>
                                    ${SVGS.external}
                                </a>
                                <a href="https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20reservar%20mi%20domo%20en%20Mystic%20Paradise%20Glamping" target="_blank" rel="noopener noreferrer" class="btn-resort-whatsapp" title="Hablar con asesor directo por WhatsApp">
                                    ${SVGS.whatsapp}
                                    <span>Asesor</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </article>

            </div>
        </div>
    </section>
`;

const editorialCss = `/* ───────────────────────────────────────────────────────────────
   SHOWCASE DE ALIADOS OFICIALES INSIGNIA (#aliados-showcase)
   OPCIÓN B: Módulos Editoriales Alternados de Ultra-Lujo (Resort Standard)
─────────────────────────────────────────────────────────────── */
.aliados-section.editorial-resort-mode {
    padding: 95px 0 115px;
    background: linear-gradient(180deg, var(--bg-light, #081a13) 0%, #050f0a 50%, #030805 100%);
    position: relative;
    border-top: 1px solid rgba(223, 161, 53, 0.16);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.editorial-sanctuaries-wrapper {
    display: flex;
    flex-direction: column;
    gap: 48px;
    max-width: 1440px;
    margin: 0 auto;
}

/* Tarjeta Editorial de Santuario */
.editorial-sanctuary-card {
    background: linear-gradient(180deg, rgba(16, 36, 25, 0.9) 0%, rgba(9, 21, 14, 0.98) 100%);
    border: 1px solid rgba(223, 161, 53, 0.28);
    border-radius: 28px;
    overflow: hidden;
    display: grid;
    grid-template-columns: 48% 52%;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 24px 60px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    transition: transform 0.35s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.35s ease, border-color 0.35s ease;
}

.editorial-sanctuary-card:hover {
    transform: translateY(-6px);
    border-color: rgba(223, 161, 53, 0.55);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4), 0 32px 75px rgba(0, 0, 0, 0.6), 0 0 36px rgba(223, 161, 53, 0.16);
}

/* Alternancia en Desktop: Imagen a la derecha en la segunda tarjeta */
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

/* Panel Multimedia */
.sanctuary-media-pane {
    position: relative;
    min-height: 480px;
    background: #040a06;
    overflow: hidden;
}

.sanctuary-hero-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.8s cubic-bezier(0.2, 0, 0, 1);
}

.editorial-sanctuary-card:hover .sanctuary-hero-img {
    transform: scale(1.05);
}

.sanctuary-media-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(5, 14, 9, 0.76) 0%, rgba(5, 14, 9, 0.1) 40%, rgba(5, 14, 9, 0.88) 100%);
    pointer-events: none;
    z-index: 2;
}

/* Panel de Contenido Editorial */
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
    margin-bottom: 10px;
}

.sanctuary-kicker {
    font-size: 0.76rem;
    font-weight: 800;
    letter-spacing: 2px;
    color: var(--accent-gold, #dfa135);
    text-transform: uppercase;
}

.sanctuary-title {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: clamp(1.85rem, 2.5vw, 2.35rem);
    font-weight: 800;
    color: #ffffff;
    margin: 0 0 12px 0;
    letter-spacing: -0.5px;
    line-height: 1.18;
    text-wrap: balance;
}

.sanctuary-narrative {
    font-size: 0.95rem;
    line-height: 1.65;
    color: #cbd5e1;
    margin: 0 0 26px 0;
    max-width: 65ch;
    text-wrap: pretty;
}

/* Grilla de 4 Pilares de Experiencia */
.sanctuary-amenities-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px 20px;
    background: rgba(7, 18, 12, 0.65);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 18px;
    padding: 18px 22px;
    margin-bottom: 28px;
}

.sanctuary-amenity-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
}

.amenity-icon-box {
    width: 32px;
    height: 32px;
    border-radius: 9px;
    background: rgba(223, 161, 53, 0.14);
    border: 1px solid rgba(223, 161, 53, 0.32);
    color: var(--accent-gold, #dfa135);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 2px;
}

.amenity-text-block {
    display: flex;
    flex-direction: column;
}

.amenity-text-block strong {
    font-size: 0.86rem;
    font-weight: 700;
    color: #ffffff;
    line-height: 1.25;
}

.amenity-text-block span {
    font-size: 0.76rem;
    color: #94a3b8;
    line-height: 1.35;
    margin-top: 2px;
}

/* Footer Comercial & Acciones */
.sanctuary-card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding-top: 22px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    margin-top: auto;
    flex-wrap: wrap;
}

.sanctuary-price-info {
    display: flex;
    flex-direction: column;
}

.sanctuary-actions-group {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.btn-resort-primary {
    background: linear-gradient(135deg, var(--accent-gold, #dfa135) 0%, #ba8323 100%);
    color: #07130a;
    font-weight: 700;
    font-size: 0.88rem;
    padding: 12px 22px;
    border-radius: 12px;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0 4px 16px rgba(223, 161, 53, 0.35);
    transition: all 0.25s cubic-bezier(0.2, 0, 0, 1);
    white-space: nowrap;
}

.btn-resort-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(223, 161, 53, 0.5);
    filter: brightness(1.08);
}

.btn-resort-primary:active {
    transform: scale(0.97);
}

.btn-resort-ghost {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: #ffffff;
    font-weight: 600;
    font-size: 0.86rem;
    padding: 12px 16px;
    border-radius: 12px;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: all 0.2s ease;
    white-space: nowrap;
}

.btn-resort-ghost:hover {
    background: rgba(255, 255, 255, 0.14);
    border-color: rgba(223, 161, 53, 0.5);
    color: var(--accent-gold, #dfa135);
}

.btn-resort-whatsapp {
    background: rgba(37, 211, 102, 0.12);
    border: 1px solid rgba(37, 211, 102, 0.35);
    color: #25d366;
    font-weight: 700;
    font-size: 0.86rem;
    padding: 12px 16px;
    border-radius: 12px;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    transition: all 0.2s ease;
    white-space: nowrap;
}

.btn-resort-whatsapp:hover {
    background: rgba(37, 211, 102, 0.22);
    border-color: #25d366;
    color: #ffffff;
    transform: translateY(-2px);
}

/* Responsividad Impecable */
@media (max-width: 1200px) {
    .editorial-sanctuary-card,
    .editorial-sanctuary-card.editorial-reverse {
        grid-template-columns: 45% 55%;
    }

    .sanctuary-content-pane {
        padding: 34px 32px;
    }

    .sanctuary-media-pane {
        min-height: 420px;
    }
}

@media (max-width: 992px) {
    .editorial-sanctuaries-wrapper {
        gap: 36px;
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
        min-height: 320px;
        height: 320px;
    }

    .sanctuary-content-pane {
        padding: 32px 26px;
    }
}

@media (max-width: 640px) {
    .sanctuary-content-pane {
        padding: 26px 20px;
    }

    .sanctuary-amenities-grid {
        grid-template-columns: 1fr;
        padding: 16px;
        gap: 12px;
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
    }

    .btn-resort-ghost,
    .btn-resort-whatsapp {
        justify-content: center;
    }
}
`;

// 1. Update index.html
const indexPath = 'index.html';
let html = fs.readFileSync(indexPath, 'utf8');

const startTag = '<!-- Sección Aliados Oficiales Insignia';
const endTag = '<!-- Sección Galería de Experiencias';
const startIdx = html.indexOf(startTag);
const endIdx = html.indexOf(endTag);

if (startIdx === -1 || endIdx === -1) {
    console.error('Error finding boundaries in index.html');
    process.exit(1);
}

html = html.substring(0, startIdx) + editorialHtml.trim() + '\n\n    ' + html.substring(endIdx);
// Bump CSS version to v=4.2
html = html.replace(/assets\/css\/styles\.css\?v=[0-9.]+/g, 'assets/css/styles.css?v=4.2');
fs.writeFileSync(indexPath, html, 'utf8');
console.log('Successfully updated index.html with Option B Editorial Resort format!');

// 2. Update styles.css
const cssPath = 'assets/css/styles.css';
let css = fs.readFileSync(cssPath, 'utf8');

const altCssStartTag = 'SHOWCASE DE ALIADOS OFICIALES INSIGNIA';
const cssEndTag = '/* 2. Gallery Section (Estilo Airbnb Luxe) */';

let cStart = css.indexOf(altCssStartTag);
if (cStart !== -1) {
    const cPrev = css.lastIndexOf('/*', cStart);
    if (cPrev !== -1) cStart = cPrev;
}
const cEnd = css.indexOf(cssEndTag);

if (cStart !== -1 && cEnd !== -1) {
    css = css.substring(0, cStart) + editorialCss.trim() + '\n\n' + css.substring(cEnd);
    fs.writeFileSync(cssPath, css, 'utf8');
    console.log('Successfully updated assets/css/styles.css with Option B styles!');
} else {
    console.error('Could not locate css range in styles.css');
}

console.log('=== Option B Implementation Complete! ===');
