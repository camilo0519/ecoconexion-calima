const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf-8');

// 1. Remove emojis from filter tabs
html = html.replace('<span>🛖 Glamping &amp; Domos Flotantes</span>', '<span>Glamping &amp; Domos Flotantes</span>');
html = html.replace('<span>🌿 Hoteles Boutique &amp; Suites</span>', '<span>Hoteles Boutique &amp; Suites</span>');
html = html.replace('<span>🏡 Cabañas &amp; Eco-Camping</span>', '<span>Cabañas &amp; Eco-Camping</span>');

// 2. Remove emojis from initial HTML perks
html = html.replace('<span class="lodging-perk-pill">♨️ Jacuzzi 38°C</span>', '<span class="lodging-perk-pill">Jacuzzi 38°C</span>');
html = html.replace('<span class="lodging-perk-pill">🕸️ Malla Catamarán</span>', '<span class="lodging-perk-pill">Malla Catamarán</span>');
html = html.replace('<span class="lodging-perk-pill">🍳 Desayuno Campestre</span>', '<span class="lodging-perk-pill">Desayuno Campestre</span>');
html = html.replace('<span class="lodging-perk-pill">🎬 Cine Picnic</span>', '<span class="lodging-perk-pill">Cine Picnic</span>');

// 3. Remove emojis from LODGINGS array in the script
const emojiReplacements = [
    { from: "perks: ['♨️ Jacuzzi 38°C', '🕸️ Malla Catamarán', '🍳 Desayuno Campestre', '🎬 Cine Picnic']", to: "perks: ['Jacuzzi 38°C', 'Malla Catamarán', 'Desayuno Campestre', 'Cine Picnic']" },
    { from: "perks: ['🔭 Telescopio Astronómico', '♨️ Jacuzzi Exterior', '🔥 Fogatero Íntimo', '🍳 Desayuno Incluido']", to: "perks: ['Telescopio Astronómico', 'Jacuzzi Exterior', 'Fogatero Íntimo', 'Desayuno Incluido']" },
    { from: "perks: ['🍷 Botella Reserva', '🕯️ Cena Gourmet Velas', '🌹 Decoración Romántica', '♨️ Jacuzzi Pétalos']", to: "perks: ['Botella Reserva', 'Cena Gourmet a Velas', 'Decoración Romántica', 'Jacuzzi con Pétalos']" },
    { from: "perks: ['🌿 Jardín Privado', '🍳 Cocina de Huerta', '🏊 Piscina Campestre', '🌲 Baño de Bosque']", to: "perks: ['Jardín Privado', 'Cocina de Huerta', 'Piscina Campestre', 'Baño de Bosque']" },
    { from: "perks: ['🍖 Deck con Asador BBQ', '🍳 Cocina Equipada', '🏊 Acceso a Piscina', '🔥 Fogata Familiar']", to: "perks: ['Deck con Asador BBQ', 'Cocina Equipada', 'Acceso a Piscina', 'Fogata Familiar']" },
    { from: "perks: ['🪵 Plataforma Techada', '🚤 Muelle Privado', '🚿 Duchas Calientes', '🔥 Zona de Fogatas']", to: "perks: ['Plataforma Techada', 'Muelle Privado', 'Duchas Calientes', 'Zona de Fogatas']" }
];

emojiReplacements.forEach(({ from, to }) => {
    if (html.includes(from)) {
        html = html.replace(from, to);
        console.log('Replaced perks emojis successfully');
    } else {
        console.warn('Could not find perk string:', from);
    }
});

fs.writeFileSync(indexPath, html, 'utf-8');
console.log('index.html updated: all emojis removed from Alojamientos section!');
