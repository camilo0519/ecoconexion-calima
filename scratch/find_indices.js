const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
console.log('servicios index:', html.indexOf('id="servicios"'));
console.log('categorias-alojamiento index:', html.indexOf('id="categorias-alojamiento"'));
