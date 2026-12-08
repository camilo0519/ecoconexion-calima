const fs = require('fs');
const css = fs.readFileSync('assets/css/styles.css', 'utf8');

const idx = css.indexOf('.pilares-section');
if (idx !== -1) {
    console.log(css.substring(idx, idx + 1800));
} else {
    const idx2 = css.indexOf('.pilar-card');
    console.log(css.substring(idx2, idx2 + 1800));
}
