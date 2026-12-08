const fs = require('fs');
const path = require('path');

console.log('=== Applying Comprehensive User Corrections ===');

// 1. UPDATE index.html
const indexPath = 'index.html';
let indexHtml = fs.readFileSync(indexPath, 'utf8');

// Pilares / Inicio
indexHtml = indexHtml.replace(
    'Operador legal y certificado en Calima',
    'Operador turístico oficial registrado en Calima'
);
indexHtml = indexHtml.replace(
    'Seguridad certificada, guías locales nativos y turismo consciente para vivir el Lago Calima con absoluta tranquilidad.',
    'Experiencias seguras, intérpretes locales nativos y turismo consciente para vivir el Lago Calima con absoluta tranquilidad.'
);
indexHtml = indexHtml.replace(
    'Contamos con guías e intérpretes locales certificados y póliza de asistencia médica para que vivas la experiencia con total tranquilidad.',
    'Acompañamiento cercano con intérpretes locales nativos y póliza de asistencia médica para que vivas tu experiencia con total tranquilidad y respaldo.'
);
indexHtml = indexHtml.replace(
    'Guías nativos certificados',
    'Intérpretes locales nativos'
);

// Catálogo Exclusivo
indexHtml = indexHtml.replace(
    'Explora nuestra selección curada de alojamientos, pasadías y aventuras\n                    en el Lago Calima',
    'Explora nuestra selección de alojamientos, pasadías y experiencias\n                    en el Lago Calima'
);
indexHtml = indexHtml.replace(
    'Explora nuestra selección curada de alojamientos, pasadías y aventuras en el Lago Calima',
    'Explora nuestra selección de alojamientos, pasadías y experiencias en el Lago Calima'
);

// Alojamientos
indexHtml = indexHtml.replace(
    'Estadías certificadas con jacuzzi privado y vistas privilegiadas.',
    'Estadías con jacuzzi privado y vistas privilegiadas.'
);
indexHtml = indexHtml.replace(
    "tag: 'GLAMPING MIRADOR 360°'",
    "tag: 'GLAMPING MIRADOR PANORÁMICO'"
);

// Galería de Experiencias
indexHtml = indexHtml.replace(
    'Pozos de agua cristalina y senderos escondidos',
    '10 hermosas cascadas de agua cristalina y senderos escondidos'
);
indexHtml = indexHtml.replace(
    'Travesías serenas matutinas sobre las aguas del lago',
    'Travesías serenas y contemplativas sobre las aguas del lago'
);
indexHtml = indexHtml.replace(
    'Navegación panorámica y conexión con la naturaleza',
    'Navegación panorámica por las ensenadas y aguas calmas del lago'
);

// Footer
indexHtml = indexHtml.replace(
    'R.N.T. No. 192842 · Operador Certificado',
    'R.N.T. No. 192842 · Operador Oficial Registrado'
);

// Remove any remaining "pontón privado" in index.html
indexHtml = indexHtml.replace(/pontón privado/gi, 'recorrido panorámico en pontón');
indexHtml = indexHtml.replace(/ponton privado/gi, 'recorrido panorámico en pontón');

fs.writeFileSync(indexPath, indexHtml, 'utf8');
console.log('✓ index.html updated successfully!');

// 2. UPDATE assets/js/booking-data.js
const bookingDataPath = path.join('assets', 'js', 'booking-data.js');
let bookingJs = fs.readFileSync(bookingDataPath, 'utf8');

// Replace "pontón privado" with "recorrido panorámico en pontón"
bookingJs = bookingJs.replace(/pontón privado/gi, 'recorrido en pontón');
bookingJs = bookingJs.replace(/ponton privado/gi, 'recorrido en pontón');

// Replace "club campestre" with "centro campestre"
bookingJs = bookingJs.replace(/club campestre/gi, 'centro campestre');

// Update pasadia-paraiso-lago-calima
bookingJs = bookingJs.replace(
    "features: ['Recorrido Panorámico en Pontón (40 Min)', 'Museo Arqueológico Calima y Jardines', 'Desayuno Típico Completo', 'Póliza de Asistencia Médica']",
    "features: ['Recorrido Panorámico en Pontón (40 Min)', 'Instalaciones de Centro Campestre & Piscina', 'Museo Arqueológico Calima y Jardines', 'Desayuno Típico Completo', 'Póliza de Asistencia Médica']"
);
bookingJs = bookingJs.replace(
    "description: 'Recorre sus paisajes y conoce su patrimonio arqueológico. Disfruta de un pasadía rodeado de naturaleza y paisajes únicos con recorrido panorámico en pontón, almuerzo tradicional y visita al museo.'",
    "description: 'Recorre sus paisajes y conoce su patrimonio arqueológico. Disfruta de un pasadía rodeado de naturaleza y paisajes únicos con recorrido panorámico en pontón, almuerzo tradicional en centro campestre y visita al museo.'"
);

