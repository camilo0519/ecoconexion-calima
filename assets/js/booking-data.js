/**
 * Conexión Eco Calima - Base de Datos y Lógica de Sincronización con PHP/MySQL
 * Permite la integración transparente entre el frontend y la base de datos real mediante llamadas asíncronas a api.php.
 */

let cachedProducts = [];
let cachedAddons = {};

window.formatGoogleDriveUrl = function(url) {
    if (!url || typeof url !== 'string') return url;
    const driveMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
    if (driveMatch && driveMatch[1]) {
        return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
    }
    return url;
};

const CATEGORY_ICONS = {
    todos: `
        <svg class="category-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <rect x="4" y="4" width="6" height="6" rx="1.5"></rect>
            <rect x="14" y="4" width="6" height="6" rx="1.5"></rect>
            <rect x="4" y="14" width="6" height="6" rx="1.5"></rect>
            <rect x="14" y="14" width="6" height="6" rx="1.5"></rect>
        </svg>
    `,

    glamping: `
        <svg class="category-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m3.5 21 8.5-17 8.5 17"></path>
            <path d="M12 4v17"></path>
            <path d="m8.5 21 3.5-7 3.5 7"></path>
        </svg>
    `,

    hoteles: `
        <svg class="category-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z"></path>
            <path d="m9 16 .348-.24c1.465-1.013 3.84-1.013 5.304 0L15 16"></path>
            <path d="M8 7h.01"></path>
            <path d="M16 7h.01"></path>
            <path d="M12 7h.01"></path>
            <path d="M12 11h.01"></path>
            <path d="M16 11h.01"></path>
            <path d="M8 11h.01"></path>
            <path d="M10 22v-4h4v4"></path>
        </svg>
    `,

    alojamiento: `
        <svg class="category-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M3 18v-6a2 2 0 0 1 2-2h4a3 3 0 0 1 3 3v5"></path>
            <path d="M12 18v-3a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v3"></path>
            <path d="M3 18h18"></path>
            <path d="M5 8V6.5A1.5 1.5 0 0 1 6.5 5h1A1.5 1.5 0 0 1 9 6.5V8"></path>
            <path d="M3 21v-3"></path>
            <path d="M21 21v-3"></path>
        </svg>
    `,

    pasadia: `
        <svg class="category-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M19 4C12 4 6 9.5 6 16.5"></path>
            <path d="M19 4c1 7-4.5 13-11.5 13"></path>
            <path d="M6 20c1.5-5 5-8.5 10-11"></path>
        </svg>
    `,

    paquetes: `
        <svg class="category-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M4 8l8-4 8 4-8 4-8-4z"></path>
            <path d="M4 8v8l8 4 8-4V8"></path>
            <path d="M12 12v8"></path>
            <path d="M8 6l8 4"></path>
        </svg>
    `,

    deportes: `
        <svg class="category-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M3 16c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"></path>
            <path d="M3 20c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"></path>
            <path d="M8 10l4-6 4 6"></path>
            <path d="M12 4v10"></path>
        </svg>
    `
};

const CATEGORIES = {
    "todos": {
        label: "Ver Todos",
        icon: CATEGORY_ICONS.todos
    },
    "glamping": {
        label: "Glamping Luxe",
        icon: CATEGORY_ICONS.glamping
    },
    "hoteles": {
        label: "Hoteles Boutique",
        icon: CATEGORY_ICONS.hoteles
    },
    "pasadia": {
        label: "Pasadías",
        icon: CATEGORY_ICONS.pasadia
    },
    "paquetes": {
        label: "Paquetes",
        icon: CATEGORY_ICONS.paquetes
    },
    "deportes": {
        label: "Deportes Náuticos",
        icon: CATEGORY_ICONS.deportes
    }
};

