const fs = require('fs');
const path = require('path');

// SVGs helper
const SVGS = {
  grid: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  leaf: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  tent: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 21 8.5-17 8.5 17"/><path d="M12 4v17"/><path d="m8.5 21 3.5-7 3.5 7"/></svg>`,
  bed: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`,
  water: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12h20"/><path d="M2 17c3.5 0 3.5 2 7 2s3.5-2 7-2 3.5 2 7 2"/><path d="M2 7c3.5 0 3.5 2 7 2s3.5-2 7-2 3.5 2 7 2"/></svg>`,
  heart: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  view: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16 3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>`,
  food: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
  tree: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m17 14-5-5-5 5h10Z"/><path d="m18 9-6-6-6 6h12Z"/><path d="M12 14v8"/></svg>`,
  fire: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  shield: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  jacuzzi: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1Z"/><path d="M6 12V5a2 2 0 0 1 2-2h1"/><path d="M4 21l1-1"/><path d="M20 21l-1-1"/></svg>`,
  movie: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="20 6 9 17 4 12"/></svg>`,
  user: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  users: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  star: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  arrowRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  whatsapp: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.176 8.176 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24-1.45 0-2.86-.38-4.1-1.11l-.29-.17-3.05.8 1.05-2.97-.19-.3a8.18 8.18 0 0 1-1.26-4.47c0-4.54 3.7-8.24 8.24-8.24h-.01zm4.5 11.66c-.25.7-.99 1.29-1.74 1.45-.51.11-1.17.2-3.41-.73-2.86-1.19-4.7-4.1-4.84-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.36c.26-.28.58-.35.77-.35.19 0 .39 0 .56.01.18.01.42-.07.66.5.25.6.86 2.09.93 2.24.08.16.13.34.02.55-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.33.33-.14.65.19.33.85 1.4 1.82 2.26 1.25 1.11 2.3 1.46 2.63 1.62.33.16.52.14.71-.08.2-.22.84-.98 1.07-1.32.22-.34.45-.28.75-.17.3.11 1.9.9 2.23 1.06.33.16.55.25.63.39.08.13.08.77-.17 1.47z"/></svg>`,
  external: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  location: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  badgeCheck: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  badgeRnt: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>`
};

const PRODUCTS = [
  // 1. LA HUERTA HOTEL (FOTOS OFICIALES)
  {
    id: 'hotel-la-huerta-suite-organica',
    partner: 'la-huerta-hotel',
    partnerName: 'La Huerta Hotel',
    partnerLocation: 'Yotoco · Lago Calima',
    subfilter: 'alojamiento',
    badge: 'Suite Deluxe · Vista al Lago',
    badgeType: 'badge-gold',
    capacity: '2 Huéspedes',
    capacityIcon: 'user',
    title: 'Suite Deluxe Panorámica',
    subtitle: 'Balcón privado con vista abierta al lago y la reserva forestal, cama King bioclimática y desayuno de la huerta.',
    rating: '4.98',
    reviews: '92',
    price: '$380.000',
    unit: '/ noche',
    extra: 'Incluye desayuno gourmet orgánico de la huerta',
    image: 'assets/partners/la-huerta/la-huerta-suite.jpg',
    bullets: [
      { text: 'Balcón panorámico con vista franca al lago', icon: 'view' },
      { text: 'Cama King bajo arquitectura bioclimática', icon: 'bed' },
      { text: 'Acceso libre a piscina y zonas húmedas', icon: 'water' }
    ]
  },
  {
    id: 'hotel-la-huerta-habitacion-superior',
    partner: 'la-huerta-hotel',
    partnerName: 'La Huerta Hotel',
    partnerLocation: 'Yotoco · Lago Calima',
    subfilter: 'alojamiento',
    badge: 'Habitación Superior Campestre',
    badgeType: 'badge-nature',
    capacity: 'Hasta 3 Personas',
    capacityIcon: 'users',
    title: 'Habitación Superior Campestre',
    subtitle: 'Confort rústico de lujo con maderas nobles, terraza y jardín privado en entorno de bosque nativo.',
    rating: '4.94',
    reviews: '58',
    price: '$320.000',
    unit: '/ noche',
    extra: 'Incluye desayuno campesino y senderos',
    image: 'assets/partners/la-huerta/la-huerta-superior.jpg',
    bullets: [
      { text: 'Terraza y jardín botánico interior privado', icon: 'leaf' },
      { text: 'Desayuno orgánico preparado al momento', icon: 'food' },
      { text: 'Senderismo libre en senderos de la reserva', icon: 'tree' }
    ]
  },
  {
    id: 'hotel-la-huerta-cabana-familiar',
    partner: 'la-huerta-hotel',
    partnerName: 'La Huerta Hotel',
    partnerLocation: 'Yotoco · Lago Calima',
    subfilter: 'alojamiento',
    badge: 'Cabaña Familiar · Grupos',
    badgeType: 'badge-gold',
    capacity: 'Hasta 6 Personas',
    capacityIcon: 'users',
    title: 'Cabaña Campestre El Huerto',
    subtitle: 'Cabaña privada para familias o amigos hasta 6 personas con cocina integrada, deck exterior y zona BBQ.',
    rating: '4.96',
    reviews: '42',
    price: '$650.000',
    unit: '/ noche',
    extra: 'Privacidad total + servicios del hotel',
    image: 'assets/partners/la-huerta/la-huerta-cabana.jpg',
    bullets: [
      { text: 'Deck privado con asador BBQ y zona de fogata', icon: 'fire' },
      { text: 'Cocina equipada y comedor campestre', icon: 'food' },
      { text: 'Desayuno orgánico incluido para todos', icon: 'check' }
    ]
  },
  {
    id: 'experiencia-la-huerta-farm-to-table',
    partner: 'la-huerta-hotel',
    partnerName: 'La Huerta Hotel',
    partnerLocation: 'Yotoco · Lago Calima',
    subfilter: 'bienestar',
    badge: 'Pasadía Gourmet Regenerativo',
    badgeType: 'badge-nature',
    capacity: 'Pasadía Individual o Grupal',
    capacityIcon: 'users',
    title: 'Pasadía Farm-to-Table & Huerto',
    subtitle: 'Cosecha guiada con agrónomo en el huerto orgánico, almuerzo gourmet de 3 tiempos, piscina y senderos.',
    rating: '4.99',
    reviews: '114',
    price: '$125.000',
    unit: '/ persona',
    extra: 'Almuerzo 3 tiempos + cosecha de la huerta',
    image: 'assets/partners/la-huerta/la-huerta-farm.png',
    bullets: [
      { text: 'Recorrido interactivo y cosecha en el huerto', icon: 'leaf' },
      { text: 'Menú degustación 3 tiempos de ingredientes propios', icon: 'food' },
      { text: 'Acceso a piscina, zonas verdes y póliza médica', icon: 'shield' }
    ]
  },
  {
    id: 'experiencia-la-huerta-shinrin-yoku',
    partner: 'la-huerta-hotel',
    partnerName: 'La Huerta Hotel',
    partnerLocation: 'Yotoco · Lago Calima',
    subfilter: 'bienestar',
    badge: 'Terapia de Bosque & Spa',
    badgeType: 'badge-nature',
    capacity: 'Grupos reducidos (Máx 15)',
    capacityIcon: 'user',
    title: 'Ritual Shinrin-Yoku Baño de Bosque',
    subtitle: 'Inmersión terapéutica guiada por terapeuta certificado en la Reserva de Yotoco con meditación consciente.',
    rating: '5.0',
    reviews: '67',
    price: '$95.000',
    unit: '/ persona',
    extra: 'Guía terapeuta certificado + infusión medicinal',
    image: 'assets/partners/la-huerta/la-huerta-forest.jpg',
    bullets: [
      { text: 'Guía y terapeuta Shinrin-Yoku certificado', icon: 'tree' },
      { text: 'Entrada y senderismo en Reserva de Yotoco', icon: 'leaf' },
      { text: 'Meditación guiada e infusión botánica orgánica', icon: 'food' }
    ]
  },
  {
    id: 'experiencia-la-huerta-kayak-picnic',
    partner: 'la-huerta-hotel',
    partnerName: 'La Huerta Hotel',
    partnerLocation: 'Yotoco · Lago Calima',
    subfilter: 'nautica',
    badge: 'Aventura Náutica & Relax',
    badgeType: 'badge-gold',
    capacity: 'Individual o Pareja',
    capacityIcon: 'user',
    title: 'Kayak & Picnic Flotante en el Lago',
    subtitle: 'Navegación matutina en aguas calmas de Yotoco con merienda campesina orgánica servida frente al agua.',
    rating: '4.93',
    reviews: '48',
    price: '$85.000',
    unit: '/ persona',
    extra: 'Equipo completo + merienda campesina',
    image: 'assets/partners/la-huerta/la-huerta-kayak.jpg',
    bullets: [
      { text: 'Kayak doble o individual con remos y chalecos', icon: 'water' },
      { text: 'Canasta picnic con snacks saludables de la huerta', icon: 'food' },
      { text: 'Acompañamiento y seguro náutico certificado', icon: 'shield' }
    ]
  },

  // 2. MYSTIC PARADISE GLAMPING (FOTOS OFICIALES)
  {
    id: 'glamping-mystic-paradise-vip',
    partner: 'mystic-paradise',
    partnerName: 'Mystic Paradise Glamping',
    partnerLocation: 'Darién · Lago Calima',
    subfilter: 'alojamiento',
    badge: 'Domo Flotante · Jacuzzi VIP',
    badgeType: 'badge-gold',
    capacity: '2 a 4 Huéspedes',
    capacityIcon: 'users',
    title: 'Domo Flotante VIP con Jacuzzi',
    subtitle: 'Domo geodésico sobre el lago con jacuzzi privado climatizado, malla catamarán suspendida y desayuno.',
    rating: '4.95',
    reviews: '84',
    price: '$420.000',
    unit: '/ noche',
    extra: 'Jacuzzi climatizado + desayuno + cóctel',
    image: 'assets/partners/mystic-paradise/mystic-domo-vip.webp',
    bullets: [
      { text: 'Jacuzzi de hidromasaje privado climatizado', icon: 'jacuzzi' },
      { text: 'Malla catamarán suspendida sobre el lago', icon: 'view' },
      { text: 'Pet Friendly VIP y acceso a muelle náutico', icon: 'check' }
    ]
  },
  {
    id: 'glamping-mystic-celestial',
    partner: 'mystic-paradise',
    partnerName: 'Mystic Paradise Glamping',
    partnerLocation: 'Darién · Lago Calima',
    subfilter: 'alojamiento',
    badge: 'Domo Mirador · Vista 360°',
    badgeType: 'badge-gold',
    capacity: '2 Huéspedes (Pareja)',
    capacityIcon: 'user',
    title: 'Domo Celestial Mirador de Estrellas',
    subtitle: 'Domo panorámico en colina alta con vista 360°, telescopio astronómico nocturno, jacuzzi exterior y fogata.',
    rating: '4.92',
    reviews: '61',
    price: '$380.000',
    unit: '/ noche',
    extra: 'Telescopio + jacuzzi exterior + fogata',
    image: 'assets/partners/mystic-paradise/mystic-domo-celestial.webp',
    bullets: [
      { text: 'Telescopio astronómico para avistamiento nocturno', icon: 'view' },
      { text: 'Jacuzzi calefaccionado con vista panorámica', icon: 'jacuzzi' },
      { text: 'Fogata privada con malvaviscos y desayuno', icon: 'fire' }
    ]
  },
  {
    id: 'glamping-mystic-camping-vip',
    partner: 'mystic-paradise',
    partnerName: 'Mystic Paradise Glamping',
    partnerLocation: 'Darién · Lago Calima',
    subfilter: 'alojamiento',
    badge: 'Camping Boutique · Frente al Lago',
    badgeType: 'badge-nature',
    capacity: 'Camping Familiar / Amigos',
    capacityIcon: 'users',
    title: 'Zona Camping Boutique Frente al Lago',
    subtitle: 'Camping con plataforma techada, muelle privado, baños de agua caliente, asador y zona de fogata.',
    rating: '4.88',
    reviews: '73',
    price: '$85.000',
    unit: '/ persona',
    extra: 'Plataforma techada + duchas calientes',
    image: 'assets/partners/mystic-paradise/mystic-camping.jpg',
    bullets: [
      { text: 'Plataforma techada de madera para carpas', icon: 'tree' },
      { text: 'Batería de baños impecables con ducha caliente', icon: 'water' },
      { text: 'Acceso directo a muelle privado y restaurante', icon: 'check' }
    ]
  },
  {
    id: 'paquete-mystic-noche-romantica',
    partner: 'mystic-paradise',
    partnerName: 'Mystic Paradise Glamping',
    partnerLocation: 'Darién · Lago Calima',
    subfilter: 'romance',
    badge: 'Experiencia Más Vendida · Romance VIP',
    badgeType: 'badge-gold',
    capacity: 'Plan Pareja Exclusivo',
    capacityIcon: 'heart',
    title: 'Paquete Noche Romántica Inolvidable',
    subtitle: 'Domo ambientado con rosas y velas, botella de vino reserva, cena servida en terraza y jacuzzi con pétalos.',
    rating: '5.0',
    reviews: '98',
    price: '$590.000',
    unit: '/ noche',
    extra: 'Cena gourmet + vino reserva + pétalos',
    image: 'assets/partners/mystic-paradise/mystic-romance.webp',
    bullets: [
      { text: 'Decoración con pétalos de rosas y velas aromáticas', icon: 'heart' },
      { text: 'Botella de vino reserva + cena gourmet para 2', icon: 'food' },
      { text: 'Jacuzzi climatizado con espuma e hidromasaje', icon: 'jacuzzi' }
    ]
  },
  {
    id: 'experiencia-mystic-cine-picnic',
    partner: 'mystic-paradise',
    partnerName: 'Mystic Paradise Glamping',
    partnerLocation: 'Darién · Lago Calima',
    subfilter: 'romance',
    badge: 'Noche Mágica · Al Aire Libre',
    badgeType: 'badge-nature',
    capacity: 'Plan Pareja',
    capacityIcon: 'heart',
    title: 'Cine Picnic Bajo las Estrellas',
    subtitle: 'Proyección de cine en pantalla gigante frente al lago con tabla de quesos, vino, cojines y fogata.',
    rating: '4.96',
    reviews: '53',
    price: '$160.000',
    unit: '/ noche',
    extra: 'Canasta picnic con tabla de quesos y vino',
    image: 'assets/partners/mystic-paradise/mystic-cine.jpeg',
    bullets: [
      { text: 'Pantalla gigante al aire libre frente al lago', icon: 'movie' },
      { text: 'Canasta gourmet: tabla de quesos, jamones y vino', icon: 'food' },
      { text: 'Fogata nocturna con malvaviscos y mantas térmicas', icon: 'fire' }
    ]
  },
  {
    id: 'deporte-mystic-jetski-safari',
    partner: 'mystic-paradise',
    partnerName: 'Mystic Paradise Glamping',
    partnerLocation: 'Darién · Lago Calima',
    subfilter: 'nautica',
    badge: 'Deportes Náuticos de Alta Gama',
    badgeType: 'badge-gold',
    capacity: 'Individual o Acompañante',
    capacityIcon: 'user',
    title: 'Safari Náutico en Jetski & Paddle Board',
    subtitle: 'Adrenalina en el agua: 30 min de moto acuática Yamaha + 1 hora de paddle board desde muelle privado.',
    rating: '4.97',
    reviews: '89',
    price: '$150.000',
    unit: '/ persona',
    extra: '30 min Jetski + 1 hr Paddle + Chalecos',
    image: 'assets/partners/mystic-paradise/mystic-jetski.jpg',
    bullets: [
      { text: 'Moto acuática Yamaha de alta cilindrada (30 min)', icon: 'water' },
      { text: 'Stand Up Paddle Board libre (1 hora)', icon: 'water' },
      { text: 'Instructor certificado y chalecos avalados DIMAR', icon: 'shield' }
    ]
  }
];

// Helper to render product card
function renderProductCard(p) {
  const whatsappMsg = encodeURIComponent(`Hola Conexión Eco Calima, deseo reservar el servicio "${p.title}" del aliado ${p.partnerName} (${p.price} COP). ¿Tienen disponibilidad?`);
  const whatsappUrl = `https://wa.me/573168251303?text=${whatsappMsg}`;

  const bulletsHtml = p.bullets.map(b => `
    <li class="product-bullet-item">
      <span class="bullet-icon-box">${SVGS[b.icon] || SVGS.check}</span>
      <span class="bullet-text">${b.text}</span>
    </li>
  `).join('');

  return `
    <article class="partner-inventory-card" data-partner="${p.partner}" data-subfilter="${p.subfilter}">
      <div class="product-card-media">
        <img src="${p.image}" alt="${p.title} - ${p.partnerName}" loading="lazy" class="product-card-img">
        <div class="product-media-overlay"></div>
        <div class="product-badges-wrap">
          <span class="partner-pill-badge ${p.badgeType}">
            ${SVGS.badgeCheck}
            ${p.badge}
          </span>
          <span class="partner-pill-badge badge-partner-name">
            ${p.partner === 'la-huerta-hotel' ? 'La Huerta' : 'Mystic Paradise'}
          </span>
        </div>
        <div class="product-capacity-chip">
          ${SVGS[p.capacityIcon] || SVGS.user}
          <span>${p.capacity}</span>
        </div>
      </div>
      <div class="product-card-body">
        <div class="product-header-meta">
          <span class="product-partner-location">${SVGS.location} ${p.partnerLocation}</span>
          <div class="product-rating-badge">
            <span class="rating-star">${SVGS.star}</span>
            <strong>${p.rating}</strong>
            <span class="rating-count">(${p.reviews})</span>
          </div>
        </div>
        <h4 class="product-card-title">${p.title}</h4>
        <p class="product-card-subtitle">${p.subtitle}</p>

        <ul class="product-bullets-list">
          ${bulletsHtml}
        </ul>

        <div class="product-card-footer">
          <div class="product-price-block">
            <span class="price-kicker">Tarifa Directa Oficial</span>
            <div class="price-amount-row">
              <span class="price-val">${p.price}</span>
              <span class="price-curr">COP</span>
              <span class="price-unit">${p.unit}</span>
            </div>
            <span class="price-extra-note">${p.extra}</span>
          </div>
          <div class="product-actions-group">
            <a href="booking.html?product=${p.id}" class="btn-book-primary" title="Reservar ${p.title}">
              <span>Reservar</span>
              ${SVGS.arrowRight}
            </a>
            <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp-secondary" title="Consultar por WhatsApp">
              ${SVGS.whatsapp}
              <span>Chat</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  `;
}

