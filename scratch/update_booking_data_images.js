const fs = require('fs');

console.log('--- Updating assets/js/booking-data.js ---');
let js = fs.readFileSync('assets/js/booking-data.js', 'utf8');

// Update cover images in PARTNERS_DATA
js = js.replace(
    /coverImage:\s*'https:\/\/images\.unsplash\.com\/photo-1566073771259-6a8506099945[^']*'/g,
    "coverImage: 'assets/partners/la-huerta/la-huerta-hero.jpg'"
);
js = js.replace(
    /coverImage:\s*'https:\/\/images\.unsplash\.com\/photo-1587061949409-02df41d5e562[^']*'/g,
    "coverImage: 'assets/partners/mystic-paradise/mystic-hero.webp'"
);

// Update product images
const replacements = [
    {
        id: 'hotel-la-huerta-suite-organica',
        img: 'assets/partners/la-huerta/la-huerta-suite.jpg'
    },
    {
        id: 'hotel-la-huerta-habitacion-superior',
        img: 'assets/partners/la-huerta/la-huerta-superior.jpg'
    },
    {
        id: 'hotel-la-huerta-cabana-familiar',
        img: 'assets/partners/la-huerta/la-huerta-cabana.jpg'
    },
    {
        id: 'experiencia-la-huerta-farm-to-table',
        img: 'assets/partners/la-huerta/la-huerta-farm.png'
    },
    {
        id: 'experiencia-la-huerta-shinrin-yoku',
        img: 'assets/partners/la-huerta/la-huerta-forest.jpg'
    },
    {
        id: 'experiencia-la-huerta-kayak-picnic',
        img: 'assets/partners/la-huerta/la-huerta-kayak.jpg'
    },
    {
        id: 'glamping-mystic-paradise-vip',
        img: 'assets/partners/mystic-paradise/mystic-domo-vip.webp'
    },
    {
        id: 'glamping-mystic-celestial',
        img: 'assets/partners/mystic-paradise/mystic-domo-celestial.webp'
    },
    {
        id: 'glamping-mystic-camping-vip',
        img: 'assets/partners/mystic-paradise/mystic-camping.jpg'
    },
    {
        id: 'paquete-mystic-noche-romantica',
        img: 'assets/partners/mystic-paradise/mystic-romance.webp'
    },
    {
        id: 'experiencia-mystic-cine-picnic',
        img: 'assets/partners/mystic-paradise/mystic-cine.jpeg'
    },
    {
        id: 'deporte-mystic-jetski-safari',
        img: 'assets/partners/mystic-paradise/mystic-jetski.jpg'
    }
];

replacements.forEach(r => {
    // Find product block by id and replace image property
    const idRegex = new RegExp(`id:\\s*'${r.id}'[\\s\\S]*?image:\\s*'[^']+'`, 'g');
    js = js.replace(idRegex, (match) => {
        return match.replace(/image:\s*'[^']+'/, `image: '${r.img}'`);
    });
});

fs.writeFileSync('assets/js/booking-data.js', js, 'utf8');
console.log('booking-data.js updated with official images!');

// Update db_setup.sql
console.log('--- Updating database/db_setup.sql ---');
let sql = fs.readFileSync('database/db_setup.sql', 'utf8');

// Replace partner cover images in SQL
sql = sql.replace(
    /https:\/\/images\.unsplash\.com\/photo-1566073771259-6a8506099945[^']+/g,
    'assets/partners/la-huerta/la-huerta-hero.jpg'
);
sql = sql.replace(
    /https:\/\/images\.unsplash\.com\/photo-1587061949409-02df41d5e562[^']+/g,
    'assets/partners/mystic-paradise/mystic-hero.webp'
);

fs.writeFileSync('database/db_setup.sql', sql, 'utf8');
console.log('db_setup.sql updated!');