// Update caminata-ecologica-cascadas-el-encanto
bookingJs = bookingJs.replace(
    "features: ['Práctica de Shinrin-yoku (Baño de Bosque)', 'Visita 2 hermosas Cascadas', 'Mirador El Castillo', 'Intérprete Local Experto', 'Transporte Calima - Cristalina - Calima', 'Póliza de Asistencia Médica']",
    "features: ['Circuito por 10 Hermosas Cascadas', 'Práctica de Shinrin-yoku (Baño de Bosque)', 'Mirador El Castillo', 'Intérprete Local Nativo', 'Transporte Calima - Cristalina - Calima', 'Póliza de Asistencia Médica']"
);

// Remove "mirador 360" if present anywhere
bookingJs = bookingJs.replace(/mirador 360°?/gi, 'mirador panorámico');

// Clean any "curada"
bookingJs = bookingJs.replace(/curada/gi, 'exclusiva');

fs.writeFileSync(bookingDataPath, bookingJs, 'utf8');
console.log('✓ assets/js/booking-data.js updated successfully!');

// 3. UPDATE database/db_setup.sql
const dbPath = path.join('database', 'db_setup.sql');
if (fs.existsSync(dbPath)) {
    let sql = fs.readFileSync(dbPath, 'utf8');
    sql = sql.replace(/club campestre/gi, 'centro campestre');
    sql = sql.replace(/pozos naturales/gi, '10 hermosas cascadas');
    sql = sql.replace(/mirador 360°?/gi, 'mirador panorámico');
    sql = sql.replace(/pontón privado/gi, 'recorrido panorámico en pontón');
    sql = sql.replace(/Guía Local Certificado/gi, 'Intérprete Local Nativo');
    sql = sql.replace(/Guías nativos certificados/gi, 'Intérpretes locales nativos');
    fs.writeFileSync(dbPath, sql, 'utf8');
    console.log('✓ database/db_setup.sql updated successfully!');
}

// 4. UPDATE cross-nav in catalog subpages (pasadias.html, paquetes.html, alojamientos.html, aventura.html)
['pasadias.html', 'paquetes.html', 'alojamientos.html', 'aventura.html'].forEach(f => {
    if (fs.existsSync(f)) {
        let content = fs.readFileSync(f, 'utf8');
        content = content.replace(/Aventura y Agua/g, 'Deportes Náuticos');
        content = content.replace(/aventura y agua/g, 'deportes náuticos');
        content = content.replace(/club campestre/gi, 'centro campestre');
        content = content.replace(/pontón privado/gi, 'recorrido en pontón');
        content = content.replace(/pozos naturales/gi, '10 hermosas cascadas');
        content = content.replace(/curada/gi, 'exclusiva');
        fs.writeFileSync(f, content, 'utf8');
        console.log(`✓ ${f} cross-nav and texts updated!`);
    }
});

// 5. UPDATE assets/js/script.js
const scriptPath = path.join('assets', 'js', 'script.js');
let scriptJs = fs.readFileSync(scriptPath, 'utf8');
scriptJs = scriptJs.replace(/guías locales certificados/gi, 'intérpretes locales nativos');
scriptJs = scriptJs.replace(/guía local certificado/gi, 'intérprete local nativo');
scriptJs = scriptJs.replace(/guía nativo certificado/gi, 'intérprete local nativo');
scriptJs = scriptJs.replace(/club campestre/gi, 'centro campestre');
scriptJs = scriptJs.replace(/pontón privado/gi, 'recorrido en pontón');
scriptJs = scriptJs.replace(/pozos naturales/gi, '10 hermosas cascadas');
scriptJs = scriptJs.replace(/explorar bahías e islas/gi, 'navegar por las ensenadas del lago');
scriptJs = scriptJs.replace(/explorar bahias e islas/gi, 'navegar por las ensenadas del lago');
fs.writeFileSync(scriptPath, scriptJs, 'utf8');
console.log('✓ assets/js/script.js updated successfully!');

console.log('=== All Corrections Applied Successfully! ===');