const PARTNERS_DATA = {
    'la-huerta-hotel': {
        id: 'la-huerta-hotel',
        name: 'La Huerta Hotel',
        categoryTag: 'HOTEL BOUTIQUE & TURISMO REGENERATIVO',
        rating: 4.98,
        reviewsCount: 92,
        rnt: 'RNT 192842',
        location: 'Yotoco · Reserva Forestal Lago Calima',
        coverImage: 'assets/partners/la-huerta/la-huerta-hero.jpg',
        description: 'Pionero en turismo regenerativo en el Valle del Cauca. Una experiencia de hospitalidad consciente donde los alimentos van directamente de su huerta orgánica a tu mesa, combinada con senderismo en la Reserva Forestal de Yotoco, spa holístico y kayaks en aguas calmas.',
        website: 'https://lahuertahotel.com.co/',
        badge: 'Aliado Oficial Insignia',
        stats: [
            { label: 'Filosofía', value: '100% Farm-to-Table' },
            { label: 'Ubicación', value: 'Reserva Forestal Yotoco' },
            { label: 'Portafolio', value: 'Suites, Spa y Huerto' }
        ]
    },
    'mystic-paradise': {
        id: 'mystic-paradise',
        name: 'Mystic Paradise Glamping & Camping',
        categoryTag: 'GLAMPING FLOTANTE & AVENTURA NÁUTICA',
        rating: 4.95,
        reviewsCount: 84,
        rnt: 'RNT 160492',
        location: 'Darién · Muelle Exclusivo Lago Calima',
        coverImage: 'assets/partners/mystic-paradise/mystic-hero.jpg',
        description: 'El glamping más icónico sobre las aguas del Lago Calima. Domos geodésicos flotantes equipados con jacuzzi de hidromasaje privado climatizado, malla catamarán suspendida sobre el lago, veladas con cine picnic al aire libre y muelle privado para deportes náuticos.',
        website: 'https://www.mysticparadiseglamping.com/',
        badge: 'Aliado Oficial Insignia',
        stats: [
            { label: 'Arquitectura', value: 'Domos Flotantes VIP' },
            { label: 'Aventura', value: 'Muelle Privado & Jetski' },
            { label: 'Portafolio', value: 'Domos, Romance y Lago' }
        ]
    }
};

