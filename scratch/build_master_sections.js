const fs = require('fs');
const path = require('path');

console.log('=== Construyendo las 6 Secciones Maestras Luxe ===');

const indexPath = path.join(__dirname, '..', 'index.html');
const cssPath = path.join(__dirname, '..', 'assets', 'css', 'styles.css');

// SVGs reutilizables y limpios
const SVGS = {
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  calendar: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  users: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  sparkle: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>`,
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`,
  cross: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f87171" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  wind: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2"><path d="M17.7 7.7A2.5 2.5 0 1 1 19 12H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>`,
  sun: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2.2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  mapPin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dfa135" stroke-width="2.3"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  car: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dfa135" stroke-width="2.2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9C2.1 11.1 2 11.5 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`,
  plane: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dfa135" stroke-width="2.2"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>`,
  whatsapp: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.176 8.176 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24-1.45 0-2.86-.38-4.1-1.11l-.29-.17-3.05.8 1.05-2.97-.19-.3a8.18 8.18 0 0 1-1.26-4.47c0-4.54 3.7-8.24 8.24-8.24h-.01zm4.5 11.66c-.25.7-.99 1.29-1.74 1.45-.51.11-1.17.2-3.41-.73-2.86-1.19-4.7-4.1-4.84-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.36c.26-.28.58-.35.77-.35.19 0 .39 0 .56.01.18.01.42-.07.66.5.25.6.86 2.09.93 2.24.08.16.13.34.02.55-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.33.33-.14.65.19.33.85 1.4 1.82 2.26 1.25 1.11 2.3 1.46 2.63 1.62.33.16.52.14.71-.08.2-.22.84-.98 1.07-1.32.22-.34.45-.28.75-.17.3.11 1.9.9 2.23 1.06.33.16.55.25.63.39.08.13.08.77-.17 1.47z"/></svg>`
};

// 1. FAST-FINDER BOOKING BAR HTML
const bookingBarHtml = `    <!-- Sección 1: Fast-Finder Booking Bar Flotante (CRO Luxe) -->
    <section id="buscador-rapido" class="fast-finder-section" aria-label="Buscador Rápido de Disponibilidad">
        <div class="container">
            <div class="fast-finder-card">
                <form id="fast-finder-form" class="fast-finder-form" onsubmit="handleFastFinderSubmit(event)">
                    
                    <!-- Campo 1: Experiencia o Hospedaje -->
                    <div class="finder-field-group">
                        <label for="finder-type" class="finder-label">
                            ${SVGS.search}
                            <span>¿QUÉ DESEAS VIVIR?</span>
                        </label>
                        <select id="finder-type" class="finder-select" required>
                            <option value="todos">Todos los Planes &amp; Estadías</option>
                            <option value="pasadias">Pasadías en Cascadas y Lago</option>
                            <option value="paquetes">Paquetes Todo Incluido (2+ Noches)</option>
                            <option value="glamping">Glamping con Jacuzzi (Parejas)</option>
                            <option value="cabanas">Cabañas y Fincas con Piscina</option>
                            <option value="nautica">Deportes Náuticos y Adrenalina</option>
                        </select>
                    </div>

                    <div class="finder-divider" aria-hidden="true"></div>

                    <!-- Campo 2: Fecha de Visita -->
                    <div class="finder-field-group">
                        <label for="finder-date" class="finder-label">
                            ${SVGS.calendar}
                            <span>FECHA DE VIAJE</span>
                        </label>
                        <input type="date" id="finder-date" class="finder-input" required>
                    </div>

                    <div class="finder-divider" aria-hidden="true"></div>

                    <!-- Campo 3: Huéspedes / Viajeros -->
                    <div class="finder-field-group">
                        <label for="finder-guests" class="finder-label">
                            ${SVGS.users}
                            <span>VIAJEROS</span>
                        </label>
                        <select id="finder-guests" class="finder-select" required>
                            <option value="pareja">Pareja (2 personas)</option>
                            <option value="1">1 Persona (Solo traveler)</option>
                            <option value="familia">Familia (3 a 5 personas)</option>
                            <option value="grupo">Grupo (6 a 12+ personas)</option>
                        </select>
                    </div>

                    <!-- Botón de Búsqueda -->
                    <div class="finder-action-group">
                        <button type="submit" class="btn-finder-submit" id="btn-finder-cta">
                            <span>Consultar Disponibilidad</span>
                            ${SVGS.arrowRight}
                        </button>
                    </div>

                </form>

                <!-- Micro-proof de confianza inferior -->
                <div class="fast-finder-trust-row">
                    <span class="finder-trust-item">⚡ Confirmación instantánea con Concierge</span>
                    <span class="finder-trust-dot">·</span>
                    <span class="finder-trust-item">🛡️ 0% Comisiones ocultas</span>
                    <span class="finder-trust-dot">·</span>
                    <span class="finder-trust-item">⭐ 4.96/5 Calificación de Viajeros</span>
                </div>
            </div>
        </div>
    </section>`;

