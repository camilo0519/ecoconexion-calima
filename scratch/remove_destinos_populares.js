const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const regex = /<!--\s*Sección Destinos Populares[\s\S]*?<section id="destinos-populares"[\s\S]*?<\/section>\s*/;

if (regex.test(html)) {
    html = html.replace(regex, '');
    html = html.replace(/styles\.css\?v=[0-9.]+/, 'styles.css?v=9.3');
    fs.writeFileSync('index.html', html, 'utf8');
    console.log('✓ Sección #destinos-populares (Pasadías Destacados) eliminada con éxito. styles.css?v=9.3');
} else {
    console.error('No se encontró el bloque');
}
