const fs = require('fs');

console.log('=== Reemplazando #servicios por las 5 Story Cards con Pasadías, Paquetes y Hospedaje ===');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Nueva sección de 5 Story Cards unificadas
const unifiedStoriesHtml = `    <!-- Sección: Portal de Experiencias y Estadías (5 Vertical Story Cards Luxe) -->
    <section id="explora-categorias" class="stories-showcase-section" aria-label="Categorías Principales de Turismo en Lago Calima">
        <div class="container">
            <!-- Encabezado Editorial -->
            <div class="stories-header-luxe">
                <span class="stories-tagline">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg> EXPLORA POR TIPO DE VIVENCIA · LAGO CALIMA
                </span>
                <h2 class="stories-title-luxe">Elige Tu Próxima Aventura</h2>
                <p class="stories-subtitle-luxe">
                    Desde pasadías inolvidables en cascadas sagradas y paquetes todo incluido, hasta escapadas románticas en glamping, cabañas de madera y hoteles boutique.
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

                <!-- Card 01: PASADÍAS -->
                <a href="pasadias.html" class="story-category-card" aria-label="Explorar PASADÍAS en Lago Calima">
                    <div class="story-card-media">
                        <img src="uploads/img_1788529641_6406.webp" 
                             alt="Pasadías a cascadas y deportes en Lago Calima" 
                             class="story-card-img" 
                             loading="lazy">
                        <div class="story-card-scrim"></div>
                    </div>
                    <div class="story-card-top">
                        <span class="story-num-pill">01</span>
                        <span class="story-tag-pill badge-gold">DÍA DE SOL</span>
                    </div>
                    <div class="story-card-bottom">
                        <span class="story-card-kicker">CASCADAS &amp; LAGO</span>
                        <h3 class="story-card-title">PASADÍAS</h3>
                        <div class="story-card-arrow-box">
                            <span class="story-arrow-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
                        </div>
                    </div>
                </a>

                <!-- Card 02: PAQUETES -->
                <a href="paquetes.html" class="story-category-card" aria-label="Explorar PAQUETES en Lago Calima">
                    <div class="story-card-media">
                        <img src="uploads/img_1787589328_7092.webp" 
                             alt="Paquetes turísticos con todo incluido en Lago Calima" 
                             class="story-card-img" 
                             loading="lazy">
                        <div class="story-card-scrim"></div>
                    </div>
                    <div class="story-card-top">
                        <span class="story-num-pill">02</span>
                        <span class="story-tag-pill badge-cyan">TODO INCLUIDO</span>
                    </div>
                    <div class="story-card-bottom">
                        <span class="story-card-kicker">2+ NOCHES · VIVENCIA</span>
                        <h3 class="story-card-title">PAQUETES</h3>
                        <div class="story-card-arrow-box">
                            <span class="story-arrow-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
                        </div>
                    </div>
                </a>

                <!-- Card 03: GLAMPING -->
                <a href="alojamientos.html?subfilter=glamping" class="story-category-card" aria-label="Explorar GLAMPING en Lago Calima">
                    <div class="story-card-media">
                        <img src="assets/partners/mystic-paradise/mystic-domo-celestial.webp" 
                             alt="Glamping con Jacuzzi frente al Lago Calima" 
                             class="story-card-img" 
                             loading="lazy">
                        <div class="story-card-scrim"></div>
                    </div>
                    <div class="story-card-top">
                        <span class="story-num-pill">03</span>
                        <span class="story-tag-pill badge-gold">PAREJAS</span>
                    </div>
                    <div class="story-card-bottom">
                        <span class="story-card-kicker">DOMOS &amp; JACUZZI</span>
                        <h3 class="story-card-title">GLAMPING</h3>
                        <div class="story-card-arrow-box">
                            <span class="story-arrow-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
                        </div>
                    </div>
                </a>

                <!-- Card 04: CABAÑAS -->
                <a href="alojamientos.html?subfilter=cabana" class="story-category-card" aria-label="Explorar CABAÑAS en Lago Calima">
                    <div class="story-card-media">
                        <img src="assets/partners/la-huerta/la-huerta-cabana.jpg" 
                             alt="Cabañas Campestres en Madera y Piedra" 
                             class="story-card-img" 
                             loading="lazy">
                        <div class="story-card-scrim"></div>
                    </div>
                    <div class="story-card-top">
                        <span class="story-num-pill">04</span>
                        <span class="story-tag-pill badge-teal">VISTA LAGO</span>
                    </div>
                    <div class="story-card-bottom">
                        <span class="story-card-kicker">MADERA &amp; BOSQUE</span>
                        <h3 class="story-card-title">CABAÑAS</h3>
                        <div class="story-card-arrow-box">
                            <span class="story-arrow-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
                        </div>
                    </div>
                </a>

                <!-- Card 05: HOTELES -->
                <a href="alojamientos.html?subfilter=hotel" class="story-category-card" aria-label="Explorar HOTELES en Lago Calima">
                    <div class="story-card-media">
                        <img src="assets/partners/la-huerta/la-huerta-suite.jpg" 
                             alt="Hoteles Boutique y Suites de Alta Gama" 
                             class="story-card-img" 
                             loading="lazy">
                        <div class="story-card-scrim"></div>
                    </div>
                    <div class="story-card-top">
                        <span class="story-num-pill">05</span>
                        <span class="story-tag-pill badge-emerald">CONFORT TOTAL</span>
                    </div>
                    <div class="story-card-bottom">
                        <span class="story-card-kicker">SUITES &amp; BUFFET</span>
                        <h3 class="story-card-title">HOTELES</h3>
                        <div class="story-card-arrow-box">
                            <span class="story-arrow-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
                        </div>
                    </div>
                </a>

            </div>

            <div class="stories-mobile-hint" aria-hidden="true">
                <span>Desliza para explorar categorías →</span>
            </div>
        </div>
    </section>`;

// A. Reemplazar sección vieja de 3 tarjetas cuadradas (#servicios) por la nueva de 5 Story Cards
const serviciosRegex = /<!--\s*Sección Categorías Principales \(Servicios\)\s*-->[\s\S]*?<section id="servicios"[\s\S]*?<\/section>/;

if (serviciosRegex.test(html)) {
    html = html.replace(serviciosRegex, unifiedStoriesHtml.trim());
    console.log('✓ #servicios reemplazado por la nueva sección de 5 Story Cards.');
} else {
    console.error('No se pudo encontrar la sección #servicios');
    process.exit(1);
}

// B. Eliminar la sección previa redundante de categorías de alojamiento (#categorias-alojamiento)
const categoriasAlojamientoRegex = /<!--\s*Sección 1: Categorías de Alojamiento[\s\S]*?<section id="categorias-alojamiento"[\s\S]*?<\/section>\s*/;

if (categoriasAlojamientoRegex.test(html)) {
    html = html.replace(categoriasAlojamientoRegex, '');
    console.log('✓ Sección redundante #categorias-alojamiento removida limpiamente.');
} else {
    console.log('ℹ #categorias-alojamiento no requirió remoción o ya no existía.');
}

// C. Incrementar cache buster
html = html.replace(/styles\.css\?v=[0-9.]+/, 'styles.css?v=9.2');

fs.writeFileSync('index.html', html, 'utf8');
console.log('=== Actualización completada con éxito. styles.css?v=9.2 ===');