// 2. MODOS DE VIAJE POR AUDIENCIA HTML
const audienceModesHtml = `    <!-- Sección 4: Modos de Viaje por Audiencia (Segmentación Inteligente) -->
    <section id="modos-viaje" class="audience-modes-section" aria-label="Planes según tu estilo de viaje">
        <div class="container">
            <div class="audience-header-luxe">
                <span class="audience-tagline">
                    ${SVGS.sparkle} DISEÑADO A TU MEDIDA · LAGO CALIMA
                </span>
                <h2 class="audience-title-luxe">¿Cuál es Tu Estilo de Viaje?</h2>
                <p class="audience-subtitle-luxe">
                    Selecciona tu perfil de viaje para ver las experiencias curadas más recomendadas por nuestros anfitriones nativos.
                </p>
            </div>

            <!-- Selector de Pestañas Interactivas -->
            <div class="audience-tabs-bar" role="tablist">
                <button type="button" class="audience-tab-btn active" role="tab" aria-selected="true" data-mode="romance">
                    <span class="tab-icon">💑</span>
                    <span class="tab-name">Parejas &amp; Romance</span>
                </button>
                <button type="button" class="audience-tab-btn" role="tab" aria-selected="false" data-mode="familia">
                    <span class="tab-icon">👨‍👩‍👧‍👦</span>
                    <span class="tab-name">Familias &amp; Niños</span>
                </button>
                <button type="button" class="audience-tab-btn" role="tab" aria-selected="false" data-mode="aventura">
                    <span class="tab-icon">🏄‍♂️</span>
                    <span class="tab-name">Aventura &amp; Amigos</span>
                </button>
                <button type="button" class="audience-tab-btn" role="tab" aria-selected="false" data-mode="pets">
                    <span class="tab-icon">🐶</span>
                    <span class="tab-name">100% Pet Friendly</span>
                </button>
            </div>

            <!-- Contenedor Dinámico de Paneles -->
            <div class="audience-panels-container">
                
                <!-- Panel 1: Romance -->
                <div class="audience-panel active" id="panel-romance" role="tabpanel">
                    <div class="audience-panel-grid">
                        <div class="audience-panel-media">
                            <img src="assets/partners/mystic-paradise/mystic-domo-celestial.webp" 
                                 alt="Escapada romántica en glamping frente al lago" 
                                 loading="lazy" 
                                 class="audience-panel-img">
                            <span class="audience-media-badge">★ TOP RECOMENDADO PAREJAS</span>
                        </div>
                        <div class="audience-panel-info">
                            <span class="panel-kicker">ESCAPADA INOLVIDABLE · 2 PERSONAS</span>
                            <h3 class="panel-title">Noche Mágica en Domo con Jacuzzi</h3>
                            <p class="panel-desc">
                                Celebra aniversarios o escapadas de desconexión total. Despierta con vistas panorámicas sobre la bruma del lago, sumérgete en tu hidromasaje privado a 38°C y disfruta una copa de vino junto al fogatero.
                            </p>
                            <ul class="panel-perks-list">
                                <li>${SVGS.check} Domo geodésico privado con jacuzzi climatizado</li>
                                <li>${SVGS.check} Desayuno artesanal y copa de bienvenida</li>
                                <li>${SVGS.check} Opcional: Paseo privado en pontón al atardecer</li>
                            </ul>
                            <div class="panel-footer-action">
                                <div class="panel-price-box">
                                    <span class="panel-price-lbl">Desde</span>
                                    <strong class="panel-price-num num-tabular">$380.000</strong>
                                    <span class="panel-price-sub">COP / noche pareja</span>
                                </div>
                                <a href="alojamientos.html?subfilter=glamping" class="btn-panel-cta">
                                    <span>Ver Domos Románticos</span>
                                    ${SVGS.arrowRight}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Panel 2: Familia -->
                <div class="audience-panel" id="panel-familia" role="tabpanel">
                    <div class="audience-panel-grid">
                        <div class="audience-panel-media">
                            <img src="uploads/img_1787589328_7092.webp" 
                                 alt="Plan familiar en el Lago Calima" 
                                 loading="lazy" 
                                 class="audience-panel-img">
                            <span class="audience-media-badge">★ IDEAL TODAS LAS EDADES</span>
                        </div>
                        <div class="audience-panel-info">
                            <span class="panel-kicker">DIVERSIÓN SEGURA · NIÑOS Y ADULTOS</span>
                            <h3 class="panel-title">Pasadía Campestre &amp; Navegación en Pontón</h3>
                            <p class="panel-desc">
                                El plan perfecto para reunir a la familia. Embarcación suave y segura con chalecos para todas las edades, parada de baño en aguas tranquilas, almuerzo campestre típico y zonas verdes con piscina.
                            </p>
                            <ul class="panel-perks-list">
                                <li>${SVGS.check} Navegación en pontón techado de baja velocidad</li>
                                <li>${SVGS.check} Almuerzo completo y uso de instalaciones club</li>
                                <li>${SVGS.check} Póliza de asistencia médica familiar incluida</li>
                            </ul>
                            <div class="panel-footer-action">
                                <div class="panel-price-box">
                                    <span class="panel-price-lbl">Desde</span>
                                    <strong class="panel-price-num num-tabular">$97.000</strong>
                                    <span class="panel-price-sub">COP / persona</span>
                                </div>
                                <a href="pasadias.html" class="btn-panel-cta">
                                    <span>Ver Planes Familiares</span>
                                    ${SVGS.arrowRight}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Panel 3: Aventura -->
                <div class="audience-panel" id="panel-aventura" role="tabpanel">
                    <div class="audience-panel-grid">
                        <div class="audience-panel-media">
                            <img src="uploads/img_1788529641_6406.webp" 
                                 alt="Aventura en cascadas y deportes náuticos" 
                                 loading="lazy" 
                                 class="audience-panel-img">
                            <span class="audience-media-badge">⚡ MÁXIMA ADRENALINA</span>
                        </div>
                        <div class="audience-panel-info">
                            <span class="panel-kicker">EXPEDICIÓN · AMIGOS Y DEPORTISTAS</span>
                            <h3 class="panel-title">Ruta 12 Cascadas &amp; Adrenalina Náutica</h3>
                            <p class="panel-desc">
                                Para los que buscan sensaciones intensas: senderismo técnico en cañón de montaña, pozas de agua pura entre la selva nubosa, combinado con motos acuáticas (Jetski) y velamen en el lago.
                            </p>
                            <ul class="panel-perks-list">
                                <li>${SVGS.check} Guía nativo certificado de cañonismo y rescate</li>
                                <li>${SVGS.check} Circuito de pozos profundos y saltos controlados</li>
                                <li>${SVGS.check} Equipamiento técnico y seguro contra todo riesgo</li>
                            </ul>
                            <div class="panel-footer-action">
                                <div class="panel-price-box">
                                    <span class="panel-price-lbl">Desde</span>
                                    <strong class="panel-price-num num-tabular">$140.000</strong>
                                    <span class="panel-price-sub">COP / persona</span>
                                </div>
                                <a href="paquetes.html" class="btn-panel-cta">
                                    <span>Ver Planes de Aventura</span>
                                    ${SVGS.arrowRight}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Panel 4: Pets -->
                <div class="audience-panel" id="panel-pets" role="tabpanel">
                    <div class="audience-panel-grid">
                        <div class="audience-panel-media">
                            <img src="assets/partners/la-huerta/la-huerta-cabana.jpg" 
                                 alt="Hospedajes y senderos Pet Friendly" 
                                 loading="lazy" 
                                 class="audience-panel-img">
                            <span class="audience-media-badge">🐶 AMIGOS DE 4 PATAS</span>
                        </div>
                        <div class="audience-panel-info">
                            <span class="panel-kicker">VIAJA CON TU MASCOTA · SIN RESTRICCIONES</span>
                            <h3 class="panel-title">Cabañas Campestres &amp; Senderos Pet Friendly</h3>
                            <p class="panel-desc">
                                Tu mascota es parte de la familia. Descubre cabañas con praderas cercadas, senderos botánicos aptos para caminata canina y accesos al lago donde tu perro podrá nadar libremente.
                            </p>
                            <ul class="panel-perks-list">
                                <li>${SVGS.check} Alojamientos 100% Pet Friendly verificados</li>
                                <li>${SVGS.check} Espacios abiertos y praderas verdes sin peligros</li>
                                <li>${SVGS.check} Recomendaciones de hidratación y guías adaptados</li>
                            </ul>
                            <div class="panel-footer-action">
                                <div class="panel-price-box">
                                    <span class="panel-price-lbl">Desde</span>
                                    <strong class="panel-price-num num-tabular">$220.000</strong>
                                    <span class="panel-price-sub">COP / noche</span>
                                </div>
                                <a href="alojamientos.html?subfilter=cabana" class="btn-panel-cta">
                                    <span>Explorar Alojamientos Pet</span>
                                    ${SVGS.arrowRight}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>`;