const INITIAL_FALLBACK_PRODUCTS = [
    // --- LA HUERTA HOTEL: ALOJAMIENTOS & SERVICIOS ---
    {
        id: 'hotel-la-huerta-suite-organica',
        partner_id: 'la-huerta-hotel',
        category: 'hoteles',
        service_type: 'alojamiento',
        title: 'La Huerta Hotel · Suite Deluxe Panorámica',
        subtitle: 'Balcón privado con vista abierta al lago y la reserva forestal, cama King bioclimática y desayuno de la huerta',
        rating: 4.98,
        reviews_count: 92,
        price: 380000,
        price_type: 'night',
        priceType: 'night',
        image: 'assets/partners/la-huerta/la-huerta-suite.jpg',
        max_guests: 2,
        maxGuests: 2,
        child_discount_rate: 0.4,
        features: ['Balcón Panorámico al Lago', 'Cama King Bioclimática', 'Desayuno Gourmet Orgánico', 'Piscina y Zonas Húmedas', 'Wifi de Alta Velocidad'],
        description: 'Habitación de alta gama construida bajo arquitectura bioclimática integrada al bosque de niebla. Despierta con el canto de aves endémicas y disfruta de gastronomía cosechada en el huerto orgánico propio.'
    },
    {
        id: 'hotel-la-huerta-habitacion-superior',
        partner_id: 'la-huerta-hotel',
        category: 'hoteles',
        service_type: 'alojamiento',
        title: 'La Huerta Hotel · Habitación Superior Campestre',
        subtitle: 'Confort rústico de lujo con maderas nobles, jardín interior privado y ambiente de desconexión absoluta',
        rating: 4.94,
        reviews_count: 58,
        price: 320000,
        price_type: 'night',
        priceType: 'night',
        image: 'assets/partners/la-huerta/la-huerta-superior.jpg',
        max_guests: 3,
        maxGuests: 3,
        child_discount_rate: 0.4,
        features: ['Terraza y Jardín Interior', 'Desayuno de la Huerta Incluido', 'Senderos Ecológicos Privados', 'Piscina Campestre', 'Parqueadero Privado'],
        description: 'Espacio íntimo rodeado de jardines botánicos. Diseñada para un descanso profundo en pareja o familia pequeña con comodidades de hotel boutique campestre.'
    },
    {
        id: 'hotel-la-huerta-cabana-familiar',
        partner_id: 'la-huerta-hotel',
        category: 'hoteles',
        service_type: 'alojamiento',
        title: 'La Huerta Hotel · Cabaña Campestre El Huerto (Grupos)',
        subtitle: 'Cabaña privada para familias o amigos hasta 6 personas con cocina integrada, deck exterior y zona BBQ',
        rating: 4.96,
        reviews_count: 42,
        price: 650000,
        price_type: 'night',
        priceType: 'night',
        image: 'assets/partners/la-huerta/la-huerta-cabana.jpg',
        max_guests: 6,
        maxGuests: 6,
        child_discount_rate: 0.3,
        features: ['Capacidad hasta 6 Huéspedes', 'Deck Privado con Asador BBQ', 'Cocina Totalmente Equipada', 'Desayuno Orgánico Incluido', 'Zona de Hamacas y Fogata'],
        description: 'La opción perfecta para grupos y familias. Combina la privacidad de una casa de campo con el servicio cinco estrellas, restaurante y actividades guiadas de La Huerta Hotel.'
    },
    {
        id: 'experiencia-la-huerta-farm-to-table',
        partner_id: 'la-huerta-hotel',
        category: 'pasadia',
        service_type: 'experiencia',
        title: 'La Huerta Hotel · Pasadía Regenerativo & Almuerzo Farm-to-Table',
        subtitle: 'Cosecha guiada en huerto orgánico, almuerzo gourmet de 3 tiempos, piscina campestre y senderos',
        rating: 4.99,
        reviews_count: 114,
        price: 125000,
        price_type: 'person',
        priceType: 'person',
        image: 'assets/partners/la-huerta/la-huerta-farm.png',
        max_guests: 30,
        maxGuests: 30,
        child_discount_rate: 0.3,
        features: ['Tour por el Huerto Orgánico con Agrónomo', 'Almuerzo de 3 Tiempos de la Cosecha', 'Acceso a Piscina y Zonas Húmedas', 'Póliza de Asistencia Médica'],
        description: 'Conoce de dónde viene tu comida: cosecha ingredientes frescos directamente de la tierra y disfruta de una experiencia culinaria insuperable preparada por los chefs de La Huerta.'
    },
    {
        id: 'experiencia-la-huerta-shinrin-yoku',
        partner_id: 'la-huerta-hotel',
        category: 'pasadia',
        service_type: 'bienestar',
        title: 'La Huerta Hotel · Ritual Shinrin-Yoku en Reserva de Yotoco',
        subtitle: 'Baño de bosque guiado por terapeuta certificado, meditación consciente e infusión botánica medicinal',
        rating: 5.0,
        reviews_count: 67,
        price: 95000,
        price_type: 'person',
        priceType: 'person',
        image: 'assets/partners/la-huerta/la-huerta-forest.jpg',
        max_guests: 15,
        maxGuests: 15,
        child_discount_rate: 0.0,
        features: ['Terapeuta Shinrin-Yoku Certificado', 'Entrada a la Reserva Forestal de Yotoco', 'Sesión de Meditación Guiada', 'Infusión Herbal Medicinal', 'Póliza Médica'],
        description: 'Terapia de inmersión en la selva de niebla. Reduce el estrés, fortalece el sistema inmunológico y sincroniza tus sentidos con la frecuencia de la naturaleza virgen de Yotoco.'
    },
    {
        id: 'experiencia-la-huerta-kayak-picnic',
        partner_id: 'la-huerta-hotel',
        category: 'deportes',
        service_type: 'nautica',
        title: 'La Huerta Hotel · Tour en Kayak & Picnic Flotante en el Lago',
        subtitle: 'Navegación matutina en aguas calmas de Yotoco con merienda campesina orgánica servida frente al agua',
        rating: 4.93,
        reviews_count: 48,
        price: 85000,
        price_type: 'person',
        priceType: 'person',
        image: 'assets/partners/la-huerta/la-huerta-kayak.jpg',
        max_guests: 12,
        maxGuests: 12,
        child_discount_rate: 0.2,
        features: ['Kayak Doble o Individual con Remos', 'Chaleco Salvavidas Certificado', 'Guía Náutico Acompañante', 'Canasta Picnic con Jugos Orgánicos', 'Póliza de Asistencia'],
        description: 'Navega en uno de los rincones más tranquilos y protegidos del viento en el Lago Calima. Incluye parada contemplativa con snacks saludables preparados en la huerta.'
    },

    // --- MYSTIC PARADISE GLAMPING: DOMOS, EXPERIENCIAS & DEPORTES ---
    {
        id: 'glamping-mystic-paradise-vip',
        partner_id: 'mystic-paradise',
        category: 'glamping',
        service_type: 'alojamiento',
        title: 'Mystic Paradise · Domo Flotante VIP con Jacuzzi Hidromasaje',
        subtitle: 'Domo geodésico sobre las aguas del lago con jacuzzi hidromasaje privado climatizado y malla catamarán',
        rating: 4.95,
        reviews_count: 84,
        price: 420000,
        price_type: 'night',
        priceType: 'night',
        image: 'assets/partners/mystic-paradise/mystic-flotante-vip.webp',
        max_guests: 4,
        maxGuests: 4,
        child_discount_rate: 0.5,
        features: ['Jacuzzi Privado Climatizado', 'Malla Catamarán Flotante', 'Desayuno Campestre Incluido', 'Cine Picnic Nocturno', 'Pet Friendly VIP', 'Acceso a Muelle Privado'],
        description: 'Experimenta el glamping más exclusivo del Lago Calima en Mystic Paradise. Domos geodésicos de arquitectura flotante sobre el lago, equipados con jacuzzi de hidromasaje privado, malla catamarán con vista de 360°, fogata nocturna y servicio de cine bajo las estrellas.'
    },
    {
        id: 'glamping-mystic-celestial',
        partner_id: 'mystic-paradise',
        category: 'glamping',
        service_type: 'alojamiento',
        title: 'Mystic Paradise · Domo Celestial Mirador de Estrellas',
        subtitle: 'Domo panorámico en colina alta con vista 360°, telescopio nocturno, jacuzzi exterior y fogata privada',
        rating: 4.92,
        reviews_count: 61,
        price: 380000,
        price_type: 'night',
        priceType: 'night',
        image: 'assets/partners/mystic-paradise/mystic-domo-celestial.webp',
        max_guests: 2,
        maxGuests: 2,
        child_discount_rate: 0.0,
        features: ['Vista 360° al Lago y Cordillera', 'Telescopio Astronómico Privado', 'Jacuzzi Exterior Climatizado', 'Fogata Privada con Malvaviscos', 'Desayuno Incluido'],
        description: 'Diseñado para parejas que buscan una noche mágica bajo la vía láctea. Vista panorámica desde la cama, jacuzzi calefaccionado al aire libre y fogata íntima.'
    },
    {
        id: 'glamping-mystic-camping-vip',
        partner_id: 'mystic-paradise',
        category: 'glamping',
        service_type: 'alojamiento',
        title: 'Mystic Paradise · Zona Camping Boutique Frente al Lago',
        subtitle: 'Camping con infraestructura de lujo, plataforma techada, muelle privado, duchas calientes y fogata',
        rating: 4.88,
        reviews_count: 73,
        price: 85000,
        price_type: 'person',
        priceType: 'person',
        image: 'assets/partners/mystic-paradise/mystic-camping.jpg',
        max_guests: 20,
        maxGuests: 20,
        child_discount_rate: 0.3,
        features: ['Plataforma de Madera Techada', 'Acceso Directo al Muelle y Lago', 'Batería de Baños con Ducha Caliente', 'Zona de Fogata Artesanal', 'Restaurante Bar'],
        description: 'La experiencia del camping tradicional elevada a estándares boutique. Trae tu carpa o alquila una de nuestras tiendas equipadas con colchonetas térmicas y sábanas limpias.'
    },
    {
        id: 'paquete-mystic-noche-romantica',
        partner_id: 'mystic-paradise',
        category: 'paquetes',
        service_type: 'romance',
        title: 'Mystic Paradise · Paquete Noche Romántica Inolvidable (Pareja)',
        subtitle: 'Domo decorado con rosas y velas, botella de vino reserva, cena servida en terraza y jacuzzi climatizado',
        rating: 5.0,
        reviews_count: 98,
        price: 590000,
        price_type: 'night',
        priceType: 'night',
        image: 'assets/partners/mystic-paradise/mystic-romance.webp',
        max_guests: 2,
        maxGuests: 2,
        child_discount_rate: 0.0,
        features: ['Domo Privado con Decoración Romántica', 'Botella de Vino Tinto/Blanco Reserva', 'Cena Gourmet Servida a la Luz de Velas', 'Jacuzzi con Pétalos e Hidromasaje', 'Desayuno en la Cama'],
        description: 'El plan número 1 del Lago Calima para aniversarios, pedidas de mano o escapadas de desconexión en pareja. Todo preparado al detalle para sorprender a esa persona especial.'
    },
    {
        id: 'experiencia-mystic-cine-picnic',
        partner_id: 'mystic-paradise',
        category: 'pasadia',
        service_type: 'experiencia',
        title: 'Mystic Paradise · Cine Picnic Bajo las Estrellas (Pareja)',
        subtitle: 'Pantalla gigante al aire libre junto al lago, canasta picnic gourmet, cojines y fogata artesanal',
        rating: 4.96,
        reviews_count: 53,
        price: 160000,
        price_type: 'night',
        priceType: 'night',
        image: 'assets/partners/mystic-paradise/mystic-cine.jpeg',
        max_guests: 2,
        maxGuests: 2,
        child_discount_rate: 0.0,
        features: ['Proyección de Película al Aire Libre', 'Canasta Picnic para Pareja (Tabla de Quesos & Vino)', 'Fogata Nocturna & Asador', 'Cócteles de Bienvenida'],
        description: 'Una velada cinematográfica mágica frente a las aguas del lago. Disfruta de una cartelera selecta con cobijas abrigadoras, sonido envolvente y aperitivos gourmet.'
    },
    {
        id: 'deporte-mystic-jetski-safari',
        partner_id: 'mystic-paradise',
        category: 'deportes',
        service_type: 'nautica',
        title: 'Mystic Paradise · Safari Náutico en Jetski & Paddle Board',
        subtitle: 'Adrenalina pura sobre el agua: 30 min de moto acuática Yamaha + 1 hora de paddle board desde muelle privado',
        rating: 4.97,
        reviews_count: 89,
        price: 150000,
        price_type: 'person',
        priceType: 'person',
        image: 'assets/partners/mystic-paradise/mystic-jetski.jpg',
        max_guests: 10,
        maxGuests: 10,
        child_discount_rate: 0.1,
        features: ['Moto Acuática Yamaha de Alta Cilindrada (30 Min)', '1 Hora de Stand Up Paddle Board', 'Instructor Certificado y Lancha de Respaldo', 'Chalecos Salvavidas Certificados DIMAR'],
        description: 'Siente la velocidad y el viento del Lago Calima con las mejores máquinas acuáticas de la región, operadas con los más altos estándares de seguridad y salida directa desde el muelle de Mystic Paradise.'
    },
    {
        id: 'pasadia-paraiso-lago-calima',
        partner_id: 'eco-conexion',
        category: 'pasadia',
        title: 'Pasadía Paraíso Lago Calima',
        subtitle: 'Recorrido panorámico en pontón, almuerzo tradicional y visita guiada al Museo Arqueológico',
        rating: 4.9,
        reviews_count: 35,
        price: 78900,
        price_type: 'person',
        priceType: 'person',
        image: 'https://conexioneco.com/wp-content/uploads/2026/06/PONTON.webp',
        max_guests: 20,
        maxGuests: 20,
        child_discount_rate: 0.3,
        features: ['Recorrido Panorámico en Pontón (40 Min)', 'Instalaciones de Centro Campestre & Piscina', 'Museo Arqueológico Calima y Jardines', 'Desayuno Típico Completo', 'Póliza de Asistencia Médica'],
        description: 'Recorre sus paisajes y conoce su patrimonio arqueológico. Disfruta de un pasadía rodeado de naturaleza y paisajes únicos con recorrido panorámico en pontón, almuerzo tradicional en centro campestre y visita al museo.'
    },
    {
        id: 'caminata-ecologica-cascadas-el-encanto',
        partner_id: 'eco-conexion',
        category: 'pasadia',
        title: 'Caminata Ecológica Cascadas El Encanto',
        subtitle: 'Experiencia inmersiva en el bosque de niebla, baño en cascadas cristalinas y Shinrin-Yoku',
        rating: 4.9,
        reviews_count: 35,
        price: 99900,
        price_type: 'person',
        priceType: 'person',
        image: 'https://conexioneco.com/wp-content/uploads/2026/07/19-JULIO.webp',
        max_guests: 15,
        maxGuests: 15,
        child_discount_rate: 0.3,
        features: ['Circuito por 10 Hermosas Cascadas', 'Práctica de Shinrin-yoku (Baño de Bosque)', 'Mirador El Castillo', 'Intérprete Local Nativo', 'Transporte Calima - Cristalina - Calima', 'Póliza de Asistencia Médica'],
        description: 'Camina entre montañas, cruza ríos cristalinos y descubre dos cascadas escondidas en el bosque de niebla del Alto Calima. Una experiencia guiada, segura y profundamente transformadora.'
    },
    {
        id: 'pasadia-lago-calima-conexion',
        partner_id: 'eco-conexion',
        category: 'pasadia',
        title: 'Pasadía Lago Calima Conexión',
        subtitle: 'El plan ideal en pareja o amigos: paseo en pontón y navegación activa en Paddle Board o Kayak',
        rating: 4.9,
        reviews_count: 35,
        price: 146900,
        price_type: 'person',
        priceType: 'person',
        image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1200&auto=format&fit=crop',
        max_guests: 15,
        maxGuests: 15,
        child_discount_rate: 0.3,
        features: ['Recorrido en Pontón por el Lago', 'Sesión guiada en Paddle Board o Kayak', 'Almuerzo Campestre', 'Póliza de Asistencia Médica'],
        description: 'Vive una experiencia inolvidable en el Lago Calima combinando la tranquilidad del pontón con la aventura activa del Paddle Board o Kayak.'
    },
    {
        id: 'paquete-lago-calima-relax',
        partner_id: 'eco-conexion',
        category: 'paquetes',
        title: 'Paquete Lago Calima Relax (2 Días / 1 Noche)',
        subtitle: 'Alojamiento premium de 1 noche, tour en pontón, desayunos campestres y desconexión cultural',
        rating: 4.9,
        reviews_count: 35,
        price: 334900,
        price_type: 'person',
        priceType: 'person',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
        max_guests: 6,
        maxGuests: 6,
        child_discount_rate: 0.3,
        features: ['Alojamiento 1 Noche en Habitación Superior', 'Desayunos Deliciosos', 'Recorrido en Pontón', 'Visita Arqueológica', 'Seguro Integral'],
        description: 'El plan perfecto para desconectarte y compartir en pareja. Incluye alojamiento de 1 noche en habitación superior, desayunos deliciosos, recorrido en pontón y visitas arqueológicas para una desconexión cultural y física completa.'
    },
    {
        id: 'deporte-windsurf-kitesurf',
        partner_id: 'eco-conexion',
        category: 'deportes',
        title: 'Clase de Kitesurf o Windsurf con Instructor',
        subtitle: 'Clases de iniciación personalizadas en los mejores vientos del continente con lancha de apoyo',
        rating: 4.8,
        reviews_count: 31,
        price: 180000,
        price_type: 'person',
        priceType: 'person',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
        max_guests: 5,
        maxGuests: 5,
        child_discount_rate: 0.1,
        features: ['Equipo Completo Incluido', 'Instructor Certificado', 'Lancha de Apoyo', 'Chaleco Salvavidas', '1.5 Horas de Práctica'],
        description: 'Aprende a navegar en uno de los lagos con los vientos más constantes de América Latina. Clases prácticas y seguras para todos los niveles.'
    }
];

