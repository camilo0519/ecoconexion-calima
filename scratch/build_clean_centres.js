const fs = require('fs');

console.log('=== Building Clean Presentation of Partner Centres ===');

const SVGS = {
  shield: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  badgeRnt: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>`,
  location: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  star: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  food: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
  tree: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m17 14-5-5-5 5h10Z"/><path d="m18 9-6-6-6 6h12Z"/><path d="M12 14v8"/></svg>`,
  water: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12h20"/><path d="M2 17c3.5 0 3.5 2 7 2s3.5-2 7-2 3.5 2 7 2"/><path d="M2 7c3.5 0 3.5 2 7 2s3.5-2 7-2 3.5 2 7 2"/></svg>`,
  leaf: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  jacuzzi: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1Z"/><path d="M6 12V5a2 2 0 0 1 2-2h1"/><path d="M4 21l1-1"/><path d="M20 21l-1-1"/></svg>`,
  movie: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="20 6 9 17 4 12"/></svg>`,
  arrowRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  external: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  whatsapp: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.176 8.176 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24-1.45 0-2.86-.38-4.1-1.11l-.29-.17-3.05.8 1.05-2.97-.19-.3a8.18 8.18 0 0 1-1.26-4.47c0-4.54 3.7-8.24 8.24-8.24h-.01zm4.5 11.66c-.25.7-.99 1.29-1.74 1.45-.51.11-1.17.2-3.41-.73-2.86-1.19-4.7-4.1-4.84-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.36c.26-.28.58-.35.77-.35.19 0 .39 0 .56.01.18.01.42-.07.66.5.25.6.86 2.09.93 2.24.08.16.13.34.02.55-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.33.33-.14.65.19.33.85 1.4 1.82 2.26 1.25 1.11 2.3 1.46 2.63 1.62.33.16.52.14.71-.08.2-.22.84-.98 1.07-1.32.22-.34.45-.28.75-.17.3.11 1.9.9 2.23 1.06.33.16.55.25.63.39.08.13.08.77-.17 1.47z"/></svg>`
};

