const fs = require('fs');

const SVGS = {
  car: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dfa135" stroke-width="2.2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9C2.1 11.1 2 11.5 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`,
  plane: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dfa135" stroke-width="2.2"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>`,
  sparkle: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>`,
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`
};

const howToArriveHtml = `    <!-- Sección 9: Guía Logística (Cómo Llegar al Lago Calima) -->
    <section id="como-llegar" class="how-to-arrive-section" aria-label="Cómo Llegar al Lago Calima">
        <div class="container">
            <div class="arrive-header-luxe">
                <span class="arrive-tagline">
                    ${SVGS.sparkle} UBICACIÓN &amp; RUTAS DE ACCESO
                </span>
                <h2 class="arrive-title-luxe">¿Cómo Llegar al Lago Calima?</h2>
                <p class="arrive-subtitle-luxe">
                    Situado en el corazón del Valle del Cauca, a solo minutos de las principales vías nacionales pavimentadas.
                </p>
            </div>

            <div class="arrive-routes-grid">
                <!-- Ruta 1: Desde Cali -->
                <div class="arrive-route-card">
                    <div class="route-card-header">
                        <div class="route-icon-box">${SVGS.car}</div>
                        <div class="route-title-group">
                            <span class="route-kicker">RUTA PRINCIPAL</span>
                            <h4 class="route-city">Desde Cali</h4>
                        </div>
                    </div>
                    <div class="route-stats-row">
                        <span class="route-stat-item"><strong>92 km</strong> de distancia</span>
                        <span class="stat-dot">·</span>
                        <span class="route-stat-item"><strong>1h 45 min</strong> aprox.</span>
                    </div>
                    <p class="route-instructions">
                        Toma la vía Buga - Media Canoa y sube por la carretera pavimentada hacia Calima El Darién. Carretera en excelente estado con peajes regulares.
                    </p>
                    <a href="https://maps.google.com/?q=Calima+el+Darien+Valle+del+Cauca" target="_blank" rel="noopener noreferrer" class="btn-route-map">
                        <span>Ver en Google Maps</span>
                        ${SVGS.arrowRight}
                    </a>
                </div>

                <!-- Ruta 2: Desde Buga / Tuluá -->
                <div class="arrive-route-card">
                    <div class="route-card-header">
                        <div class="route-icon-box">${SVGS.car}</div>
                        <div class="route-title-group">
                            <span class="route-kicker">RUTA RÁPIDA</span>
                            <h4 class="route-city">Desde Buga</h4>
                        </div>
                    </div>
                    <div class="route-stats-row">
                        <span class="route-stat-item"><strong>45 km</strong> de distancia</span>
                        <span class="stat-dot">·</span>
                        <span class="route-stat-item"><strong>45 min</strong> aprox.</span>
                    </div>
                    <p class="route-instructions">
                        Acceso directo por Media Canoa. Ideal si vienes desde el norte del Valle o después de visitar la Basílica del Señor de los Milagros.
                    </p>
                    <a href="https://maps.google.com/?q=Calima+el+Darien+Valle+del+Cauca" target="_blank" rel="noopener noreferrer" class="btn-route-map">
                        <span>Ver en Google Maps</span>
                        ${SVGS.arrowRight}
                    </a>
                </div>

                <!-- Ruta 3: Desde el Aeropuerto Palmira (CLO) -->
                <div class="arrive-route-card">
                    <div class="route-card-header">
                        <div class="route-icon-box">${SVGS.plane}</div>
                        <div class="route-title-group">
                            <span class="route-kicker">VUELOS NACIONALES &amp; INTERNACIONALES</span>
                            <h4 class="route-city">Aeropuerto (CLO)</h4>
                        </div>
                    </div>
                    <div class="route-stats-row">
                        <span class="route-stat-item"><strong>85 km</strong> de distancia</span>
                        <span class="stat-dot">·</span>
                        <span class="route-stat-item"><strong>1h 30 min</strong> aprox.</span>
                    </div>
                    <p class="route-instructions">
                        Aeropuerto Alfonso Bonilla Aragón (Palmira/Cali). ¿Requieres transporte privado puerta a puerta? Contamos con servicio de van ejecutiva.
                    </p>
                    <a href="https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20solicito%20cotizaci%C3%B3n%20de%20transporte%20desde%20el%20Aeropuerto" target="_blank" rel="noopener noreferrer" class="btn-route-map">
                        <span>Solicitar Transfer Privado</span>
                        ${SVGS.arrowRight}
                    </a>
                </div>
            </div>
        </div>
    </section>
`;

let html = fs.readFileSync('index.html', 'utf8');
if (!html.includes('id="como-llegar"')) {
    html = html.replace('<section id="contacto"', `${howToArriveHtml}\n    <section id="contacto"`);
    fs.writeFileSync('index.html', html, 'utf8');
    console.log('✓ Guía Logística insertada justo antes de #contacto');
}