// 3. WIDGET DE VIENTO Y CLIMA EN VIVO HTML
const liveWeatherHtml = `    <!-- Sección 6: Widget de Clima y Viento en Vivo (El Pulso del Lago) -->
    <section id="pulso-clima" class="live-weather-section" aria-label="Condiciones Meteorológicas en el Lago Calima">
        <div class="container">
            <div class="live-weather-banner">
                <div class="weather-col-header">
                    <div class="weather-live-badge">
                        <span class="weather-dot-ping"></span>
                        <span>CONDICIONES EN VIVO HOY · LAGO CALIMA</span>
                    </div>
                    <h3 class="weather-title">Capital de los Vientos de América</h3>
                    <p class="weather-desc">
                        Microclima privilegiado: mañanas de aguas espejadas y tardes de brisa constante ideales para deportes náuticos.
                    </p>
                </div>

                <div class="weather-metrics-grid">
                    <div class="weather-metric-card">
                        <div class="weather-metric-icon">${SVGS.sun}</div>
                        <div class="weather-metric-body">
                            <strong class="metric-val num-tabular">23°C</strong>
                            <span class="metric-lbl">Temperatura Media</span>
                            <span class="metric-sub">Clima templado de montaña</span>
                        </div>
                    </div>

                    <div class="weather-metric-card">
                        <div class="weather-metric-icon">${SVGS.wind}</div>
                        <div class="weather-metric-body">
                            <strong class="metric-val num-tabular">18 Nudos</strong>
                            <span class="metric-lbl">Velocidad del Viento</span>
                            <span class="metric-sub">Óptimo navegación &amp; Kitesurf</span>
                        </div>
                    </div>

                    <div class="weather-metric-card">
                        <div class="weather-metric-icon">💧</div>
                        <div class="weather-metric-body">
                            <strong class="metric-val">Aguas Vivas</strong>
                            <span class="metric-lbl">Nivel del Embalse</span>
                            <span class="metric-sub">Apta natación y navegación</span>
                        </div>
                    </div>
                </div>

                <div class="weather-guarantee-pill">
                    <span class="guarantee-icon">🛡️</span>
                    <span><strong>Garantía de Reprogramación:</strong> En caso de alerta climática severa, tu reserva se reprograma 100% sin costo.</span>
                </div>
            </div>
        </div>
    </section>`;