const cleanAliadosHtml = `
    <!-- Sección Aliados Oficiales Insignia (Presentación Exclusiva de Centros) -->
    <section id="aliados-showcase" class="aliados-section" aria-label="Aliados Oficiales Insignia del Lago Calima">
        <div class="container">
            <!-- Encabezado Editorial -->
            <div class="aliados-header-luxe">
                <span class="aliados-tagline">RED EXCLUSIVA DE ANFITRIONES VERIFICADOS · CALIMA DARIÉN &amp; YOTOCO</span>
                <h2 class="aliados-title-luxe">Aliados Oficiales Insignia</h2>
                <p class="aliados-subtitle-luxe">
                    Conéctate directamente con los mejores anfitriones del Lago Calima. Estándares auditados de hospitalidad consciente, domos sobre el agua y ubicación privilegiada con tarifa directa garantizada.
                </p>
            </div>

            <!-- Grilla de Presentación de los 2 Centros -->
            <div class="aliados-presentation-grid">
                <!-- Centro 1: La Huerta Hotel -->
                <article class="partner-card-luxe" id="partner-la-huerta">
                    <div class="partner-card-media">
                        <img src="assets/partners/la-huerta/la-huerta-hero.jpg"
                             alt="La Huerta Hotel - Hotel Boutique y Turismo Regenerativo en Yotoco"
                             loading="lazy"
                             class="partner-img">
                        <div class="partner-media-overlay"></div>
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

                    <div class="partner-card-body">
                        <div class="partner-header-meta">
                            <span class="partner-category-text">HOTEL BOUTIQUE &amp; TURISMO REGENERATIVO</span>
                            <div class="partner-rating-badge">
                                <span class="rating-star">${SVGS.star}</span>
                                <strong>4.98</strong>
                                <span class="rating-count">(92 reseñas)</span>
                            </div>
                        </div>

                        <h3 class="partner-title">La Huerta Hotel</h3>
                        <p class="partner-desc">
                            Pionero en turismo regenerativo en el Valle del Cauca. Una experiencia de hospitalidad consciente donde los alimentos van directamente de su huerta orgánica a tu mesa, combinada con senderismo en la Reserva Forestal de Yotoco, spa holístico y kayaks en aguas calmas.
                        </p>

                        <div class="partner-highlights-grid">
                            <div class="partner-highlight-item">
                                <span class="ph-icon-box">${SVGS.food}</span>
                                <span>Cocina Farm-to-Table de la huerta propia</span>
                            </div>
                            <div class="partner-highlight-item">
                                <span class="ph-icon-box">${SVGS.tree}</span>
                                <span>Baños de Bosque en Reserva de Yotoco</span>
                            </div>
                            <div class="partner-highlight-item">
                                <span class="ph-icon-box">${SVGS.water}</span>
                                <span>Spa holístico, piscina climatizada y zonas húmedas</span>
                            </div>
                            <div class="partner-highlight-item">
                                <span class="ph-icon-box">${SVGS.leaf}</span>
                                <span>Navegación en Kayak y acceso al lago</span>
                            </div>
                        </div>

                        <div class="partner-card-footer">
                            <div class="partner-price-wrap">
                                <span class="price-kicker">Tarifa Directa Oficial</span>
                                <div class="price-amount-box">
                                    <span class="price-val">Desde $320.000</span>
                                    <span class="price-curr">COP</span>
                                    <span class="price-unit">/ noche</span>
                                </div>
                                <span class="price-extra">Incluye desayuno orgánico artesanal</span>
                            </div>
                            <div class="partner-actions-wrap">
                                <a href="booking.html?product=hotel-la-huerta-suite-organica" class="partner-btn-primary" title="Reservar estadía en La Huerta Hotel">
                                    <span>Reservar Estadía</span>
                                    ${SVGS.arrowRight}
                                </a>
                                <a href="https://lahuertahotel.com.co/" target="_blank" rel="noopener noreferrer" class="partner-btn-ghost" title="Sitio oficial de La Huerta Hotel">
                                    <span>Sitio Oficial</span>
                                    ${SVGS.external}
                                </a>
                                <a href="https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20reservar%20mi%20estad%C3%ADa%20en%20La%20Huerta%20Hotel" target="_blank" rel="noopener noreferrer" class="partner-btn-whatsapp" title="Consultar por WhatsApp">
                                    ${SVGS.whatsapp}
                                    <span>Chat</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </article>

                <!-- Centro 2: Mystic Paradise Glamping & Camping -->
                <article class="partner-card-luxe" id="partner-mystic-paradise">
                    <div class="partner-card-media">
                        <img src="assets/partners/mystic-paradise/mystic-hero.jpg"
                             alt="Mystic Paradise Glamping - Vista Aérea Panorámica en Lago Calima"
                             loading="lazy"
                             class="partner-img">
                        <div class="partner-media-overlay"></div>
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

                    <div class="partner-card-body">
                        <div class="partner-header-meta">
                            <span class="partner-category-text">GLAMPING FLOTANTE &amp; AVENTURA NÁUTICA</span>
                            <div class="partner-rating-badge">
                                <span class="rating-star">${SVGS.star}</span>
                                <strong>4.95</strong>
                                <span class="rating-count">(84 reseñas)</span>
                            </div>
                        </div>

                        <h3 class="partner-title">Mystic Paradise Glamping &amp; Camping</h3>
                        <p class="partner-desc">
                            El glamping más icónico sobre las aguas del Lago Calima. Domos geodésicos flotantes equipados con jacuzzi de hidromasaje privado climatizado, malla catamarán suspendida sobre el lago, veladas con cine picnic al aire libre y muelle propio para deportes náuticos.
                        </p>

                        <div class="partner-highlights-grid">
                            <div class="partner-highlight-item">
                                <span class="ph-icon-box">${SVGS.jacuzzi}</span>
                                <span>Jacuzzi privado climatizado con vista al lago</span>
                            </div>
                            <div class="partner-highlight-item">
                                <span class="ph-icon-box">${SVGS.movie}</span>
                                <span>Cine Picnic bajo las estrellas y fogata nocturna</span>
                            </div>
                            <div class="partner-highlight-item">
                                <span class="ph-icon-box">${SVGS.water}</span>
                                <span>Muelle privado, motos acuáticas y paddle board</span>
                            </div>
                            <div class="partner-highlight-item">
                                <span class="ph-icon-box">${SVGS.check}</span>
                                <span>Pet Friendly VIP para viajar con tu mascota</span>
                            </div>
                        </div>

                        <div class="partner-card-footer">
                            <div class="partner-price-wrap">
                                <span class="price-kicker">Tarifa Directa Oficial</span>
                                <div class="price-amount-box">
                                    <span class="price-val">Desde $380.000</span>
                                    <span class="price-curr">COP</span>
                                    <span class="price-unit">/ pareja</span>
                                </div>
                                <span class="price-extra">Incluye desayuno campestre y cóctel de bienvenida</span>
                            </div>
                            <div class="partner-actions-wrap">
                                <a href="booking.html?product=glamping-mystic-paradise-vip" class="partner-btn-primary" title="Reservar Domo en Mystic Paradise">
                                    <span>Reservar Domo</span>
                                    ${SVGS.arrowRight}
                                </a>
                                <a href="https://www.mysticparadiseglamping.com/" target="_blank" rel="noopener noreferrer" class="partner-btn-ghost" title="Sitio oficial de Mystic Paradise Glamping">
                                    <span>Sitio Oficial</span>
                                    ${SVGS.external}
                                </a>
                                <a href="https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20reservar%20mi%20domo%20en%20Mystic%20Paradise%20Glamping" target="_blank" rel="noopener noreferrer" class="partner-btn-whatsapp" title="Consultar por WhatsApp">
                                    ${SVGS.whatsapp}
                                    <span>Chat</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    </section>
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

html = html.substring(0, startIdx) + cleanAliadosHtml.trim() + '\n\n    ' + html.substring(endIdx);
// Bump CSS version to v=4.1
html = html.replace(/assets\/css\/styles\.css\?v=[0-9.]+/g, 'assets/css/styles.css?v=4.1');
fs.writeFileSync(indexPath, html, 'utf8');
console.log('Successfully updated index.html with clean partner centres presentation!');

// 2. Update styles.css
const cssPath = 'assets/css/styles.css';
let css = fs.readFileSync(cssPath, 'utf8');

const cleanCss = `/* ───────────────────────────────────────────────────────────────
   SHOWCASE DE ALIADOS OFICIALES INSIGNIA (#aliados-showcase)
   Presentación Exclusiva de Centros · Estilo Airbnb Luxe
─────────────────────────────────────────────────────────────── */
.aliados-section {
    padding: 85px 0 95px;
    background: linear-gradient(180deg, var(--bg-light, #081a13) 0%, rgba(5, 14, 9, 0.99) 100%);
    position: relative;
    border-top: 1px solid rgba(223, 161, 53, 0.15);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.aliados-header-luxe {
    text-align: center;
    margin-bottom: 3.2rem;
}

.aliados-tagline {
    font-size: 0.76rem;
    font-weight: 800;
    letter-spacing: 2.2px;
    color: var(--accent-gold, #dfa135);
    text-transform: uppercase;
    margin-bottom: 0.45rem;
    display: block;
}

.aliados-title-luxe {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: clamp(2rem, 3.6vw, 2.75rem);
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.6px;
    margin: 0 0 0.75rem 0;
    line-height: 1.2;
}

.aliados-subtitle-luxe {
    font-size: 1.02rem;
    color: #a5d6a7;
    max-width: 780px;
    margin: 0 auto;
    line-height: 1.58;
    font-weight: 400;
}

.aliados-presentation-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 32px;
    max-width: 1440px;
    margin: 0 auto;
}

.partner-card-luxe {
    background: linear-gradient(180deg, rgba(16, 36, 25, 0.88) 0%, rgba(8, 19, 13, 0.98) 100%);
    border: 1px solid rgba(223, 161, 53, 0.28);
    border-radius: 24px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    transition: transform 0.35s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.35s ease, border-color 0.35s ease;
}

.partner-card-luxe:hover {
    transform: translateY(-8px);
    border-color: rgba(223, 161, 53, 0.52);
    box-shadow: 0 24px 52px rgba(0, 0, 0, 0.55), 0 0 32px rgba(223, 161, 53, 0.16);
}

.partner-card-media {
    position: relative;
    height: 310px;
    background: #050d08;
    overflow: hidden;
}

.partner-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.7s cubic-bezier(0.2, 0, 0, 1);
}

.partner-card-luxe:hover .partner-img {
    transform: scale(1.06);
}

.partner-media-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(5, 14, 9, 0.78) 0%, rgba(5, 14, 9, 0.1) 40%, rgba(5, 14, 9, 0.88) 100%);
    pointer-events: none;
    z-index: 2;
}