// Inicializar datos cargándolos desde la base de datos MySQL (vía api.php)
async function init() {
    try {
        const [prodRes, addonRes] = await Promise.all([
            fetch('backend/api.php?action=get_products'),
            fetch('backend/api.php?action=get_addons')
        ]);
        if (!prodRes.ok || !addonRes.ok) {
            throw new Error("Respuesta incorrecta de la API.");
        }
        const rawProducts = await prodRes.json();
        const baseList = (Array.isArray(rawProducts) && rawProducts.length > 0) ? rawProducts : INITIAL_FALLBACK_PRODUCTS;
        cachedProducts = baseList.map(p => {
            if (p.image) p.image = window.formatGoogleDriveUrl(p.image);
            if (p.gallery && Array.isArray(p.gallery)) {
                p.gallery = p.gallery.map(g => window.formatGoogleDriveUrl(g));
            }
            if (!p.priceType && p.price_type) p.priceType = p.price_type;
            if (!p.maxGuests && p.max_guests) p.maxGuests = p.max_guests;
            return p;
        });
        const addonsList = await addonRes.json();
        cachedAddons = {};
        if (Array.isArray(addonsList)) {
            addonsList.forEach(addon => {
                cachedAddons[addon.id] = addon;
            });
        }
    } catch (e) {
        console.warn("API remota no disponible localmente. Inicializando catálogo con productos locales verificados.", e);
        const storedProducts = JSON.parse(localStorage.getItem('ecocalima_custom_products'));
        const rawProducts = (Array.isArray(storedProducts) && storedProducts.length > 0) ? storedProducts : INITIAL_FALLBACK_PRODUCTS;
        cachedProducts = rawProducts.map(p => {
            if (p.image) p.image = window.formatGoogleDriveUrl(p.image);
            if (p.gallery && Array.isArray(p.gallery)) {
                p.gallery = p.gallery.map(g => window.formatGoogleDriveUrl(g));
            }
            if (!p.priceType && p.price_type) p.priceType = p.price_type;
            if (!p.maxGuests && p.max_guests) p.maxGuests = p.max_guests;
            return p;
        });
        cachedAddons = JSON.parse(localStorage.getItem('ecocalima_custom_addons')) || {};
    }
}