// 4. COMPARATIVA "RESERVA DIRECTA VS PLATAFORMAS" HTML
const comparisonHtml = `    <!-- Sección 8: Comparativa de Confianza (Reserva Directa vs Plataformas Tradicionales) -->
    <section id="comparativa-directa" class="trust-comparison-section" aria-label="Por qué reservar directo con nosotros">
        <div class="container">
            <div class="comparison-header-luxe">
                <span class="comparison-tagline">
                    ${SVGS.sparkle} TRANSPARENCIA TOTAL &amp; MEJOR PRECIO
                </span>
                <h2 class="comparison-title-luxe">¿Por qué Reservar Directo con Conexión Eco?</h2>
                <p class="comparison-subtitle-luxe">
                    Compara los beneficios de reservar con nuestro equipo nativo versus las plataformas intermediarias tradicionales.
                </p>
            </div>

            <!-- Tabla Comparativa Luxe -->
            <div class="comparison-table-wrapper">
                <table class="comparison-table">
                    <thead>
                        <tr>
                            <th class="col-feature">Beneficio o Servicio</th>
                            <th class="col-direct highlight-brand">
                                <span class="direct-badge">RECOMENDADO</span>
                                <strong>Conexión Eco Calima</strong>
                                <span class="table-sub">Operador Local Oficial</span>
                            </th>
                            <th class="col-others">
                                <span>Plataformas Tradicionales</span>
                                <span class="table-sub">Intermediarios / Booking</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td class="feature-cell">
                                <strong>Ahorro en Comisiones</strong>
                                <span>Tarifa directa sin sobrecostos de intermediación</span>
                            </td>
                            <td class="direct-cell highlight-brand">
                                <span class="status-icon">${SVGS.check}</span>
                                <strong>15% a 20% de ahorro directo</strong>
                            </td>
                            <td class="others-cell">
                                <span class="status-icon">${SVGS.cross}</span>
                                <span>Recargo de servicio hasta del 22%</span>
                            </td>
                        </tr>
                        <tr>
                            <td class="feature-cell">
                                <strong>Póliza de Asistencia Médica</strong>
                                <span>Cobertura en actividades de tierra y agua</span>
                            </td>
                            <td class="direct-cell highlight-brand">
                                <span class="status-icon">${SVGS.check}</span>
                                <strong>Incluida gratis con RNT 192842</strong>
                            </td>
                            <td class="others-cell">
                                <span class="status-icon">${SVGS.cross}</span>
                                <span>No incluida (cobro adicional)</span>
                            </td>
                        </tr>
                        <tr>
                            <td class="feature-cell">
                                <strong>Atención Concierge por WhatsApp</strong>
                                <span>Asistencia humana directa con guías locales en Darién</span>
                            </td>
                            <td class="direct-cell highlight-brand">
                                <span class="status-icon">${SVGS.check}</span>
                                <strong>Atención 1-a-1 antes y durante tu viaje</strong>
                            </td>
                            <td class="others-cell">
                                <span class="status-icon">${SVGS.cross}</span>
                                <span>Bots y tickets lentos de soporte</span>
                            </td>
                        </tr>
                        <tr>
                            <td class="feature-cell">
                                <strong>Flexibilidad ante el Clima</strong>
                                <span>Reprogramación de actividades por lluvia o viento</span>
                            </td>
                            <td class="direct-cell highlight-brand">
                                <span class="status-icon">${SVGS.check}</span>
                                <strong>Reprogramación garantizada sin penalidad</strong>
                            </td>
                            <td class="others-cell">
                                <span class="status-icon">${SVGS.cross}</span>
                                <span>Políticas estrictas con pérdida de pago</span>
                            </td>
                        </tr>
                        <tr>
                            <td class="feature-cell">
                                <strong>Acceso a Santuarios Exclusivos</strong>
                                <span>Convenios directos con La Huerta Hotel y Mystic Paradise</span>
                            </td>
                            <td class="direct-cell highlight-brand">
                                <span class="status-icon">${SVGS.check}</span>
                                <strong>Cupos y tarifas preferenciales</strong>
                            </td>
                            <td class="others-cell">
                                <span class="status-icon">${SVGS.cross}</span>
                                <span>Disponibilidad limitada genérica</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Botón CTA bajo la tabla -->
            <div class="comparison-cta-box">
                <a href="https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20asesor%C3%ADa%20personalizada%20con%20tarifa%20directa" target="_blank" rel="noopener noreferrer" class="btn-comparison-whatsapp">
                    ${SVGS.whatsapp}
                    <span>Hablar con un Asesor Concierge en Calima</span>
                </a>
            </div>
        </div>
    </section>`;

// 5. GUÍA LOGÍSTICA "¿CÓMO LLEGAR?" HTML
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
    </section>`;

// CSS Maestro con diseño Better-UI, Better-Colors y Better-Typography
const sectionsCss = `
/* ───────────────────────────────────────────────────────────────
   1. FAST-FINDER BOOKING BAR FLOTANTE
─────────────────────────────────────────────────────────────── */
.fast-finder-section {
    position: relative;
    z-index: 10;
    margin-top: -38px;
    margin-bottom: 30px;
    padding: 0 16px;
}