// Complete HTML of section (OFFICIAL IMAGES)
const aliadosHtml = `
    <!-- Sección Aliados Oficiales Insignia & Portafolio Completo -->
    <section id="aliados-showcase" class="aliados-section" aria-label="Ecosistema de Aliados Oficiales de Calima">
        <div class="container">
            <!-- Header Editorial de la Sección -->
            <div class="aliados-header-luxe">
                <span class="aliados-tagline">RED EXCLUSIVA DE ANFITRIONES VERIFICADOS · CALIMA DARIÉN &amp; YOTOCO</span>
                <h2 class="aliados-title-luxe">Ecosistema de Aliados &amp; Alojamientos Oficiales</h2>
                <p class="aliados-subtitle-luxe">
                    Reserva directamente todas las suites bioclimáticas, domos flotantes, cenas románticas, baños de bosque y aventuras náuticas de nuestros anfitriones insignia con tarifa directa garantizada.
                </p>
            </div>

            <!-- Micro-Cinta de Garantías de Aliados -->
            <div class="partner-trust-strip">
                <div class="partner-trust-item">
                    <span class="partner-trust-icon">${SVGS.shield}</span>
                    <div class="partner-trust-text">
                        <strong>Tarifa Directa Oficial</strong>
                        <span>Sin comisiones ni cobros sorpresa</span>
                    </div>
                </div>
                <div class="partner-trust-divider"></div>
                <div class="partner-trust-item">
                    <span class="partner-trust-icon">${SVGS.check}</span>
                    <div class="partner-trust-text">
                        <strong>Póliza Médica Incluida</strong>
                        <span>Asistencia en tierra y agua</span>
                    </div>
                </div>
                <div class="partner-trust-divider"></div>
                <div class="partner-trust-item">
                    <span class="partner-trust-icon">${SVGS.leaf}</span>
                    <div class="partner-trust-text">
                        <strong>Anfitriones RNT Auditados</strong>
                        <span>La Huerta Hotel · Mystic Paradise</span>
                    </div>
                </div>
            </div>

            <!-- Selector de Aliado Principal (Pestañas Superiores) -->
            <div class="partner-market-nav" role="tablist" aria-label="Seleccionar anfitrión o ver todo">
                <button class="partner-market-tab active" data-partner-tab="all" role="tab" aria-selected="true">
                    ${SVGS.grid}
                    <span>Todos los Aliados</span>
                    <span class="tab-badge-counter">12</span>
                </button>
                <button class="partner-market-tab" data-partner-tab="la-huerta-hotel" role="tab" aria-selected="false">
                    ${SVGS.leaf}
                    <span>La Huerta Hotel · Boutique &amp; Bienestar</span>
                    <span class="tab-badge-counter">6</span>
                </button>
                <button class="partner-market-tab" data-partner-tab="mystic-paradise" role="tab" aria-selected="false">
                    ${SVGS.tent}
                    <span>Mystic Paradise · Domos &amp; Náutica</span>
                    <span class="tab-badge-counter">6</span>
                </button>
            </div>

            <!-- Subfiltros por Tipo de Experiencia / Alojamiento -->
            <div class="partner-subfilters-wrapper">
                <div class="partner-subfilters" role="tablist" aria-label="Filtrar por tipo de servicio">
                    <button class="subfilter-pill active" data-subfilter="all">
                        <span>Todos los Servicios (12)</span>
                    </button>
                    <button class="subfilter-pill" data-subfilter="alojamiento">
                        ${SVGS.bed}
                        <span>Suites, Domos &amp; Cabañas (6)</span>
                    </button>
                    <button class="subfilter-pill" data-subfilter="bienestar">
                        ${SVGS.leaf}
                        <span>Bienestar &amp; Huerto Orgánico (2)</span>
                    </button>
                    <button class="subfilter-pill" data-subfilter="nautica">
                        ${SVGS.water}
                        <span>Aventura Náutica &amp; Lago (2)</span>
                    </button>
                    <button class="subfilter-pill" data-subfilter="romance">
                        ${SVGS.heart}
                        <span>Escapadas Románticas &amp; Parejas (2)</span>
                    </button>
                </div>
                <div class="partner-results-counter">
                    <span>Mostrando <strong id="partner-visible-count">12</strong> de 12 experiencias verificadas</span>
                </div>
            </div>

            <!-- Banners Destacados de los Aliados con FOTOS OFICIALES -->
            <div class="partner-banners-container">
                <!-- Banner 1: La Huerta Hotel (FOTO OFICIAL REAL) -->
                <div class="partner-banner-split" id="partner-banner-la-huerta" data-partner="la-huerta-hotel">
                    <div class="banner-split-media">
                        <img src="assets/partners/la-huerta/la-huerta-hero.jpg"
                             alt="La Huerta Hotel - Hotel Boutique y Turismo Regenerativo en Yotoco" loading="lazy" class="banner-split-img">
                        <div class="banner-split-overlay"></div>
                        <div class="banner-badges-row">
                            <span class="partner-pill-badge badge-gold">${SVGS.badgeCheck} Aliado Oficial Insignia</span>
                            <span class="partner-pill-badge badge-nature">${SVGS.badgeRnt} <span>RNT 192842</span></span>
                        </div>
                        <div class="banner-location-badge">${SVGS.location} Yotoco · Reserva Forestal Lago Calima</div>
                    </div>
                    <div class="banner-split-content">
                        <div class="banner-meta-header">
                            <span class="banner-category-label">HOTEL BOUTIQUE &amp; TURISMO REGENERATIVO</span>
                            <div class="product-rating-badge">
                                <span class="rating-star">${SVGS.star}</span>
                                <strong>4.98</strong>
                                <span class="rating-count">(92 reseñas)</span>
                            </div>
                        </div>
                        <h3 class="banner-partner-title">La Huerta Hotel</h3>
                        <p class="banner-partner-desc">
                            Pionero en turismo regenerativo en el Valle del Cauca. Vive una hospitalidad consciente en la Reserva Forestal de Yotoco, con cocina 100% de la huerta a tu mesa, rituales de baño de bosque (Shinrin-Yoku), spa holístico y kayaks en aguas calmas.
                        </p>
                        <div class="banner-highlights-grid">
                            <div class="banner-highlight-item">
                                <span class="bh-icon-box">${SVGS.food}</span>
                                <span>Cocina Farm-to-Table de la huerta propia</span>
                            </div>
                            <div class="banner-highlight-item">
                                <span class="bh-icon-box">${SVGS.tree}</span>
                                <span>Baños de Bosque en Reserva de Yotoco</span>
                            </div>
                            <div class="banner-highlight-item">
                                <span class="bh-icon-box">${SVGS.water}</span>
                                <span>Spa holístico, piscina climatizada y zonas húmedas</span>
                            </div>
                            <div class="banner-highlight-item">
                                <span class="bh-icon-box">${SVGS.leaf}</span>
                                <span>Navegación en Kayak y acceso al lago</span>
                            </div>
                        </div>
                        <div class="banner-actions-row">
                            <a href="https://lahuertahotel.com.co/" target="_blank" rel="noopener noreferrer" class="btn-partner-website">
                                <span>Sitio Oficial</span>
                                ${SVGS.external}
                            </a>
                            <a href="https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20m%C3%A1s%20informaci%C3%B3n%20sobre%20La%20Huerta%20Hotel" target="_blank" rel="noopener noreferrer" class="btn-partner-whatsapp">
                                ${SVGS.whatsapp}
                                <span>Asesor La Huerta</span>
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Banner 2: Mystic Paradise Glamping (FOTO OFICIAL REAL) -->
                <div class="partner-banner-split" id="partner-banner-mystic" data-partner="mystic-paradise">
                    <div class="banner-split-media">
                        <img src="assets/partners/mystic-paradise/mystic-hero.jpg"
                             alt="Mystic Paradise Glamping - Domos Flotantes sobre el Lago Calima" loading="lazy" class="banner-split-img">
                        <div class="banner-split-overlay"></div>
                        <div class="banner-badges-row">
                            <span class="partner-pill-badge badge-gold">${SVGS.badgeCheck} Aliado Oficial Insignia</span>
                            <span class="partner-pill-badge badge-nature">${SVGS.badgeRnt} <span>RNT 160492</span></span>
                        </div>
                        <div class="banner-location-badge">${SVGS.location} Darién · Muelle Exclusivo Lago Calima</div>
                    </div>
                    <div class="banner-split-content">
                        <div class="banner-meta-header">
                            <span class="banner-category-label">GLAMPING FLOTANTE &amp; AVENTURA NÁUTICA</span>
                            <div class="product-rating-badge">
                                <span class="rating-star">${SVGS.star}</span>
                                <strong>4.95</strong>
                                <span class="rating-count">(84 reseñas)</span>
                            </div>
                        </div>
                        <h3 class="banner-partner-title">Mystic Paradise Glamping &amp; Camping</h3>
                        <p class="banner-partner-desc">
                            El glamping más icónico sobre las aguas del Lago Calima. Domos geodésicos flotantes equipados con jacuzzi de hidromasaje privado climatizado, malla catamarán suspendida, cine picnic bajo las estrellas y muelle propio para deportes náuticos.
                        </p>
                        <div class="banner-highlights-grid">
                            <div class="banner-highlight-item">
                                <span class="bh-icon-box">${SVGS.jacuzzi}</span>
                                <span>Jacuzzi privado climatizado con vista al lago</span>
                            </div>
                            <div class="banner-highlight-item">
                                <span class="bh-icon-box">${SVGS.movie}</span>
                                <span>Cine Picnic bajo las estrellas y fogata nocturna</span>
                            </div>
                            <div class="banner-highlight-item">
                                <span class="bh-icon-box">${SVGS.water}</span>
                                <span>Muelle privado, motos acuáticas y paddle board</span>
                            </div>
                            <div class="banner-highlight-item">
                                <span class="bh-icon-box">${SVGS.check}</span>
                                <span>Pet Friendly VIP para viajar con tu mascota</span>
                            </div>
                        </div>
                        <div class="banner-actions-row">
                            <a href="https://www.mysticparadiseglamping.com/" target="_blank" rel="noopener noreferrer" class="btn-partner-website">
                                <span>Sitio Oficial</span>
                                ${SVGS.external}
                            </a>
                            <a href="https://wa.me/573168251303?text=Hola%20Conexi%C3%B3n%20Eco%20Calima,%20deseo%20m%C3%A1s%20informaci%C3%B3n%20sobre%20Mystic%20Paradise%20Glamping" target="_blank" rel="noopener noreferrer" class="btn-partner-whatsapp">
                                ${SVGS.whatsapp}
                                <span>Asesor Mystic Paradise</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Grilla de Inventario Completo con FOTOS OFICIALES -->
            <div class="partner-inventory-grid" id="partner-inventory-container">
                ${PRODUCTS.map(renderProductCard).join('\n')}
            </div>

            <!-- Estado Vacío Si Ningún Producto Coincide con Filtro -->
            <div class="partner-no-results" id="partner-no-results" style="display: none;">
                <p>No se encontraron servicios en esta combinación. Mostrando todos los alojamientos.</p>
                <button type="button" class="btn-reset-filters" id="btn-reset-partner-filters">Ver Todo el Portafolio</button>
            </div>
        </div>
    </section>
`;

// Apply updates to index.html at its current position (below #explorar)
console.log('--- Applying Official Images to index.html ---');
const indexPath = 'index.html';
let html = fs.readFileSync(indexPath, 'utf8');

const startTag = '<!-- Sección Aliados Oficiales Insignia';
const endTag = '<!-- Sección Galería de Experiencias';
const startIdx = html.indexOf(startTag);
const endIdx = html.indexOf(endTag);

if (startIdx === -1 || endIdx === -1) {
    console.error('Error: Could not locate section tags in index.html');
    process.exit(1);
}

const updatedHtml = html.substring(0, startIdx) + aliadosHtml.trim() + '\n\n    ' + html.substring(endIdx);
fs.writeFileSync(indexPath, updatedHtml, 'utf8');
console.log('Successfully updated index.html with OFFICIAL IMAGES!');