function getProducts(includeInactive = false) {
    if (includeInactive) {
        return cachedProducts;
    }
    return cachedProducts.filter(p => p.status !== 'inactive');
}

function getProductById(id, includeInactive = false) {
    const list = getProducts(includeInactive);
    return list.find(p => String(p.id) === String(id)) || null;
}

async function saveProduct(product) {
    try {
        const res = await fetch('backend/api.php?action=save_product', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product)
        });
        const result = await res.json();
        await init();
        return result;
    } catch (e) {
        console.error("Error al guardar producto:", e);
        return { status: 'error', message: e.message };
    }
}

async function deleteProduct(id) {
    try {
        const res = await fetch('backend/api.php?action=delete_product', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id })
        });
        const result = await res.json();
        await init();
        return result;
    } catch (e) {
        console.error("Error al eliminar producto:", e);
        return { status: 'error', message: e.message };
    }
}

function isProductOverridden(id) {
    const p = getProductById(id);
    return p ? !!p.isOverridden : false;
}

function getAddonDetails(addonId) {
    return cachedAddons[addonId] || null;
}

function getAllAddons() {
    return cachedAddons;
}

async function saveAddon(addon) {
    try {
        const res = await fetch('backend/api.php?action=save_addon', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(addon)
        });
        const result = await res.json();
        await init();
        return result;
    } catch (e) {
        console.error("Error al guardar adicional:", e);
        return { status: 'error', message: e.message };
    }
}