.fast-finder-card {
    max-width: 1200px;
    margin: 0 auto;
    background: rgba(10, 26, 17, 0.92);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(223, 161, 53, 0.32);
    border-radius: 24px;
    padding: 20px 28px;
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45), 0 0 24px rgba(223, 161, 53, 0.08);
}

.fast-finder-form {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
}

.finder-field-group {
    flex: 1 1 200px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 170px;
}

.finder-label {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 1.2px;
    color: var(--accent-gold, #dfa135);
    text-transform: uppercase;
    cursor: pointer;
}

.finder-label svg {
    color: var(--accent-gold, #dfa135);
}

.finder-select,
.finder-input {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 12px;
    padding: 12px 14px;
    font-family: inherit;
    font-size: 0.94rem;
    color: #ffffff;
    font-weight: 600;
    outline: none;
    transition: border-color 0.2s ease, background 0.2s ease;
    cursor: pointer;
    width: 100%;
}

.finder-select option {
    background: #0a1f11;
    color: #ffffff;
}

.finder-select:focus,
.finder-input:focus {
    border-color: var(--accent-gold, #dfa135);
    background: rgba(255, 255, 255, 0.09);
    box-shadow: 0 0 0 3px rgba(223, 161, 53, 0.18);
}

.finder-divider {
    width: 1px;
    height: 44px;
    background: rgba(255, 255, 255, 0.1);
}

.finder-action-group {
    flex: 0 0 auto;
}

.btn-finder-submit {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 14px 28px;
    border-radius: 999px;
    background: linear-gradient(135deg, #f59e0b 0%, #dfa135 100%);
    color: #05130b;
    font-family: inherit;
    font-size: 0.95rem;
    font-weight: 800;
    letter-spacing: 0.3px;
    border: none;
    cursor: pointer;
    box-shadow: 0 8px 24px rgba(223, 161, 53, 0.35);
    transition: transform 120ms cubic-bezier(0.2, 0, 0, 1), box-shadow 0.2s ease, filter 0.2s ease;
    white-space: nowrap;
}

.btn-finder-submit:hover {
    transform: translateY(-2px);
    filter: brightness(1.08);
    box-shadow: 0 12px 30px rgba(223, 161, 53, 0.45);
}

.btn-finder-submit:active {
    transform: scale(0.97);
}

.fast-finder-trust-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.75);
}

.finder-trust-dot {
    color: rgba(255, 255, 255, 0.3);
}

@media (max-width: 900px) {
    .fast-finder-section {
        margin-top: -24px;
    }
    .finder-divider {
        display: none;
    }
    .btn-finder-submit {
        width: 100%;
    }
    .finder-action-group {
        width: 100%;
    }
}

/* ───────────────────────────────────────────────────────────────
   2. MODOS DE VIAJE POR AUDIENCIA
─────────────────────────────────────────────────────────────── */
.audience-modes-section {
    padding: 95px 0 105px;
    background: radial-gradient(circle at 50% 0%, rgba(14, 40, 24, 0.45) 0%, #030805 75%);
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.audience-header-luxe {
    text-align: center;
    max-width: 780px;
    margin: 0 auto 40px;
}

.audience-tagline {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 6px 16px;
    border-radius: 999px;
    background: rgba(223, 161, 53, 0.1);
    border: 1px solid rgba(223, 161, 53, 0.3);
    color: #f7d58b;
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 1.8px;
    text-transform: uppercase;
    margin-bottom: 14px;
}

.audience-title-luxe {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: clamp(2rem, 3.4vw, 2.8rem);
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.5px;
    margin: 0 0 12px 0;
    text-wrap: balance;
}

.audience-subtitle-luxe {
    font-size: 1.02rem;
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.6;
    max-width: 65ch;
    margin: 0 auto;
    text-wrap: pretty;
}

.audience-tabs-bar {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 38px;
}

.audience-tab-btn {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 12px 22px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.85);
    font-family: inherit;
    font-size: 0.92rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 180ms cubic-bezier(0.2, 0, 0, 1);
}

.audience-tab-btn .tab-icon {
    font-size: 1.2rem;
}

.audience-tab-btn:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #ffffff;
    border-color: rgba(223, 161, 53, 0.35);
    transform: translateY(-2px);
}

.audience-tab-btn.active {
    background: rgba(223, 161, 53, 0.16);
    border-color: rgba(223, 161, 53, 0.6);
    color: #ffffff;
    box-shadow: 0 6px 20px rgba(223, 161, 53, 0.2);
}

.audience-panel {
    display: none;
    animation: fadeInTab 220ms ease;
}

.audience-panel.active {
    display: block;
}

@keyframes fadeInTab {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
}

.audience-panel-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 36px;
    background: rgba(14, 32, 22, 0.65);
    border: 1px solid rgba(223, 161, 53, 0.18);
    border-radius: 26px;
    padding: 32px;
    align-items: center;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
}

.audience-panel-media {
    position: relative;
    border-radius: 18px;
    overflow: hidden;
    height: 380px;
    border: 1px solid rgba(255, 255, 255, 0.08);
}

.audience-panel-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.4s ease;
}

.audience-panel-grid:hover .audience-panel-img {
    transform: scale(1.03);
}

.audience-media-badge {
    position: absolute;
    top: 14px;
    left: 14px;
    padding: 6px 14px;
    background: rgba(10, 26, 17, 0.85);
    border: 1px solid rgba(223, 161, 53, 0.4);
    border-radius: 999px;
    color: #f7d58b;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.8px;
    backdrop-filter: blur(8px);
}