.banner-badges-row {
    position: absolute;
    top: 18px;
    left: 18px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    z-index: 4;
}

.partner-pill-badge {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 15px;
    border-radius: 100px;
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    line-height: 1;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.2);
    white-space: nowrap;
}

.partner-pill-badge svg {
    flex-shrink: 0;
}

.partner-pill-badge.badge-gold {
    background: linear-gradient(135deg, rgba(223, 161, 53, 0.98) 0%, rgba(186, 131, 35, 1) 100%);
    color: #07130a !important;
    border: 1px solid rgba(255, 255, 255, 0.45);
    box-shadow: 0 4px 18px rgba(223, 161, 53, 0.45);
    font-weight: 800;
}

.partner-pill-badge.badge-gold svg {
    stroke: #07130a !important;
}

.partner-pill-badge.badge-nature {
    background: rgba(6, 26, 15, 0.94);
    color: #4ade80 !important;
    border: 1px solid rgba(74, 222, 128, 0.45);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.55);
    font-weight: 800;
}

.partner-pill-badge.badge-nature svg {
    stroke: #4ade80 !important;
}

.partner-location-chip {
    position: absolute;
    bottom: 18px;
    left: 18px;
    background: rgba(6, 17, 10, 0.9);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(223, 161, 53, 0.35);
    border-radius: 100px;
    padding: 7px 16px;
    font-size: 0.8rem;
    font-weight: 700;
    color: #ffffff;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
    z-index: 3;
}