async function getReviews(productId, status = 'approved') {
    try {
        const params = new URLSearchParams({ action: 'get_reviews' });
        if (productId) params.set('product_id', productId);
        if (status) {
            params.set('status', status);
        } else {
            params.set('status', 'all');
        }
        const res = await fetch(`backend/api.php?${params.toString()}`);
        if (!res.ok) throw new Error("Error al cargar reseñas.");
        return await res.json();
    } catch (e) {
        console.error("Error al cargar reseñas:", e);
        return [];
    }
}

async function saveReview(review) {
    try {
        const res = await fetch('backend/api.php?action=save_review', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(review)
        });
        return await res.json();
    } catch (e) {
        console.error("Error al guardar reseña:", e);
        return { status: 'error', message: e.message };
    }
}

async function deleteReview(id) {
    try {
        const res = await fetch('backend/api.php?action=delete_review', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id })
        });
        return await res.json();
    } catch (e) {
        console.error("Error al eliminar reseña:", e);
        return { status: 'error', message: e.message };
    }
}

async function updateReviewStatus(id, status) {
    try {
        const res = await fetch('backend/api.php?action=update_review_status', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, status })
        });
        return await res.json();
    } catch (e) {
        console.error("Error al actualizar estado de reseña:", e);
        return { status: 'error', message: e.message };
    }
}