.audience-panel-info {
    display: flex;
    flex-direction: column;
}

.panel-kicker {
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 1.5px;
    color: var(--accent-gold, #dfa135);
    margin-bottom: 8px;
}

.panel-title {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: clamp(1.6rem, 2.4vw, 2.1rem);
    font-weight: 800;
    color: #ffffff;
    margin: 0 0 14px 0;
    line-height: 1.25;
}

.panel-desc {
    font-size: 0.95rem;
    color: rgba(255, 255, 255, 0.82);
    line-height: 1.6;
    margin: 0 0 18px 0;
}

.panel-perks-list {
    list-style: none;
    padding: 0;
    margin: 0 0 24px 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.panel-perks-list li {
    font-size: 0.9rem;
    color: #d1fae5;
    display: flex;
    align-items: center;
    gap: 9px;
}

.panel-footer-action {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    flex-wrap: wrap;
    padding-top: 18px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.panel-price-box {
    display: flex;
    flex-direction: column;
}

.panel-price-lbl {
    font-size: 0.74rem;
    color: rgba(255, 255, 255, 0.6);
}

.panel-price-num {
    font-size: 1.6rem;
    font-weight: 800;
    color: var(--accent-gold, #dfa135);
    line-height: 1.1;
}

.panel-price-sub {
    font-size: 0.76rem;
    color: rgba(255, 255, 255, 0.65);
}

.btn-panel-cta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 13px 26px;
    border-radius: 999px;
    background: var(--accent-gold, #dfa135);
    color: #05130b;
    font-weight: 800;
    font-size: 0.92rem;
    text-decoration: none;
    box-shadow: 0 6px 20px rgba(223, 161, 53, 0.3);
    transition: transform 120ms ease, box-shadow 0.2s ease;
}

.btn-panel-cta:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 26px rgba(223, 161, 53, 0.45);
}

@media (max-width: 900px) {
    .audience-panel-grid {
        grid-template-columns: 1fr;
        padding: 22px;
    }
    .audience-panel-media {
        height: 240px;
    }
}

/* ───────────────────────────────────────────────────────────────
   3. WIDGET DE CLIMA Y VIENTO EN VIVO
─────────────────────────────────────────────────────────────── */
.live-weather-section {
    padding: 55px 0 65px;
    background: #020704;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.live-weather-banner {
    background: radial-gradient(circle at 0% 50%, rgba(14, 40, 24, 0.6) 0%, rgba(6, 17, 10, 0.95) 100%);
    border: 1px solid rgba(223, 161, 53, 0.2);
    border-radius: 24px;
    padding: 34px 40px;
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.35);
}

.weather-live-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 5px 14px;
    border-radius: 999px;
    background: rgba(56, 189, 248, 0.1);
    border: 1px solid rgba(56, 189, 248, 0.3);
    color: #7dd3fc;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 1.2px;
    margin-bottom: 10px;
}

.weather-dot-ping {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #38bdf8;
    box-shadow: 0 0 10px #38bdf8;
    animation: pingDot 1.8s infinite;
}

@keyframes pingDot {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.8); }
}

.weather-title {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: 1.6rem;
    font-weight: 800;
    color: #ffffff;
    margin: 0 0 6px 0;
}

.weather-desc {
    font-size: 0.94rem;
    color: rgba(255, 255, 255, 0.78);
    max-width: 65ch;
    margin: 0 0 26px 0;
    line-height: 1.5;
}

.weather-metrics-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-bottom: 24px;
}

.weather-metric-card {
    background: rgba(255, 255, 255, 0.035);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 16px;
    padding: 18px 22px;
    display: flex;
    align-items: center;
    gap: 16px;
}

