const fs = require('fs');
const path = require('path');

console.log('=== Rediseñando #modos-viaje con Estética Editorial Luxe (Pinterest / Airbnb Luxe) ===');

const indexPath = path.join(__dirname, '..', 'index.html');
const cssPath = path.join(__dirname, '..', 'assets', 'css', 'styles.css');

// SVGs minimalistas de lujo (sin emojis)
const SVGS = {
  heart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  users: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  compass: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  paw: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><circle cx="12" cy="4.5" r="2.5"/><circle cx="6" cy="8.5" r="2"/><circle cx="18" cy="8.5" r="2"/><path d="M7 15c0-2.5 2-4 5-4s5 1.5 5 4c0 3-2.5 4.5-5 4.5S7 18 7 15Z"/></svg>`,
  sparkle: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>`,
  star: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`
};

// Datos curados de las 3 tarjetas por cada modo
const MODES_DATA = {
  romance: [
    {
      kicker: 'GLAMPING DOMOS · PAREJAS',
      title: 'Domo Celestial & Jacuzzi Privado',
      badge: 'TOP ROMANCE',
      rating: '4.98',
      reviews: '92',
      img: 'assets/partners/mystic-paradise/mystic-romance.webp',
      perks: ['Jacuzzi 38°C', 'Fogatero Bajo Estrellas', 'Desayuno Campestre'],
      price: '$380.000',
      unit: 'COP / noche pareja',
      url: 'booking.html?product=glamping-mystic-paradise-vip'
    },
    {
      kicker: 'HOTEL BOUTIQUE · YOTOCO',
      title: 'Suite Bioclimática & Spa Holístico',
      badge: 'BIENESTAR',
      rating: '4.97',
      reviews: '84',
      img: 'assets/partners/la-huerta/la-huerta-suite.jpg',
      perks: ['Baño de Bosque', 'Spa Climatizado', 'Cocina de Huerta'],
      price: '$320.000',
      unit: 'COP / noche pareja',
      url: 'booking.html?product=hotel-la-huerta-suite-organica'
    },
    {
      kicker: 'NAVEGACIÓN PRIVADA · LAGO CALIMA',
      title: 'Atardecer Dorado en Pontón Privado',
      badge: 'ATARDECER',
      rating: '4.99',
      reviews: '110',
      img: 'uploads/img_1787589328_7092.webp',
      perks: ['Copa de Vino', 'Música Chillout', 'Paseo 2 Horas'],
      price: '$280.000',
      unit: 'COP / pareja',
      url: 'booking.html?product=pasadia-paraiso-lago-calima'
    }
  ],
  familia: [
    {
      kicker: 'CABAÑA CAMPESTRE · HASTA 10 PERS',
      title: 'Chalet de Bosque con Piscina & BBQ',
      badge: 'TOP FAMILIAS',
      rating: '4.96',
      reviews: '76',
      img: 'assets/partners/la-huerta/la-huerta-cabana.jpg',
      perks: ['Piscina Privada', 'Asador BBQ', 'Zonas Verdes Cercadas'],
      price: '$450.000',
      unit: 'COP / noche',
      url: 'alojamientos.html?subfilter=cabana'
    },
    {
      kicker: 'PASADÍA COMPLETO · TODAS LAS EDADES',
      title: 'Pasadía Campestre & Pontón Techado',
      badge: 'SEGURO Y TRANQUILO',
      rating: '4.97',
      reviews: '94',
      img: 'uploads/img_1788529009_2435.webp',
      perks: ['Pontón Estable', 'Almuerzo Campestre', 'Póliza Médica Incluida'],
      price: '$97.000',
      unit: 'COP / persona',
      url: 'booking.html?product=pasadia-paraiso-lago-calima'
    },
    {
      kicker: 'ECOTURISMO FAMILIAR · SUAVE',
      title: 'Sendero de Bosque & Baños de Río',
      badge: 'NATURALEZA',
      rating: '4.95',
      reviews: '62',
      img: 'uploads/img_1788529641_6406.webp',
      perks: ['Caminata Suave', 'Pozas de Agua Cristalina', 'Guía Nativo Certificado'],
      price: '$75.000',
      unit: 'COP / persona',
      url: 'pasadias.html'
    }
  ],
  aventura: [
    {
      kicker: 'CAÑONISMO & MONTAÑA · ALTA INTENSIDAD',
      title: 'Expedición 12 Cascadas del Duende',
      badge: 'TOP ADRENALINA',
      rating: '5.0',
      reviews: '128',
      img: 'uploads/img_1788529641_6406.webp',
      perks: ['12 Caídas de Agua', 'Saltos a Pozas', 'Seguro de Rescate'],
      price: '$140.000',
      unit: 'COP / persona',
      url: 'booking.html?product=paquete-12-cascadas-del-duende'
    },
    {
      kicker: 'DEPORTES NÁUTICOS · VELOCIDAD',
      title: 'Jetski & Motos Acuáticas de Potencia',
      badge: 'VELOCIDAD AGUA',
      rating: '4.98',
      reviews: '85',
      img: 'assets/partners/mystic-paradise/mystic-jetski.jpg',
      perks: ['Motos Yamaha 1100cc', 'Chaleco Salvavidas Pro', 'Monitor de Seguridad'],
      price: '$120.000',
      unit: 'COP / turno',
      url: 'aventura.html'
    },
    {
      kicker: 'TROCHA OFF-ROAD · 4X4',
      title: 'Tour en Cuatrimoto al Cañón del Río',
      badge: 'BARRO & SELVA',
      rating: '4.96',
      reviews: '92',
      img: 'uploads/img_1788528783_7003.webp',
      perks: ['1 Hora por Montaña', 'Cruce de Ríos', 'Equipamiento Pro'],
      price: '$220.000',
      unit: 'COP / moto',
      url: 'aventura.html'
    }
  ],
  pets: [
    {
      kicker: 'CABAÑA CAMPESTRE · 100% PET FRIENDLY',
      title: 'Cabaña del Bosque con Pradera Cercada',
      badge: 'AMIGOS 4 PATAS',
      rating: '4.97',
      reviews: '58',
      img: 'assets/partners/la-huerta/la-huerta-forest.jpg',
      perks: ['Cerca Perimetral', 'Pradera para Correr', 'Acceso al Río'],
      price: '$260.000',
      unit: 'COP / noche',
      url: 'alojamientos.html?subfilter=cabana'
    },
    {
      kicker: 'CAMPING NATURAL · FRENTE AL LAGO',
      title: 'Glamping & Fogatero Libre para Mascotas',
      badge: 'ESPACIO LIBRE',
      rating: '4.95',
      reviews: '46',
      img: 'assets/partners/mystic-paradise/mystic-camping.jpg',
      perks: ['Sin Límite de Tamaño', 'Zona de Fogata', 'Orilla de Lago Calma'],
      price: '$190.000',
      unit: 'COP / noche',
      url: 'alojamientos.html?subfilter=camping'
    },
    {
      kicker: 'SENDERISMO CANINO · AGUA FRESCA',
      title: 'Caminata Ribereña con Tu Perro',
      badge: 'AIRE PURO',
      rating: '4.98',
      reviews: '41',
      img: 'uploads/img_1788530579_7563.webp',
      perks: ['Pozos para Nadar', 'Senderos Sombreados', 'Guía Amigo de Perros'],
      price: '$65.000',
      unit: 'COP / persona',
      url: 'pasadias.html'
    }
  ]
};

function renderCard(item) {
  const perksHtml = item.perks.map(p => `<span class="style-card-pill">${p}</span>`).join('');
  return `
                <!-- Card -->
                <a href="${item.url}" class="style-showcase-card" aria-label="${item.title}">
                    <div class="style-card-media">
                        <img src="${item.img}" alt="${item.title}" class="style-card-img" loading="lazy">
                        <div class="style-card-scrim"></div>
                        <div class="style-card-top-bar">
                            <span class="style-tag-badge">${item.badge}</span>
                            <div class="style-rating-badge">
                                <span class="style-star-icon">${SVGS.star}</span>
                                <strong class="num-tabular">${item.rating}</strong>
                                <span class="style-reviews-count">(${item.reviews})</span>
                            </div>
                        </div>
                    </div>
                    <div class="style-card-body">
                        <span class="style-card-kicker">${item.kicker}</span>
                        <h3 class="style-card-title">${item.title}</h3>
                        <div class="style-card-perks-row">
                            ${perksHtml}
                        </div>
                        <div class="style-card-footer">
                            <div class="style-price-group">
                                <span class="style-price-lbl">Desde</span>
                                <div class="style-price-digits">
                                    <strong class="style-price-val num-tabular">${item.price}</strong>
                                    <span class="style-price-unit">${item.unit}</span>
                                </div>
                            </div>
                            <span class="style-card-cta-btn" aria-hidden="true">
                                ${SVGS.arrowRight}
                            </span>
                        </div>
                    </div>
                </a>`;
}

function renderPanel(modeKey, isActive) {
  const items = MODES_DATA[modeKey];
  const cards = items.map(renderCard).join('\n');
  return `
            <!-- Panel: ${modeKey} -->
            <div class="style-showcase-panel ${isActive ? 'active' : ''}" id="panel-${modeKey}" role="tabpanel">
                <div class="style-cards-grid">
${cards}
                </div>
            </div>`;
}

const newAudienceHtml = `    <!-- Sección 4: Estilos de Viaje (Pinterest / Airbnb Luxe Editorial Showcase) -->
    <section id="modos-viaje" class="style-showcase-section" aria-label="Planes según tu estilo de viaje">
        <div class="container">
            <!-- Encabezado Editorial -->
            <div class="style-header-luxe">
                <span class="style-tagline">
                    ${SVGS.sparkle} EXPERIENCIAS CURADAS · LAGO CALIMA
                </span>
                <h2 class="style-title-luxe">¿Cuál es Tu Estilo de Viaje?</h2>
                <p class="style-subtitle-luxe">
                    Diseñamos cada momento según con quién viajas: escapadas románticas para parejas, aventuras seguras para familias o expediciones llenas de adrenalina.
                </p>
            </div>

            <!-- Barra de Pestañas de Alta Gama (Con iconos SVG elegantes, sin emojis) -->
            <div class="style-tabs-pill-bar" role="tablist">
                <button type="button" class="style-tab-pill-btn active" role="tab" aria-selected="true" data-mode="romance">
                    <span class="tab-pill-icon">${SVGS.heart}</span>
                    <span class="tab-pill-name">Parejas &amp; Romance</span>
                </button>
                <button type="button" class="style-tab-pill-btn" role="tab" aria-selected="false" data-mode="familia">
                    <span class="tab-pill-icon">${SVGS.users}</span>
                    <span class="tab-pill-name">Familias &amp; Niños</span>
                </button>
                <button type="button" class="style-tab-pill-btn" role="tab" aria-selected="false" data-mode="aventura">
                    <span class="tab-pill-icon">${SVGS.compass}</span>
                    <span class="tab-pill-name">Aventura &amp; Amigos</span>
                </button>
                <button type="button" class="style-tab-pill-btn" role="tab" aria-selected="false" data-mode="pets">
                    <span class="tab-pill-icon">${SVGS.paw}</span>
                    <span class="tab-pill-name">100% Pet Friendly</span>
                </button>
            </div>

            <!-- Grillas Dinámicas por Estilo -->
            <div class="style-panels-container">
${renderPanel('romance', true)}
${renderPanel('familia', false)}
${renderPanel('aventura', false)}
${renderPanel('pets', false)}
            </div>

        </div>
    </section>`;

// CSS Renovado con estándares Better-UI, Better-Colors y Better-Typography
const newAudienceCss = `
/* ───────────────────────────────────────────────────────────────
   SECCIÓN: ESTILOS DE VIAJE (EDITORIAL LUXE SHOWCASE)
   Skills: better-ui · better-colors · better-typography · CRO
─────────────────────────────────────────────────────────────── */
.style-showcase-section {
    padding: 105px 0 115px;
    background: radial-gradient(circle at 50% 0%, rgba(14, 40, 24, 0.45) 0%, rgba(4, 11, 7, 0.98) 75%, #020704 100%);
    position: relative;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    overflow: hidden;
}

.style-header-luxe {
    text-align: center;
    max-width: 860px;
    margin: 0 auto 46px;
    padding: 0 20px;
}

.style-tagline {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 16px;
    border-radius: 999px;
    background: rgba(223, 161, 53, 0.1);
    border: 1px solid rgba(223, 161, 53, 0.3);
    color: #f7d58b;
    font-size: 0.74rem;
    font-weight: 800;
    letter-spacing: 1.8px;
    text-transform: uppercase;
    margin-bottom: 14px;
    backdrop-filter: blur(8px);
}

.style-title-luxe {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: clamp(2.1rem, 3.6vw, 3rem);
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.03em;
    line-height: 1.15;
    margin: 0 0 14px 0;
    text-wrap: balance;
}

.style-subtitle-luxe {
    font-size: 1.02rem;
    color: rgba(255, 255, 255, 0.82);
    line-height: 1.6;
    max-width: 65ch;
    margin: 0 auto;
    text-wrap: pretty;
}

/* Barra de Pestañas Elegante (Sin emojis) */
.style-tabs-pill-bar {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 44px;
    padding: 0 16px;
}

.style-tab-pill-btn {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 11px 22px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.8);
    font-family: inherit;
    font-size: 0.92rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 180ms cubic-bezier(0.2, 0, 0, 1);
    outline: none;
}

.tab-pill-icon {
    display: flex;
    align-items: center;
    color: var(--accent-gold, #dfa135);
    transition: transform 0.2s ease;
}

.style-tab-pill-btn:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #ffffff;
    border-color: rgba(223, 161, 53, 0.35);
    transform: translateY(-2px);
}

.style-tab-pill-btn:hover .tab-pill-icon {
    transform: scale(1.1);
}

.style-tab-pill-btn.active {
    background: rgba(223, 161, 53, 0.16);
    border-color: rgba(223, 161, 53, 0.6);
    color: #ffffff;
    box-shadow: 0 4px 20px rgba(223, 161, 53, 0.22);
}

.style-tab-pill-btn.active .tab-pill-icon {
    color: #f7d58b;
}

/* Paneles y Grilla de 3 Tarjetas */
.style-showcase-panel {
    display: none;
    animation: fadeInStylePanel 240ms cubic-bezier(0.16, 1, 0.3, 1);
}

.style-showcase-panel.active {
    display: block;
}

@keyframes fadeInStylePanel {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
}

.style-cards-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 26px;
    max-width: 1260px;
    margin: 0 auto;
    padding: 0 20px;
}

