const fs = require('fs');
const path = require('path');
const https = require('https');

const IMAGES = [
    // LA HUERTA HOTEL
    {
        name: 'la-huerta-hero.jpg',
        dir: 'assets/partners/la-huerta',
        url: 'https://mlakm7krfkiq.i.optimole.com/bRKtCDo-IYF5dJAd/w:auto/h:auto/q:auto/id:5cf9e7ce33e9bc6b6aaf216ef172a080/https://lahuertahotel.com.co/Foto-Hotel-La-Huerta-scaled.jpg'
    },
    {
        name: 'la-huerta-suite.jpg',
        dir: 'assets/partners/la-huerta',
        url: 'https://mlakm7krfkiq.i.optimole.com/w:auto/h:auto/cb:Cbu2.31ec8/f:best/q:mauto/id:f50bd3422414032d3f373203665634fe/directUpload/La-huerta-hotel-fotos-Ana-Maria-82.jpeg'
    },
    {
        name: 'la-huerta-superior.jpg',
        dir: 'assets/partners/la-huerta',
        url: 'https://mlakm7krfkiq.i.optimole.com/w:auto/h:auto/cb:Cbu2.31ec8/f:best/q:mauto/id:d61970ecac0c7632e4052fc368ad63b1/directUpload/144-5R0A7182.jpg'
    },
    {
        name: 'la-huerta-cabana.jpg',
        dir: 'assets/partners/la-huerta',
        url: 'https://mlakm7krfkiq.i.optimole.com/w:auto/h:auto/cb:Cbu2.31ec8/f:best/q:mauto/id:e8fc5aa4894faf7c848112a02e213597/directUpload/83-DJI_0336.jpg'
    },
    {
        name: 'la-huerta-farm.png',
        dir: 'assets/partners/la-huerta',
        url: 'https://mlakm7krfkiq.i.optimole.com/bRKtCDo-22Hn1q_p/w:auto/h:auto/cb:Cbu2.31ec8/f:best/q:mauto/id:4be6edba7cc3cbb33ecdade1d30b8d8c/https://lahuertahotel.com.co/Inmersion-agroecologia.png'
    },
    {
        name: 'la-huerta-forest.jpg',
        dir: 'assets/partners/la-huerta',
        url: 'https://mlakm7krfkiq.i.optimole.com/w:auto/h:auto/cb:Cbu2.31ec8/f:best/q:mauto/id:0549bea05de9df233a1cd98d5eea458f/https://lahuertahotel.com.co/Avistamiento-de-aves-en-la-huerta-hotel.jpg'
    },
    {
        name: 'la-huerta-kayak.jpg',
        dir: 'assets/partners/la-huerta',
        url: 'https://mlakm7krfkiq.i.optimole.com/w:auto/h:auto/cb:Cbu2.31ec8/f:best/q:mauto/id:35a94b6a981378d01cb306e6dfe0cd7d/directUpload/55-DJI_0357.jpg'
    },

    // MYSTIC PARADISE GLAMPING
    {
        name: 'mystic-hero.webp',
        dir: 'assets/partners/mystic-paradise',
        url: 'https://www.mysticparadiseglamping.com/assets/Luxury/DJI_0016.webp'
    },
    {
        name: 'mystic-domo-vip.webp',
        dir: 'assets/partners/mystic-paradise',
        url: 'https://www.mysticparadiseglamping.com/wp-content/uploads/2024/01/img-0750-editar-1.webp'
    },
    {
        name: 'mystic-domo-celestial.webp',
        dir: 'assets/partners/mystic-paradise',
        url: 'https://www.mysticparadiseglamping.com/wp-content/uploads/2024/01/img-0753-editar-1-819x1024.webp'
    },
    {
        name: 'mystic-camping.jpg',
        dir: 'assets/partners/mystic-paradise',
        url: 'https://www.mysticparadiseglamping.com/wp-content/uploads/2024/06/DJI_0251-scaled.jpg'
    },
    {
        name: 'mystic-romance.webp',
        dir: 'assets/partners/mystic-paradise',
        url: 'https://www.mysticparadiseglamping.com/wp-content/uploads/2024/02/img-0607-1-1024x1024.webp'
    },
    {
        name: 'mystic-cine.jpeg',
        dir: 'assets/partners/mystic-paradise',
        url: 'https://www.mysticparadiseglamping.com/assets/Mystic_atardecer.jpeg'
    },
    {
        name: 'mystic-jetski.jpg',
        dir: 'assets/partners/mystic-paradise',
        url: 'https://www.mysticparadiseglamping.com/wp-content/uploads/2024/08/DJI_20240607152013_0078_D-scaled.jpg'
    }
];

function downloadFile(item) {
    return new Promise((resolve, reject) => {
        if (!fs.existsSync(item.dir)) {
            fs.mkdirSync(item.dir, { recursive: true });
        }
        const dest = path.join(item.dir, item.name);

        const req = https.get(item.url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                // Follow redirect
                https.get(res.headers.location, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (redRes) => {
                    const stream = fs.createWriteStream(dest);
                    redRes.pipe(stream);
                    stream.on('finish', () => {
                        console.log(`Saved: ${dest} (${fs.statSync(dest).size} bytes)`);
                        resolve();
                    });
                }).on('error', reject);
                return;
            }

            if (res.statusCode !== 200) {
                console.error(`Failed ${item.name}: Status ${res.statusCode}`);
                resolve();
                return;
            }

            const stream = fs.createWriteStream(dest);
            res.pipe(stream);
            stream.on('finish', () => {
                console.log(`Saved: ${dest} (${fs.statSync(dest).size} bytes)`);
                resolve();
            });
        });
        req.on('error', (err) => {
            console.error(`Error downloading ${item.name}:`, err.message);
            resolve();
        });
    });
}

async function main() {
    console.log('Starting download of official images...');
    for (const item of IMAGES) {
        await downloadFile(item);
    }
    console.log('Download complete!');
}

main();