.weather-metric-icon {
    font-size: 1.6rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.weather-metric-body {
    display: flex;
    flex-direction: column;
}

.metric-val {
    font-size: 1.45rem;
    font-weight: 800;
    color: #ffffff;
    line-height: 1.15;
}

.metric-lbl {
    font-size: 0.82rem;
    font-weight: 700;
    color: var(--accent-gold, #dfa135);
}

.metric-sub {
    font-size: 0.75rem;
    color: rgba(255, 255, 255, 0.6);
}

.weather-guarantee-pill {
    display: flex;
    align-items: center;
    gap: 10px;
    background: rgba(52, 211, 153, 0.08);
    border: 1px solid rgba(52, 211, 153, 0.25);
    border-radius: 12px;
    padding: 12px 18px;
    font-size: 0.86rem;
    color: #d1fae5;
}

@media (max-width: 800px) {
    .weather-metrics-grid {
        grid-template-columns: 1fr;
    }
    .live-weather-banner {
        padding: 24px;
    }
}

/* ───────────────────────────────────────────────────────────────
   4. COMPARATIVA "RESERVA DIRECTA VS PLATAFORMAS"
─────────────────────────────────────────────────────────────── */
.trust-comparison-section {
    padding: 95px 0 105px;
    background: radial-gradient(circle at 50% 0%, rgba(14, 40, 24, 0.45) 0%, #030805 75%);
    border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.comparison-header-luxe {
    text-align: center;
    max-width: 820px;
    margin: 0 auto 46px;
}

.comparison-tagline {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 6px 16px;
    border-radius: 999px;
    background: rgba(223, 161, 53, 0.1);
    border: 1px solid rgba(223, 161, 53, 0.3);
    color: #f7d58b;
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 1.8px;
    text-transform: uppercase;
    margin-bottom: 14px;
}

.comparison-title-luxe {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: clamp(2rem, 3.4vw, 2.7rem);
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.5px;
    margin: 0 0 12px 0;
    text-wrap: balance;
}

.comparison-subtitle-luxe {
    font-size: 1.02rem;
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.6;
    max-width: 65ch;
    margin: 0 auto;
    text-wrap: pretty;
}

.comparison-table-wrapper {
    max-width: 1050px;
    margin: 0 auto 38px;
    overflow-x: auto;
    border-radius: 22px;
    border: 1px solid rgba(223, 161, 53, 0.22);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4);
    background: rgba(14, 32, 22, 0.6);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
}

.comparison-table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
}

.comparison-table th {
    padding: 22px 24px;
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: 1.1rem;
    font-weight: 800;
    color: #ffffff;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.02);
}

.comparison-table td {
    padding: 18px 24px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    font-size: 0.92rem;
    vertical-align: middle;
}

.comparison-table tr:last-child td {
    border-bottom: none;
}

.col-feature {
    width: 42%;
}

.feature-cell strong {
    display: block;
    color: #ffffff;
    font-size: 0.98rem;
    margin-bottom: 2px;
}

.feature-cell span {
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.6);
}

.highlight-brand {
    background: rgba(223, 161, 53, 0.07);
    border-left: 1px solid rgba(223, 161, 53, 0.2);
    border-right: 1px solid rgba(223, 161, 53, 0.2);
}

.direct-badge {
    display: inline-block;
    padding: 3px 9px;
    background: var(--accent-gold, #dfa135);
    color: #05130b;
    border-radius: 999px;
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.8px;
    margin-bottom: 4px;
}

.table-sub {
    display: block;
    font-size: 0.74rem;
    color: rgba(255, 255, 255, 0.6);
    font-weight: 500;
    margin-top: 2px;
}

.direct-cell {
    color: #d1fae5;
    font-weight: 600;
}

.direct-cell .status-icon {
    display: inline-flex;
    vertical-align: middle;
    margin-right: 6px;
}

.others-cell {
    color: rgba(255, 255, 255, 0.6);
}

.others-cell .status-icon {
    display: inline-flex;
    vertical-align: middle;
    margin-right: 6px;
}

.comparison-cta-box {
    text-align: center;
}

.btn-comparison-whatsapp {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 15px 32px;
    border-radius: 999px;
    background: #25d366;
    color: #05130b;
    font-family: inherit;
    font-size: 0.96rem;
    font-weight: 800;
    text-decoration: none;
    box-shadow: 0 8px 24px rgba(37, 211, 102, 0.3);
    transition: transform 120ms ease, box-shadow 0.2s ease;
}

.btn-comparison-whatsapp:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(37, 211, 102, 0.45);
}

/* ───────────────────────────────────────────────────────────────
   5. GUÍA LOGÍSTICA "CÓMO LLEGAR AL LAGO"
─────────────────────────────────────────────────────────────── */
.how-to-arrive-section {
    padding: 95px 0 105px;
    background: #020704;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.arrive-header-luxe {
    text-align: center;
    max-width: 780px;
    margin: 0 auto 46px;
}

.arrive-tagline {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 6px 16px;
    border-radius: 999px;
    background: rgba(223, 161, 53, 0.1);
    border: 1px solid rgba(223, 161, 53, 0.3);
    color: #f7d58b;
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 1.8px;
    text-transform: uppercase;
    margin-bottom: 14px;
}

.arrive-title-luxe {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: clamp(2rem, 3.4vw, 2.7rem);
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.5px;
    margin: 0 0 12px 0;
    text-wrap: balance;
}

.arrive-subtitle-luxe {
    font-size: 1.02rem;
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.6;
    max-width: 65ch;
    margin: 0 auto;
    text-wrap: pretty;
}

.arrive-routes-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 26px;
    max-width: 1200px;
    margin: 0 auto;
}

