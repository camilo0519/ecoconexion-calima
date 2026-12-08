const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const oldNav1 = '<li><a href="#aliados-showcase">Aliados</a></li>\r\n                    <li><a href="#explorar">Buscar Aventuras</a></li>';
const newNav1 = '<li><a href="#explorar">Experiencias</a></li>\r\n                    <li><a href="#aliados-showcase">Aliados</a></li>';

const oldNav2 = '<li><a href="#aliados-showcase">Aliados</a></li>\n                    <li><a href="#explorar">Buscar Aventuras</a></li>';
const newNav2 = '<li><a href="#explorar">Experiencias</a></li>\n                    <li><a href="#aliados-showcase">Aliados</a></li>';

if (html.includes(oldNav1)) {
    html = html.replace(oldNav1, newNav1);
    fs.writeFileSync('index.html', html, 'utf8');
    console.log('Nav updated (CRLF)');
} else if (html.includes(oldNav2)) {
    html = html.replace(oldNav2, newNav2);
    fs.writeFileSync('index.html', html, 'utf8');
    console.log('Nav updated (LF)');
} else {
    console.log('Nav snippet not found directly, checking...');
}
