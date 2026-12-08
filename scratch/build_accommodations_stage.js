const fs = require('fs');
const path = require('path');

console.log('=== Configurando Riel con los Alojamientos Oficiales de los Sitios ===');

const indexPath = path.join(__dirname, '..', 'index.html');
const cssPath = path.join(__dirname, '..', 'assets', 'css', 'styles.css');

// SVGs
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
  users: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  fire: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  telescope: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m10 10 3 3"/><path d="m14 14 3 3"/><path d="m17 11 3-3"/><path d="m3 21 6-6"/><path d="m14 7 3-3 4 4-3 3-4-4z"/><path d="m9 12-4-4 3-3 4 4-3 3z"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`,
  arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  arrowLeft: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`,
  external: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  whatsapp: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.176 8.176 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24-1.45 0-2.86-.38-4.1-1.11l-.29-.17-3.05.8 1.05-2.97-.19-.3a8.18 8.18 0 0 1-1.26-4.47c0-4.54 3.7-8.24 8.24-8.24h-.01zm4.5 11.66c-.25.7-.99 1.29-1.74 1.45-.51.11-1.17.2-3.41-.73-2.86-1.19-4.7-4.1-4.84-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.36c.26-.28.58-.35.77-.35.19 0 .39 0 .56.01.18.01.42-.07.66.5.25.6.86 2.09.93 2.24.08.16.13.34.02.55-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.33.33-.14.65.19.33.85 1.4 1.82 2.26 1.25 1.11 2.3 1.46 2.63 1.62.33.16.52.14.71-.08.2-.22.84-.98 1.07-1.32.22-.34.45-.28.75-.17.3.11 1.9.9 2.23 1.06.33.16.55.25.63.39.08.13.08.77-.17 1.47z"/></svg>`
};