/* Tarjeta Editorial de Alta Gama */
.style-showcase-card {
    position: relative;
    border-radius: 22px;
    overflow: hidden;
    background: rgba(10, 26, 17, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    flex-direction: column;
    text-decoration: none;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
    transition: transform 0.28s cubic-bezier(0.2, 0, 0, 1), border-color 0.25s ease, box-shadow 0.28s ease;
}

.style-showcase-card:hover {
    transform: translateY(-7px);
    border-color: rgba(223, 161, 53, 0.45);
    box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5), 0 0 24px rgba(223, 161, 53, 0.12);
}

.style-showcase-card:active {
    transform: scale(0.98);
}

.style-card-media {
    position: relative;
    height: 250px;
    width: 100%;
    overflow: hidden;
}

.style-card-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.45s ease;
}

.style-showcase-card:hover .style-card-img {
    transform: scale(1.06);
}

.style-card-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(3, 8, 5, 0.25) 0%, rgba(3, 8, 5, 0) 45%, rgba(10, 26, 17, 0.95) 100%);
    pointer-events: none;
}

.style-card-top-bar {
    position: absolute;
    top: 14px;
    left: 14px;
    right: 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 2;
}

.style-tag-badge {
    padding: 5px 12px;
    background: rgba(10, 26, 17, 0.8);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(223, 161, 53, 0.35);
    border-radius: 999px;
    color: #f7d58b;
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.8px;
    text-transform: uppercase;
}

