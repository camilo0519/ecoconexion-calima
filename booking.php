<?php
/**
 * Wrapper SSR de SEO para fichas individuales (/booking.html?product=<id>).
 * En producción, .htaccess reescribe internamente /booking.html?product=... hacia este script
 * para entregar <title>, canonical, meta tags, OpenGraph, JSON-LD y H1 específicos por producto
 * en la respuesta HTML inicial, antes de que se ejecute JavaScript.
 */
declare(strict_types=1);

$templatePath = __DIR__ . '/booking.html';
if (!is_file($templatePath)) {
    http_response_code(404);
    exit('Plantilla de reserva no encontrada.');
}

$html = file_get_contents($templatePath);
$productId = trim((string)($_GET['product'] ?? ''));

header('Content-Type: text/html; charset=UTF-8');

if ($productId === '') {
    echo $html;
    exit;
}

$product = null;
try {
    require_once __DIR__ . '/backend/config.php';
    if (isset($pdo) && $pdo instanceof PDO) {
        $stmt = $pdo->prepare(
            "SELECT p.id, p.title, p.subtitle, p.description, p.price, p.image, p.category,
                    p.rating, p.reviews_count, pa.name AS partner_name
             FROM products p
             LEFT JOIN partners pa ON p.partner_id = pa.id
             WHERE p.id = ?
             LIMIT 1"
        );
        $stmt->execute([$productId]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        if (is_array($row)) {
            $product = $row;
        }
    }
} catch (\Throwable $e) {
    $product = null;
}

if (!$product) {
    // Evitar indexación de parámetros inexistentes como contenido duplicado
    $html = preg_replace(
        '/<meta\s+name="robots"\s+content="[^"]*"\s*>/i',
        '<meta name="robots" content="noindex, follow">',
        $html,
        1
    );
    echo $html;
    exit;
}

$esc = static fn(string $val): string => htmlspecialchars($val, ENT_QUOTES | ENT_HTML5, 'UTF-8');

$conciseSubtitle = static function (string $text): string {
    $clean = trim((string)preg_replace('/\s+/u', ' ', strip_tags($text)));
    if ($clean === '') {
        return '';
    }
    if (mb_strlen($clean, 'UTF-8') <= 160) {
        return $clean;
    }
    if (preg_match('/^[^.!?]+[.!?]/u', $clean, $m)) {
        $first = trim($m[0]);
        if (mb_strlen($first, 'UTF-8') <= 180) {
            return $first;
        }
    }
    $clipped = mb_substr($clean, 0, 155, 'UTF-8');
    $clipped = trim((string)preg_replace('/\s+\S*$/u', '', $clipped));
    return ($clipped !== '' ? $clipped : mb_substr($clean, 0, 155, 'UTF-8')) . '…';
};

$baseUrl = 'https://conexioneco.com';
$cleanTitle = trim((string)($product['title'] ?? '')) ?: 'Experiencia Lago Calima';
$rawSub = trim((string)($product['subtitle'] ?? ''));
if ($rawSub === '') {
    $rawSub = trim((string)($product['description'] ?? ''));
}
$heroSubtitle = $conciseSubtitle($rawSub);
$metaDesc = $heroSubtitle !== ''
    ? $heroSubtitle
    : ($cleanTitle . ' en el Lago Calima. Reserva directa oficial sin intermediarios con Conexión Eco Calima.');

$canonicalUrl = $baseUrl . '/booking.html?product=' . rawurlencode((string)$product['id']);

$rawImg = trim((string)($product['image'] ?? ''));
if ($rawImg === '') {
    $fullImageUrl = $baseUrl . '/assets/LOGO.webp';
} elseif (preg_match('#^https?://#i', $rawImg)) {
    $fullImageUrl = $rawImg;
} else {
    $fullImageUrl = $baseUrl . '/' . ltrim($rawImg, '/');
}

$catMap = [
    'pasadia'     => ['label' => 'Pasadías',             'url' => $baseUrl . '/pasadias.html'],
    'paquetes'    => ['label' => 'Paquetes',             'url' => $baseUrl . '/paquetes.html'],
    'alojamiento' => ['label' => 'Alojamientos',         'url' => $baseUrl . '/alojamientos.html'],
    'deportes'    => ['label' => 'Aventura y Deportes',  'url' => $baseUrl . '/aventura.html'],
];
$catKey = (string)($product['category'] ?? '');
$catInfo = $catMap[$catKey] ?? ['label' => 'Catálogo', 'url' => $baseUrl . '/index.html#explorar'];

$rating = isset($product['rating']) && (float)$product['rating'] > 0 ? number_format((float)$product['rating'], 1, '.', '') : '5.0';
$reviewsCount = isset($product['reviews_count']) && (int)$product['reviews_count'] > 0 ? (string)(int)$product['reviews_count'] : '1';
$priceInt = isset($product['price']) ? (int)$product['price'] : 0;

$schemaData = [
    '@context' => 'https://schema.org',
    '@graph' => [
        [
            '@type' => 'Product',
            'name' => $cleanTitle,
            'description' => $metaDesc,
            'image' => [$fullImageUrl],
            'offers' => [
                '@type' => 'Offer',
                'priceCurrency' => 'COP',
                'price' => $priceInt,
                'availability' => 'https://schema.org/InStock',
                'url' => $canonicalUrl,
                'validFrom' => date('Y-m-d'),
            ],
            'aggregateRating' => [
                '@type' => 'AggregateRating',
                'ratingValue' => $rating,
                'reviewCount' => $reviewsCount,
                'bestRating' => '5',
                'worstRating' => '1',
            ],
        ],
        [
            '@type' => 'BreadcrumbList',
            'itemListElement' => [
                [
                    '@type' => 'ListItem',
                    'position' => 1,
                    'name' => 'Inicio',
                    'item' => $baseUrl . '/',
                ],
                [
                    '@type' => 'ListItem',
                    'position' => 2,
                    'name' => $catInfo['label'],
                    'item' => $catInfo['url'],
                ],
                [
                    '@type' => 'ListItem',
                    'position' => 3,
                    'name' => $cleanTitle,
                    'item' => $canonicalUrl,
                ],
            ],
        ],
    ],
];
$schemaJson = json_encode($schemaData, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS);

$replaceByRegex = static function (string $pattern, callable $builder) use (&$html): void {
    $html = preg_replace_callback($pattern, $builder, $html, 1) ?? $html;
};

$pageTitle = $esc($cleanTitle . ' | Conexión Eco Calima');
$ogTitle = $esc($cleanTitle . ' | Lago Calima');
$safeDesc = $esc($metaDesc);
$safeCanonical = $esc($canonicalUrl);
$safeImage = $esc($fullImageUrl);

$replaceByRegex('/<title>.*?<\/title>/si', static fn(): string => '<title>' . $pageTitle . '</title>');
$replaceByRegex('/(<meta\s+name="description"\s+id="page-meta-desc"\s+content=")[^"]*(")/si', static fn($m): string => $m[1] . $safeDesc . $m[2]);
$replaceByRegex('/(<link\s+rel="canonical"\s+id="page-canonical"\s+href=")[^"]*(")/si', static fn($m): string => $m[1] . $safeCanonical . $m[2]);
$replaceByRegex('/(<meta\s+property="og:title"\s+id="og-title"\s+content=")[^"]*(")/si', static fn($m): string => $m[1] . $ogTitle . $m[2]);
$replaceByRegex('/(<meta\s+property="og:description"\s+id="og-desc"\s+content=")[^"]*(")/si', static fn($m): string => $m[1] . $safeDesc . $m[2]);
$replaceByRegex('/(<meta\s+property="og:image"\s+id="og-image"\s+content=")[^"]*(")/si', static fn($m): string => $m[1] . $safeImage . $m[2]);
$replaceByRegex('/(<meta\s+property="og:url"\s+id="og-url"\s+content=")[^"]*(")/si', static fn($m): string => $m[1] . $safeCanonical . $m[2]);
$replaceByRegex('/(<meta\s+name="twitter:title"\s+id="tw-title"\s+content=")[^"]*(")/si', static fn($m): string => $m[1] . $pageTitle . $m[2]);
$replaceByRegex('/(<meta\s+name="twitter:description"\s+id="tw-desc"\s+content=")[^"]*(")/si', static fn($m): string => $m[1] . $safeDesc . $m[2]);
$replaceByRegex('/(<meta\s+name="twitter:image"\s+id="tw-image"\s+content=")[^"]*(")/si', static fn($m): string => $m[1] . $safeImage . $m[2]);
$replaceByRegex('/(<script\s+type="application\/ld\+json"\s+id="product-schema-jsonld">).*?(<\/script>)/si', static fn($m): string => $m[1] . ($schemaJson ?: '') . $m[2]);

$replaceByRegex('/(<span\s+id="booking-breadcrumb-category">).*?(<\/span>)/si', static fn($m): string => $m[1] . $esc($catInfo['label']) . $m[2]);
$replaceByRegex('/(<h1\s+class="airbnb-product-title"\s+id="booking-page-product-name">).*?(<\/h1>)/si', static fn($m): string => $m[1] . $esc($cleanTitle) . $m[2]);
if ($heroSubtitle !== '') {
    $replaceByRegex('/(<p\s+class="booking-hero-subtitle"\s+id="booking-page-product-subtitle">).*?(<\/p>)/si', static fn($m): string => $m[1] . $esc($heroSubtitle) . $m[2]);
}

echo $html;