// Datos reales de los 4 alojamientos insignia oficiales
const ACCOMMODATIONS = [
  {
    id: 'glamping-mystic-paradise-vip',
    partner: 'Mystic Paradise Glamping',
    partnerLocation: 'Darién · Muelle Exclusivo Lago Calima',
    rnt: 'RNT 160492',
    kicker: 'MYSTIC PARADISE · DOMO FLOTANTE',
    title: 'Domo Flotante VIP con Jacuzzi',
    rating: '4.95',
    reviews: '84',
    narrative: 'El glamping más icónico sobre las aguas del Lago Calima. Domo geodésico flotante con jacuzzi privado de hidromasaje climatizado, malla catamarán suspendida sobre el lago, minibar y acceso a muelle propio para deportes náuticos.',
    heroImg: 'assets/partners/mystic-paradise/mystic-domo-vip.webp',
    thumbImg: 'assets/partners/mystic-paradise/mystic-domo-vip.webp',
    price: '$420.000',
    unit: '/ noche',
    extra: '✓ Incluye desayuno campestre & cóctel de bienvenida',
    bookingUrl: 'booking.html?product=glamping-mystic-paradise-vip',
    whatsappText: 'Hola Conexión Eco Calima, deseo reservar el Domo Flotante VIP en Mystic Paradise',
    officialUrl: 'https://www.mysticparadiseglamping.com/',
    amenities: [
      { name: 'Jacuzzi Climatizado Privado', icon: SVGS.jacuzzi },
      { name: 'Malla Catamarán sobre el Lago', icon: SVGS.water },
      { name: 'Muelle Propio & Deportes', icon: SVGS.dock },
      { name: 'Pet Friendly VIP', icon: SVGS.pet }
    ]
  },
  {
    id: 'hotel-la-huerta-suite-organica',
    partner: 'La Huerta Hotel',
    partnerLocation: 'Yotoco · Reserva Forestal Lago Calima',
    rnt: 'RNT 192842',
    kicker: 'LA HUERTA HOTEL · RETIRO BIOCLIMÁTICO',
    title: 'Suite Deluxe Panorámica',
    rating: '4.98',
    reviews: '92',
    narrative: 'Balcón privado con vista abierta al lago y la reserva forestal de Yotoco. Cama King de arquitectura bioclimática, gastronomía orgánica de la huerta a la mesa, spa holístico climatizado y kayaks en aguas serenas.',
    heroImg: 'assets/partners/la-huerta/la-huerta-suite.jpg',
    thumbImg: 'assets/partners/la-huerta/la-huerta-suite.jpg',
    price: '$380.000',
    unit: '/ noche',
    extra: '✓ Incluye desayuno gourmet orgánico de la huerta',
    bookingUrl: 'booking.html?product=hotel-la-huerta-suite-organica',
    whatsappText: 'Hola Conexión Eco Calima, deseo reservar la Suite Deluxe en La Huerta Hotel',
    officialUrl: 'https://lahuertahotel.com.co/',
    amenities: [
      { name: 'Cocina Farm-to-Table', icon: SVGS.food },
      { name: 'Baños de Bosque (Shinrin-Yoku)', icon: SVGS.tree },
      { name: 'Spa & Piscina Climatizada', icon: SVGS.water },
      { name: 'Kayaks & Acceso al Lago', icon: SVGS.leaf }
    ]
  },
  {
    id: 'glamping-mystic-celestial',
    partner: 'Mystic Paradise Glamping',
    partnerLocation: 'Darién · Lago Calima',
    rnt: 'RNT 160492',
    kicker: 'MYSTIC PARADISE · ASTROTURISMO',
    title: 'Domo Celestial Mirador 360°',
    rating: '4.92',
    reviews: '61',
    narrative: 'Ubicado en colina alta con vista 360° al Lago Calima. Equipado con telescopio astronómico profesional para avistamiento nocturno, jacuzzi exterior privado climatizado y velada con fogata privada bajo las estrellas.',
    heroImg: 'assets/partners/mystic-paradise/mystic-domo-celestial.webp',
    thumbImg: 'assets/partners/mystic-paradise/mystic-domo-celestial.webp',
    price: '$380.000',
    unit: '/ noche',
    extra: '✓ Incluye telescopio, jacuzzi exterior, fogata & desayuno',
    bookingUrl: 'booking.html?product=glamping-mystic-paradise-vip',
    whatsappText: 'Hola Conexión Eco Calima, deseo reservar el Domo Celestial en Mystic Paradise',
    officialUrl: 'https://www.mysticparadiseglamping.com/',
    amenities: [
      { name: 'Telescopio Astronómico', icon: SVGS.telescope },
      { name: 'Jacuzzi Panorámico Exterior', icon: SVGS.jacuzzi },
      { name: 'Fogata Privada & Picnic', icon: SVGS.fire },
      { name: 'Cine Bajo las Estrellas', icon: SVGS.movie }
    ]
  },
  {
    id: 'hotel-la-huerta-habitacion-superior',
    partner: 'La Huerta Hotel',
    partnerLocation: 'Yotoco · Reserva Forestal',
    rnt: 'RNT 192842',
    kicker: 'LA HUERTA HOTEL · BOSQUE NATIVO',
    title: 'Habitación Superior Campestre',
    rating: '4.94',
    reviews: '58',
    narrative: 'Confort rústico de lujo con maderas nobles, terraza privada con jardín botánico nativo, acceso libre a senderos de la reserva forestal, piscina climatizada y gastronomía campesina preparada al momento.',
    heroImg: 'assets/partners/la-huerta/la-huerta-superior.jpg',
    thumbImg: 'assets/partners/la-huerta/la-huerta-superior.jpg',
    price: '$320.000',
    unit: '/ noche',
    extra: '✓ Incluye desayuno campesino y senderismo libre',
    bookingUrl: 'booking.html?product=hotel-la-huerta-habitacion-superior',
    whatsappText: 'Hola Conexión Eco Calima, deseo reservar la Habitación Superior en La Huerta Hotel',
    officialUrl: 'https://lahuertahotel.com.co/',
    amenities: [
      { name: 'Terraza & Jardín Privado', icon: SVGS.leaf },
      { name: 'Cocina Campesina Orgánica', icon: SVGS.food },
      { name: 'Senderismo en Selva de Niebla', icon: SVGS.tree },
      { name: 'Piscina Climatizada', icon: SVGS.water }
    ]
  }
];