async function saveBooking(booking) {
    try {
        const res = await fetch('backend/api.php?action=save_booking', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(booking)
        });
        return await res.json();
    } catch (e) {
        console.error("Error al guardar reserva:", e);
        return { status: 'error', message: e.message };
    }
}

async function getPartners() {
    try {
        const res = await fetch('backend/api.php?action=get_partners');
        if (!res.ok) throw new Error("Error al cargar centros.");
        return await res.json();
    } catch (e) {
        console.error("Error al cargar centros:", e);
        return [];
    }
}

async function savePartner(partner) {
    try {
        const res = await fetch('backend/api.php?action=save_partner', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(partner)
        });
        return await res.json();
    } catch (e) {
        console.error("Error al guardar centro:", e);
        return { status: 'error', message: e.message };
    }
}

async function deletePartner(id) {
    try {
        const res = await fetch('backend/api.php?action=delete_partner', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id })
        });
        return await res.json();
    } catch (e) {
        console.error("Error al eliminar centro:", e);
        return { status: 'error', message: e.message };
    }
}

async function toggleProductStatus(id, status) {
    try {
        const res = await fetch('backend/api.php?action=toggle_product_status', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, status })
        });
        const result = await res.json();
        await init();
        return result;
    } catch (e) {
        console.error("Error al cambiar estado de producto:", e);
        return { status: 'error', message: e.message };
    }
}

// Exportar objetos para uso en navegadores
window.BookingData = {
    init,
    getProducts,
    getProductById,
    saveProduct,
    deleteProduct,
    toggleProductStatus,
    isProductOverridden,
    getAddonDetails,
    getAllAddons,
    saveAddon,
    saveBooking,
    getReviews,
    saveReview,
    deleteReview,
    updateReviewStatus,
    getPartners,
    savePartner,
    deletePartner,
    CATEGORIES
};