.partner-location-chip svg {
    color: var(--accent-gold, #dfa135);
}

.partner-card-body {
    padding: 28px 28px 24px;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
}

.partner-header-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 8px;
}

.partner-category-text {
    font-size: 0.74rem;
    font-weight: 800;
    letter-spacing: 1.5px;
    color: var(--accent-gold, #dfa135);
    text-transform: uppercase;
}

.partner-rating-badge {
    display: flex;
    align-items: center;
    gap: 5px;
    background: rgba(223, 161, 53, 0.12);
    border: 1px solid rgba(223, 161, 53, 0.25);
    padding: 4px 10px;
    border-radius: 100px;
    font-size: 0.82rem;
    color: #ffffff;
}

.partner-rating-badge .rating-star {
    color: var(--accent-gold, #dfa135);
}

.partner-rating-badge .rating-count {
    color: rgba(255, 255, 255, 0.6);
    font-size: 0.76rem;
}

.partner-title {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: 1.7rem;
    font-weight: 800;
    color: #ffffff;
    margin: 0 0 10px 0;
    letter-spacing: -0.4px;
}

.partner-desc {
    font-size: 0.92rem;
    line-height: 1.62;
    color: rgba(255, 255, 255, 0.8);
    margin: 0 0 20px 0;
}

.partner-highlights-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px 14px;
    background: rgba(7, 18, 12, 0.6);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 16px;
    padding: 16px 18px;
    margin-bottom: 24px;
}

.partner-highlight-item {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.84rem;
    color: #e2e8f0;
}

.ph-icon-box {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: rgba(223, 161, 53, 0.14);
    border: 1px solid rgba(223, 161, 53, 0.3);
    color: var(--accent-gold, #dfa135);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.partner-card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding-top: 20px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    margin-top: auto;
    flex-wrap: wrap;
}

.partner-price-wrap {
    display: flex;
    flex-direction: column;
}

.price-kicker {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: rgba(255, 255, 255, 0.55);
}

.price-amount-box {
    display: flex;
    align-items: baseline;
    gap: 5px;
    margin: 2px 0;
}

.price-amount-box .price-val {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: 1.55rem;
    font-weight: 800;
    color: #ffffff;
    font-variant-numeric: tabular-nums;
}

.price-amount-box .price-curr {
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--accent-gold, #dfa135);
}

.price-amount-box .price-unit {
    font-size: 0.82rem;
    color: rgba(255, 255, 255, 0.6);
}

.price-extra {
    font-size: 0.76rem;
    color: #a5d6a7;
}

.partner-actions-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
}

.partner-btn-primary {
    background: linear-gradient(135deg, var(--accent-gold, #dfa135) 0%, #ba8323 100%);
    color: #07130a;
    font-weight: 700;
    font-size: 0.86rem;
    padding: 11px 18px;
    border-radius: 12px;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    box-shadow: 0 4px 14px rgba(223, 161, 53, 0.3);
    transition: all 0.2s ease;
}

.partner-btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(223, 161, 53, 0.45);
    filter: brightness(1.06);
}

.partner-btn-ghost {
    background: rgba(255, 255, 255, 0.07);
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: #ffffff;
    font-weight: 600;
    font-size: 0.84rem;
    padding: 11px 14px;
    border-radius: 12px;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: all 0.2s ease;
}

.partner-btn-ghost:hover {
    background: rgba(255, 255, 255, 0.14);
    border-color: rgba(223, 161, 53, 0.4);
    color: var(--accent-gold, #dfa135);
}

.partner-btn-whatsapp {
    background: rgba(37, 211, 102, 0.12);
    border: 1px solid rgba(37, 211, 102, 0.35);
    color: #25d366;
    font-weight: 700;
    font-size: 0.84rem;
    padding: 11px 14px;
    border-radius: 12px;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    transition: all 0.2s ease;
}

.partner-btn-whatsapp:hover {
    background: rgba(37, 211, 102, 0.22);
    border-color: #25d366;
    color: #ffffff;
    transform: translateY(-2px);
}

@media (max-width: 992px) {
    .aliados-presentation-grid {
        grid-template-columns: 1fr;
        gap: 28px;
    }

    .partner-card-media {
        height: 260px;
    }
}

@media (max-width: 640px) {
    .partner-card-body {
        padding: 22px 18px 18px;
    }

    .partner-highlights-grid {
        grid-template-columns: 1fr;
        padding: 14px;
    }

    .partner-card-footer {
        flex-direction: column;
        align-items: flex-start;
        gap: 14px;
    }

    .partner-actions-wrap {
        width: 100%;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
    }

    .partner-btn-primary {
        grid-column: 1 / -1;
        justify-content: center;
    }

    .partner-btn-ghost,
    .partner-btn-whatsapp {
        justify-content: center;
    }
}
`;

const cssStartTag = '/* ───────────────────────────────────────────────────────────────\r\n   SHOWCASE DE ALIADOS OFICIALES INSIGNIA';
const altCssStartTag = 'SHOWCASE DE ALIADOS OFICIALES INSIGNIA';
const cssEndTag = '/* 2. Gallery Section (Estilo Airbnb Luxe) */';

let cStart = css.indexOf(altCssStartTag);
if (cStart !== -1) {
    const cPrev = css.lastIndexOf('/*', cStart);
    if (cPrev !== -1) cStart = cPrev;
}
const cEnd = css.indexOf(cssEndTag);

if (cStart !== -1 && cEnd !== -1) {
    css = css.substring(0, cStart) + cleanCss.trim() + '\n\n' + css.substring(cEnd);
    fs.writeFileSync(cssPath, css, 'utf8');
    console.log('Successfully updated assets/css/styles.css!');
} else {
    console.error('Could not locate css range');
}

console.log('=== Done! Clean presentation of the 2 centres applied ===');