// Generar HTML
const backdropImagesHtml = ACCOMMODATIONS.map((acc, i) => `
                    <img id="stage-bg-${i}" 
                         src="${acc.heroImg}" 
                         alt="${acc.title} - ${acc.partner}" 
                         class="stage-backdrop-img ${i === 0 ? 'active' : ''}"
                         loading="lazy">`).join('\n');

const slidePanesHtml = ACCOMMODATIONS.map((acc, i) => `
                        <!-- SLIDE ${i}: ${acc.title} -->
                        <div class="sanctuary-slide-pane ${i === 0 ? 'active' : ''}" id="slide-acc-${i}" data-index="${i}">
                            <div class="stage-meta-badges">
                                <span class="partner-pill-badge badge-gold">
                                    ${SVGS.shield}
                                    <span>${acc.partner}</span>
                                </span>
                                <span class="partner-pill-badge badge-nature">
                                    ${SVGS.badgeRnt}
                                    <span>${acc.rnt}</span>
                                </span>
                                <span class="partner-location-chip-mini">
                                    ${SVGS.location}
                                    <span>${acc.partnerLocation}</span>
                                </span>
                            </div>

                            <div class="stage-rating-row">
                                <span class="stage-kicker">✦ ${acc.kicker}</span>
                                <div class="stage-rating-pill">
                                    <span class="rating-star">${SVGS.star}</span>
                                    <strong class="num-tabular">${acc.rating}</strong>
                                    <span class="rating-count">(${acc.reviews} reseñas)</span>
                                </div>
                            </div>

                            <h3 class="stage-title">${acc.title}</h3>
                            <p class="stage-narrative">${acc.narrative}</p>

                            <!-- 4 Pilares -->
                            <div class="stage-amenities-row">
                                ${acc.amenities.map(a => `
                                <div class="stage-amenity-chip">
                                    ${a.icon}
                                    <span>${a.name}</span>
                                </div>`).join('')}
                            </div>

                            <!-- Trust Guarantee Strip -->
                            <div class="stage-trust-strip">
                                ${SVGS.check}
                                <span>Tarifa Directa Oficial · Confirmación Inmediata · ${acc.extra.replace('✓ ', '')}</span>
                            </div>

                            <!-- Footer Comercial & Botones -->
                            <div class="stage-actions-footer">
                                <div class="stage-price-box">
                                    <span class="stage-price-label">Tarifa Oficial Directa</span>
                                    <div class="stage-price-amount">
                                        <span class="price-val num-tabular">Desde ${acc.price}</span>
                                        <span class="price-curr">COP</span>
                                        <span class="price-unit">${acc.unit}</span>
                                    </div>
                                </div>

                                <div class="stage-buttons-cluster">
                                    <a href="${acc.bookingUrl}" class="btn-resort-primary" title="Reservar ${acc.title}">
                                        <span>Reservar Alojamiento</span>
                                        ${SVGS.arrowRight}
                                    </a>
                                    <a href="https://wa.me/573168251303?text=${encodeURIComponent(acc.whatsappText)}" target="_blank" rel="noopener noreferrer" class="btn-resort-whatsapp" title="Hablar con asesor concierge por WhatsApp">
                                        ${SVGS.whatsapp}
                                        <span>Asesor</span>
                                    </a>
                                    <a href="${acc.officialUrl}" target="_blank" rel="noopener noreferrer" class="link-resort-secondary" title="Sitio oficial">
                                        <span>Sitio Oficial</span>
                                        ${SVGS.external}
                                    </a>
                                </div>
                            </div>
                        </div>`).join('\n');

const railCardsHtml = ACCOMMODATIONS.map((acc, i) => `
                            <!-- Rail Item ${i + 1}: ${acc.title} -->
                            <div class="rail-card-item ${i === 0 ? 'active' : ''}" 
                                 id="rail-tab-${i}" 
                                 role="tab" 
                                 tabindex="0" 
                                 aria-selected="${i === 0 ? 'true' : 'false'}" 
                                 data-target-index="${i}">
                                <div class="rail-thumb-wrapper">
                                    <img src="${acc.thumbImg}" 
                                         alt="${acc.title}" 
                                         class="rail-thumb-img" 
                                         loading="lazy">
                                    <div class="rail-thumb-badge">★ ${acc.rating}</div>
                                </div>
                                <div class="rail-card-info">
                                    <span class="rail-item-kicker">${acc.partner.toUpperCase()}</span>
                                    <h4 class="rail-item-title">${acc.title}</h4>
                                    <span class="rail-item-meta">${acc.partnerLocation.split('·')[0].trim()} · Tarifa Directa</span>
                                    <div class="rail-item-price">Desde ${acc.price} COP</div>
                                </div>
                                <div class="rail-active-glow"></div>
                            </div>`).join('\n');