.style-rating-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    background: rgba(0, 0, 0, 0.65);
    backdrop-filter: blur(8px);
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #ffffff;
    font-size: 0.76rem;
}

.style-star-icon {
    color: #fbbf24;
    display: flex;
    align-items: center;
}

.style-reviews-count {
    color: rgba(255, 255, 255, 0.6);
    font-size: 0.72rem;
}

.style-card-body {
    padding: 20px 22px 24px;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
}

.style-card-kicker {
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 1.4px;
    color: var(--accent-gold, #dfa135);
    text-transform: uppercase;
    margin-bottom: 6px;
    display: block;
}

.style-card-title {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: 1.25rem;
    font-weight: 800;
    color: #ffffff;
    line-height: 1.25;
    margin: 0 0 14px 0;
    letter-spacing: -0.3px;
}

.style-card-perks-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 20px;
}

.style-card-pill {
    font-size: 0.74rem;
    color: #d1fae5;
    background: rgba(52, 211, 153, 0.08);
    border: 1px solid rgba(52, 211, 153, 0.2);
    padding: 4px 10px;
    border-radius: 8px;
    font-weight: 600;
}

.style-card-footer {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 12px;
    margin-top: auto;
    padding-top: 16px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.style-price-group {
    display: flex;
    flex-direction: column;
}

.style-price-lbl {
    font-size: 0.72rem;
    color: rgba(255, 255, 255, 0.6);
}

.style-price-digits {
    display: flex;
    align-items: baseline;
    gap: 5px;
    flex-wrap: wrap;
}

.style-price-val {
    font-size: 1.35rem;
    font-weight: 800;
    color: var(--accent-gold, #dfa135);
    line-height: 1.1;
}

.style-price-unit {
    font-size: 0.74rem;
    color: rgba(255, 255, 255, 0.65);
}

.style-card-cta-btn {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: var(--accent-gold, #dfa135);
    color: #05130b;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    box-shadow: 0 4px 12px rgba(223, 161, 53, 0.35);
    transition: transform 0.2s ease, background 0.2s ease;
}

.style-showcase-card:hover .style-card-cta-btn {
    transform: translateX(3px) scale(1.08);
    background: #f7d58b;
}

@media (max-width: 960px) {
    .style-cards-grid {
        grid-template-columns: 1fr;
        max-width: 520px;
    }
}
`;

// 1. Reemplazar la sección en index.html
let html = fs.readFileSync(indexPath, 'utf8');

const oldSectionRegex = /<!--\s*Sección 4: Modos de Viaje[\s\S]*?<section id="modos-viaje"[\s\S]*?<\/section>/;

if (oldSectionRegex.test(html)) {
    html = html.replace(oldSectionRegex, newAudienceHtml.trim());
    console.log('✓ index.html: Sección #modos-viaje reemplazada por la grilla editorial de 3 tarjetas.');
} else {
    console.error('No se encontró la sección #modos-viaje en index.html');
}

// 2. Actualizar controlador JS de tabs en index.html
const oldTabJsRegex = /const tabBtns = document\.querySelectorAll\('\.audience-tab-btn'\);[\s\S]*?const panels = document\.querySelectorAll\('\.audience-panel'\);[\s\S]*?tabBtns\.forEach[\s\S]*?\}\);\s*\}\);/;

const newTabJs = `const tabBtns = document.querySelectorAll('.style-tab-pill-btn');
    const panels = document.querySelectorAll('.style-showcase-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.getAttribute('data-mode');
            
            tabBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            panels.forEach(p => {
                if (p.id === 'panel-' + mode) {
                    p.classList.add('active');
                } else {
                    p.classList.remove('active');
                }
            });
        });
    });`;

if (oldTabJsRegex.test(html)) {
    html = html.replace(oldTabJsRegex, newTabJs);
    console.log('✓ index.html: Controlador JS actualizado con las nuevas clases de tabs.');
}

// 3. Incrementar cache buster a v=10.1
html = html.replace(/styles\.css\?v=[0-9.]+/, 'styles.css?v=10.1');

fs.writeFileSync(indexPath, html, 'utf8');

// 4. Reemplazar CSS en styles.css
let css = fs.readFileSync(cssPath, 'utf8');

const oldCssRegex = /\/\* ───+\s+2\. MODOS DE VIAJE POR AUDIENCIA[\s\S]*?@media \(max-width: 900px\) \{[\s\S]*?\.audience-panel-media \{[\s\S]*?\}\s*\}/;

if (oldCssRegex.test(css)) {
    css = css.replace(oldCssRegex, newAudienceCss.trim());
    console.log('✓ styles.css: CSS viejo de modos de viaje reemplazado con el diseño editorial de 3 tarjetas.');
} else {
    css += '\n' + newAudienceCss.trim();
    console.log('✓ styles.css: CSS nuevo añadido.');
}

fs.writeFileSync(cssPath, css, 'utf8');
console.log('=== ¡Listo! Sección rediseñada al estilo Pinterest / Airbnb Luxe. styles.css?v=10.1 ===');
