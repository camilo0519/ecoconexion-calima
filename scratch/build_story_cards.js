const fs = require('fs');
const path = require('path');

console.log('=== Construyendo las 5 Vertical Story Cards de Alojamientos ===');

const indexPath = path.join(__dirname, '..', 'index.html');
const cssPath = path.join(__dirname, '..', 'assets', 'css', 'styles.css');

const SVGS = {
  sparkle: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>`,
  arrowRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`
};

const CATEGORIES = [
  {
    num: '01',
    badge: 'PAREJAS',
    badgeClass: 'badge-gold',
    kicker: 'DOMOS & JACUZZI',
    title: 'GLAMPING',
    img: 'assets/partners/mystic-paradise/mystic-domo-celestial.webp',
    alt: 'Glamping de Lujo con Jacuzzi frente al Lago Calima',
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
                            <span class="story-arrow-icon">${SVGS.arrowRight}</span>
                        </div>
                    </div>
                </a>`).join('\n');

const storiesSectionHtml = `    <!-- Sección Categorías de Alojamiento (Vertical Story Cards Luxe) -->
    <section id="alojamientos-showcase" class="stories-showcase-section" aria-label="Categorías de Hospedaje en Lago Calima">
        <div class="container">
            <!-- Encabezado Editorial Centrado -->
            <div class="stories-header-luxe">
                <span class="stories-tagline">
                    ${SVGS.sparkle} ELIGE TU EXPERIENCIA · LAGO CALIMA
                </span>
                <h2 class="stories-title-luxe">Grandes Santuarios &amp; Alojamientos</h2>
                <p class="stories-subtitle-luxe">
                    Descubre el refugio perfecto para tu viaje. Desde domos geodésicos flotantes sobre el agua hasta cabañas de bosque, fincas privadas y hoteles boutique de clase mundial.
                </p>
                <div class="stories-header-trust-pills">
                    <span>✦ 5 Formas de Vivir el Lago</span>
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

            <!-- Micro-hint móvil para indicar scroll -->
            <div class="stories-mobile-hint" aria-hidden="true">
                <span>Desliza para explorar categorías →</span>
            </div>
        </div>
    </section>`;

// CSS Maestro para las Story Cards
const storiesCss = `/* ───────────────────────────────────────────────────────────────
   PORTAL DE ALOJAMIENTOS: 5 VERTICAL STORY CARDS (LUXE EDITION)
   Skills: better-ui · better-colors · better-typography · CRO
─────────────────────────────────────────────────────────────── */
.stories-showcase-section {
    padding: 105px 0 125px;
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

/* Encabezado Editorial */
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

/* ───────────────────────────────────────────────────────────────
   GRILLA DE LAS 5 VERTICAL STORY CARDS (better-ui)
─────────────────────────────────────────────────────────────── */
.stories-cards-grid {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 18px;
    max-width: 1400px;
    margin: 0 auto;
}

/* Tarjeta Vertical Individual */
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

/* Multimedia y Scrim */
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

/* Scrim Gradient Cinematográfico: Legibilidad perfecta arriba y abajo (better-colors) */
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

/* Barra Superior: Número e Insignia */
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

/* Contenido Inferior: Kicker, Título y Flecha */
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

/* ───────────────────────────────────────────────────────────────
   RESPONSIVIDAD Y ERGONOMÍA (Mobile-First Touch Snap)
─────────────────────────────────────────────────────────────── */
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
    /* Touch Carousel con Scroll Snap ergonómico para móviles */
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
`;

// 1. Reemplazar la sección en index.html
let indexContent = fs.readFileSync(indexPath, 'utf8');

const sectionRegex = /<!--\s*Sección[\s\S]*?id="aliados-showcase"[\s\S]*?<\/section>/;

if (sectionRegex.test(indexContent)) {
    indexContent = indexContent.replace(sectionRegex, storiesSectionHtml.trim());
    console.log('✓ index.html: Sección reemplazada exitosamente por las 5 Vertical Story Cards.');
} else {
    // Buscar selector directo
    const directRegex = /<section id="aliados-showcase"[\s\S]*?<\/section>/;
    if (directRegex.test(indexContent)) {
        indexContent = indexContent.replace(directRegex, storiesSectionHtml.trim());
        console.log('✓ index.html: Sección reemplazada mediante ID.');
    } else {
        console.error('✗ No se encontró la sección en index.html');
    }
}

// Bump cache buster
indexContent = indexContent.replace(/styles\.css\?v=[0-9.]+/, 'styles.css?v=8.0');
console.log('✓ index.html: Cache buster actualizado a styles.css?v=8.0');

fs.writeFileSync(indexPath, indexContent, 'utf8');

// 2. Actualizar styles.css
let cssContent = fs.readFileSync(cssPath, 'utf8');
const oldCssBlockRegex = /\/\* ───+\s+SHOWCASE DE GRANDES SANTUARIOS \(#aliados-showcase\)[\s\S]*?@media \(max-width: 640px\) \{[\s\S]*?\}\s*\}/;

if (oldCssBlockRegex.test(cssContent)) {
    cssContent = cssContent.replace(oldCssBlockRegex, storiesCss.trim());
    console.log('✓ styles.css: Bloque CSS reemplazado con Vertical Story Cards.');
} else {
    const fallbackRegex = /\.aliados-section\.cinematic-resort-mode[\s\S]*?@media \(max-width: 640px\) \{[\s\S]*?\}\s*\}/;
    if (fallbackRegex.test(cssContent)) {
        cssContent = cssContent.replace(fallbackRegex, storiesCss.trim());
        console.log('✓ styles.css: Bloque CSS reemplazado por selector alternativo.');
    } else {
        cssContent += '\n' + storiesCss;
    }
}

fs.writeFileSync(cssPath, cssContent, 'utf8');

console.log('=== ¡Listo! Las 5 Vertical Story Cards están completamente integradas con las skills. ===');
