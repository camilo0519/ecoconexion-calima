const fs = require('fs');
const cp = require('child_process');

console.log('=== Restaurando Secciones Perdidas (#pilares, #servicios, #destinos-populares, #explorar) e Integrando con Alojamiento ===');

// 1. Obtener el bloque original de git
const oldHtml = cp.execSync('git show origin/motor-reservas:index.html', { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });

const startIndex = oldHtml.indexOf('<section id="pilares"');
const endIndex = oldHtml.indexOf('<!-- Sección Galería de Experiencias');

if (startIndex === -1 || endIndex === -1) {
    console.error('No se pudo encontrar el bloque original en git');
    process.exit(1);
}

const originalSectionsBlock = oldHtml.substring(startIndex, endIndex).trim();

// 2. Leer index.html actual
let currentHtml = fs.readFileSync('index.html', 'utf8');

// Extraer el bloque de las dos nuevas secciones de alojamiento actuales (#categorias-alojamiento y #aliados-showcase)
const catStart = currentHtml.indexOf('<!-- Sección 1: Categorías de Alojamiento');
const catEnd = currentHtml.indexOf('<!-- Sección Galería de Experiencias');

if (catStart === -1 || catEnd === -1) {
    console.error('No se encontraron las secciones de alojamiento en el index.html actual');
    process.exit(1);
}

const accommodationBlock = currentHtml.substring(catStart, catEnd).trim();

// El nuevo contenido completo entre el Hero Trust Bar y la Galería es:
// 1. Secciones originales: #pilares, #servicios, #destinos-populares, #explorar ("Experiencias Destacadas")
// 2. Secciones nuevas de alojamiento: #categorias-alojamiento (5 story cards) + #aliados-showcase (Santuarios)
const fullCombinedBlock = `${originalSectionsBlock}\n\n    ${accommodationBlock}\n\n    `;

// Reemplazar en currentHtml: desde donde comienza el bloque de categorías hasta la galería
const replaceRegex = /<!-- Sección 1: Categorías de Alojamiento[\s\S]*?(?=<!-- Sección Galería de Experiencias)/;

if (!replaceRegex.test(currentHtml)) {
    console.error('Regex no coincidió para el reemplazo');
    process.exit(1);
}

currentHtml = currentHtml.replace(replaceRegex, fullCombinedBlock);

fs.writeFileSync('index.html', currentHtml, 'utf8');
console.log('✓ index.html actualizado con TODAS las secciones intactas en orden perfecto.');