.arrive-route-card {
    background: rgba(14, 32, 22, 0.6);
    border: 1px solid rgba(223, 161, 53, 0.18);
    border-radius: 22px;
    padding: 28px 24px;
    display: flex;
    flex-direction: column;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.arrive-route-card:hover {
    transform: translateY(-5px);
    border-color: rgba(223, 161, 53, 0.4);
    box-shadow: 0 16px 36px rgba(0, 0, 0, 0.4);
}

.route-card-header {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 16px;
}

.route-icon-box {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: rgba(223, 161, 53, 0.12);
    border: 1px solid rgba(223, 161, 53, 0.28);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.route-kicker {
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 1.2px;
    color: var(--accent-gold, #dfa135);
    display: block;
}

.route-city {
    font-family: var(--font-main, 'Outfit', sans-serif);
    font-size: 1.3rem;
    font-weight: 800;
    color: #ffffff;
    margin: 0;
}

.route-stats-row {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.85rem;
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: 14px;
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.route-stat-item strong {
    color: #ffffff;
}

.stat-dot {
    color: rgba(255, 255, 255, 0.3);
}

.route-instructions {
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.55;
    margin: 0 0 20px 0;
    flex-grow: 1;
}

.btn-route-map {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    color: var(--accent-gold, #dfa135);
    font-weight: 800;
    font-size: 0.88rem;
    text-decoration: none;
    transition: gap 0.2s ease, color 0.2s ease;
}

.btn-route-map:hover {
    gap: 11px;
    color: #f7d58b;
}

@media (max-width: 900px) {
    .arrive-routes-grid {
        grid-template-columns: 1fr;
    }
}
`;

// JavaScript para la interacción de las Pestañas y el Fast Finder
const masterScript = `
// --- Controlador Maestro: Fast-Finder & Modos de Audiencia ---
function initMasterSections() {
    // 1. Configurar fecha mínima de hoy en el buscador
    const dateInput = document.getElementById('finder-date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        dateInput.value = today;
    }

    // 2. Controlador de Tabs de Modos de Viaje
    const tabBtns = document.querySelectorAll('.audience-tab-btn');
    const panels = document.querySelectorAll('.audience-panel');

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
    });
}

function handleFastFinderSubmit(e) {
    e.preventDefault();
    const type = document.getElementById('finder-type').value;
    const date = document.getElementById('finder-date').value;
    const guests = document.getElementById('finder-guests').value;

    const guestLabels = {
        'pareja': 'en pareja (2 personas)',
        '1': 'para 1 persona',
        'familia': 'con mi familia (3 a 5 personas)',
        'grupo': 'con un grupo (6 a 12+ personas)'
    };

    const typeLabels = {
        'todos': 'planes y alojamientos',
        'pasadias': 'Pasadías en Cascadas y Lago',
        'paquetes': 'Paquetes Todo Incluido',
        'glamping': 'Glamping con Jacuzzi',
        'cabanas': 'Cabañas y Fincas Campestres',
        'nautica': 'Deportes Náuticos y Adrenalina'
    };

    const guestText = guestLabels[guests] || guests;
    const typeText = typeLabels[type] || type;

    // Crear mensaje directo de WhatsApp con Concierge
    const msg = encodeURIComponent('Hola Conexión Eco Calima, deseo consultar disponibilidad para ' + typeText + ' en fecha ' + date + ' ' + guestText + '. ¿Podrían asesorarme?');
    window.open('https://wa.me/573168251303?text=' + msg, '_blank');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMasterSections);
} else {
    initMasterSections();
}
`;

// Ejecutar Inyección en index.html
let html = fs.readFileSync(indexPath, 'utf8');

// A. Insertar Booking Bar Flotante justo antes de #pilares
if (!html.includes('id="buscador-rapido"')) {
    const pilaresRegex = /<section id="pilares"/;
    if (pilaresRegex.test(html)) {
        html = html.replace(pilaresRegex, `${bookingBarHtml}\n\n    <section id="pilares"`);
        console.log('✓ Fast-Finder Booking Bar insertado.');
    }
}

// B. Insertar Modos de Viaje justo después de #explora-categorias
if (!html.includes('id="modos-viaje"')) {
    const endStoryRegex = /<\/section>\s*(?=\s*<!--\s*Sección Galería|\s*<section id="explorar")/i;
    if (endStoryRegex.test(html)) {
        html = html.replace(endStoryRegex, `</section>\n\n${audienceModesHtml}`);
        console.log('✓ Modos de Viaje por Audiencia insertado.');
    }
}

// C. Insertar Widget de Clima justo después de #explorar
if (!html.includes('id="pulso-clima"')) {
    const endExplorarRegex = /<\/section>\s*(?=\s*<!--\s*Sección Galería)/i;
    if (endExplorarRegex.test(html)) {
        html = html.replace(endExplorarRegex, `</section>\n\n${liveWeatherHtml}`);
        console.log('✓ Widget de Clima y Viento insertado.');
    }
}

// D. Insertar Comparativa Directa y Cómo Llegar antes de #testimonios o #faqs
if (!html.includes('id="comparativa-directa"')) {
    const testimoniosRegex = /<!--\s*Sección Testimonios/i;
    if (testimoniosRegex.test(html)) {
        html = html.replace(testimoniosRegex, `${comparisonHtml}\n\n    <!-- Sección Testimonios`);
        console.log('✓ Comparativa Directa insertada.');
    }
}

if (!html.includes('id="como-llegar"')) {
    const contactoRegex = /<!--\s*Sección Contacto/i;
    if (contactoRegex.test(html)) {
        html = html.replace(contactoRegex, `${howToArriveHtml}\n\n    <!-- Sección Contacto`);
        console.log('✓ Guía Logística Cómo Llegar insertada.');
    }
}

// E. Asegurar script interactivo
if (!html.includes('initMasterSections')) {
    html = html.replace('</body>', `<script>${masterScript}</script>\n</body>`);
    console.log('✓ Script maestro añadido al pie.');
}

// F. Incrementar cache buster a v=10.0
html = html.replace(/styles\.css\?v=[0-9.]+/, 'styles.css?v=10.0');

fs.writeFileSync(indexPath, html, 'utf8');

// G. Agregar CSS a styles.css
let css = fs.readFileSync(cssPath, 'utf8');
if (!css.includes('.fast-finder-section')) {
    css += '\n' + sectionsCss.trim();
    fs.writeFileSync(cssPath, css, 'utf8');
    console.log('✓ CSS de las nuevas secciones añadido a styles.css');
}

console.log('=== ¡Todas las nuevas secciones maestras han sido integradas con éxito! styles.css?v=10.0 ===');