const cinematicHtml = `    <!-- Sección Alojamientos Oficiales Insignia (Cinematic Master Stage) -->
    <section id="aliados-showcase" class="aliados-section cinematic-resort-mode" aria-label="Alojamientos Insignia Oficiales del Lago Calima">
        <div class="container">
            <!-- Encabezado Editorial Centrado -->
            <div class="aliados-header-luxe">
                <span class="aliados-tagline">
                    ${SVGS.sparkle} ALOJAMIENTOS INSIGNIA OFICIALES · CALIMA DARIÉN &amp; YOTOCO
                </span>
                <h2 class="aliados-title-luxe">Los Grandes Alojamientos del Lago Calima</h2>
                <p class="aliados-subtitle-luxe">
                    Explora y reserva directamente en las suites bioclimáticas y domos flotantes más exclusivos del destino. Tarifa directa oficial garantizada, sin comisiones de intermediarios y atención personalizada.
                </p>
                <div class="aliados-header-trust-pills">
                    <span>✦ 4 Alojamientos Exclusivos</span>
                    <span class="trust-pill-dot">·</span>
                    <span>⭐ 4.96/5 Calificación Promedio</span>
                    <span class="trust-pill-dot">·</span>
                    <span>🛡️ Tarifa Directa Garantizada</span>
                </div>
            </div>

            <!-- Cinematic Master Stage Component -->
            <div class="cinematic-master-stage" id="sanctuaries-stage" data-active-index="0">
                
                <!-- Capas de Fotografía Inmersiva (Fondos con Crossfade) -->
                <div class="cinematic-backdrop-layer">
${backdropImagesHtml}
                    <div class="stage-scrim-overlay"></div>
                </div>

                <!-- Grilla Interactiva: Escenario a la Izquierda · Riel de Alojamientos a la Derecha -->
                <div class="cinematic-stage-grid">
                    
                    <!-- Panel Escenario Principal (Contenido Dinámico) -->
                    <div class="cinematic-showcase-content">
${slidePanesHtml}

                        <!-- Barra de Controles y Contador Inferior -->
                        <div class="stage-nav-controls">
                            <div class="stage-counter-display">
                                <span id="current-slide-num" class="active-num num-tabular">01</span>
                                <span class="counter-divider">/</span>
                                <span class="total-num num-tabular">04</span>
                            </div>
                            <div class="stage-arrow-btns">
                                <button type="button" class="stage-arrow-btn" id="btn-prev-sanctuary" aria-label="Alojamiento anterior">
                                    ${SVGS.arrowLeft}
                                </button>
                                <button type="button" class="stage-arrow-btn" id="btn-next-sanctuary" aria-label="Siguiente alojamiento">
                                    ${SVGS.arrowRight}
                                </button>
                            </div>
                        </div>

                    </div>


                    <!-- RIEL LATERAL INTERACTIVO (Right Vertical Rail con los 4 Alojamientos) -->
                    <aside class="cinematic-rail" aria-label="Lista de Alojamientos Oficiales">
                        <div class="rail-header">
                            <span class="rail-header-title">ALOJAMIENTOS DISPONIBLES</span>
                            <span class="rail-header-badge">4 DESTACADOS</span>
                        </div>

                        <div class="rail-items-stack" role="tablist">
${railCardsHtml}
                        </div>
                    </aside>

                </div>
            </div>

        </div>
    </section>`;

