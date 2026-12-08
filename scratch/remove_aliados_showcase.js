const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Quitar la sección #aliados-showcase
const aliadosSectionRegex = /<!--\s*Sección 2: Aliados y Santuarios Insignia Oficiales[\s\S]*?<section id="aliados-showcase"[\s\S]*?<\/section>\s*/;

if (aliadosSectionRegex.test(html)) {
    html = html.replace(aliadosSectionRegex, '');
    console.log('✓ Sección #aliados-showcase eliminada correctamente.');
} else {
    // Intento con regex más amplia
    const fallbackRegex = /<section id="aliados-showcase"[\s\S]*?<\/section>\s*/;
    if (fallbackRegex.test(html)) {
        html = html.replace(fallbackRegex, '');
        console.log('✓ Sección #aliados-showcase eliminada con fallback regex.');
    } else {
        console.error('No se pudo encontrar la sección #aliados-showcase');
        process.exit(1);
    }
}

// 2. Quitar del navbar el enlace "Aliados"
html = html.replace(/<li><a href="#aliados-showcase">Aliados<\/a><\/li>\s*/, '');
console.log('✓ Enlace "Aliados" removido del menú de navegación.');

// 3. Quitar el script del Cinematic Stage al final
const stageScriptRegex = /<script>[\s\S]*?initCinematicStage[\s\S]*?<\/script>\s*/;
if (stageScriptRegex.test(html)) {
    html = html.replace(stageScriptRegex, '');
    console.log('✓ Script interactivo de Cinematic Stage removido del pie.');
}

// 4. Actualizar cache buster
html = html.replace(/styles\.css\?v=[0-9.]+/, 'styles.css?v=9.4');

fs.writeFileSync('index.html', html, 'utf8');
console.log('=== Actualización completada: styles.css?v=9.4 ===');