// Script interactivo actualizado para 4 slides
const cinematicJs = `
// --- Cinematic Master Stage Interactive Controller (Alojamientos Insignia) ---
function initCinematicStage() {
    const stage = document.getElementById('sanctuaries-stage');
    if (!stage) return;

    let currentIndex = 0;
    const totalSlides = 4;

    const bgImages = [
        document.getElementById('stage-bg-0'),
        document.getElementById('stage-bg-1'),
        document.getElementById('stage-bg-2'),
        document.getElementById('stage-bg-3')
    ];

    const slidePanes = [
        document.getElementById('slide-acc-0'),
        document.getElementById('slide-acc-1'),
        document.getElementById('slide-acc-2'),
        document.getElementById('slide-acc-3')
    ];

    const railItems = [
        document.getElementById('rail-tab-0'),
        document.getElementById('rail-tab-1'),
        document.getElementById('rail-tab-2'),
        document.getElementById('rail-tab-3')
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
                    // Asegurar visibilidad en scroll si aplica
                    item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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

// 1. Reemplazar en index.html
let indexContent = fs.readFileSync(indexPath, 'utf8');
const sectionRegex = /<!-- Sección (?:Aliados Oficiales Insignia|Alojamientos Oficiales Insignia)[\s\S]*?<\/section>/;

if (sectionRegex.test(indexContent)) {
    indexContent = indexContent.replace(sectionRegex, cinematicHtml);
    console.log('✓ index.html: Sección reemplazada con los 4 Alojamientos Oficiales.');
} else {
    console.error('✗ No se encontró la sección en index.html');
}

// Actualizar script interactivo en index.html
const existingScriptRegex = /<script>[\s\S]*?initCinematicStage[\s\S]*?<\/script>/;
if (existingScriptRegex.test(indexContent)) {
    indexContent = indexContent.replace(existingScriptRegex, `<script>${cinematicJs}</script>`);
    console.log('✓ index.html: Script interactivo actualizado para 4 alojamientos.');
} else {
    indexContent = indexContent.replace('</body>', `<script>${cinematicJs}</script>\n</body>`);
}

// Cache buster
indexContent = indexContent.replace(/styles\.css\?v=[0-9.]+/, 'styles.css?v=6.0');
console.log('✓ index.html: Cache buster actualizado a styles.css?v=6.0');

fs.writeFileSync(indexPath, indexContent, 'utf8');

// 2. Ajustes CSS en styles.css para que el riel de 4 elementos tenga proporciones perfectas
let cssContent = fs.readFileSync(cssPath, 'utf8');

// Asegurar que el riel tenga scroll suave y altura perfecta
const railAdjustCss = `
.cinematic-rail {
    padding: 24px 22px;
    background: rgba(4, 12, 8, 0.78);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-left: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    max-height: 640px;
    overflow-y: auto;
}

.cinematic-rail::-webkit-scrollbar {
    width: 4px;
}

.cinematic-rail::-webkit-scrollbar-thumb {
    background: rgba(223, 161, 53, 0.3);
    border-radius: 4px;
}

.rail-items-stack {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.rail-card-item {
    position: relative;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 10px 14px;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    cursor: pointer;
    transition: all 0.22s cubic-bezier(0.2, 0, 0, 1);
    overflow: hidden;
}

.rail-thumb-wrapper {
    position: relative;
    width: 74px;
    height: 64px;
    border-radius: 9px;
    overflow: hidden;
    flex-shrink: 0;
    border: 1px solid rgba(255, 255, 255, 0.12);
}

.rail-item-title {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: 0.95rem;
    font-weight: 800;
    color: #ffffff;
    margin: 0 0 2px 0;
    line-height: 1.2;
}

.rail-item-meta {
    font-size: 0.7rem;
    color: #94a3b8;
    margin-bottom: 3px;
}

.rail-item-price {
    font-size: 0.76rem;
    font-weight: 700;
    color: #34d399;
}
`;

// Reemplazar reglas del rail en styles.css si existen
if (cssContent.includes('.cinematic-rail {')) {
    const railRegex = /\.cinematic-rail \{[\s\S]*?\.rail-item-price \{[\s\S]*?\}/;
    cssContent = cssContent.replace(railRegex, railAdjustCss.trim());
    console.log('✓ styles.css: Dimensiones y padding del riel de 4 alojamientos perfeccionados.');
} else {
    cssContent += '\n' + railAdjustCss;
}

fs.writeFileSync(cssPath, cssContent, 'utf8');

console.log('=== ¡Listo! Ahora el riel muestra los 4 Alojamientos Oficiales llenando el espacio con precisión matemática. ===');
