#!/usr/bin/env node
/**
 * Generates crawlable, pre-rendered Turkish SEO category landing pages
 * and sitemap.xml directly from data/products.json.
 *
 * Run: node scripts/build-seo-pages.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://mmzara.com';
const CATALOG_PATH = path.join(ROOT, 'data', 'products.json');

const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
const products = Array.isArray(catalog.products) ? catalog.products : [];
const today = new Date().toISOString().slice(0, 10);

function esc(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatTRY(val) {
    return (
        new Intl.NumberFormat('tr-TR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(Number(val) || 0) + ' ₺'
    );
}

const PAGES = [
    {
        cat: 'handles',
        slug: 'kapi-kolu.html',
        breadcrumbName: 'Kapı Kolları',
        title: 'Kapı Kolu Modelleri & Fiyatları — Alüminyum, Zamak & Mat Siyah | MMZARA METAL',
        metaDesc:
            'Aynalı, rozetli, oda, yale ve WC seçenekli 69 farklı yerli üretim alüminyum, zamak ve paslanmaz çelik kapı kolu modeli. Mat siyah ve İnox dahil 12 renk, online ve toptan satış.',
        badge: 'Kapı Kolu Koleksiyonu · 69 Model',
        h1: 'Alüminyum, Zamak &amp; Paslanmaz Çelik Kapı Kolu Modelleri',
        lead: 'Esenyurt tesislerimizde üretilen aynalı ve yuvarlak/kare rozetli kapı kolları; Mat Siyah ve İnox Boyalı dahil 12 renk ve Oda / Yale / WC kilit seçenekleriyle doğrudan üreticiden.',
        filterHref: 'products.html?cat=handles',
        guides: [
            {
                h: 'Alüminyum vs. Zamak Kapı Kolu',
                p: 'Alüminyum kapı kolları hafif, korozyona dirençli ve yoğun projelerde fiyat/performans avantajı sağlar. Zamak (çinko alaşım) kapı kolları dolgun ağırlığıyla lüks konut ve otel projelerinde tercih edilir.',
            },
            {
                h: 'Aynalı ve Rozetli Seçenekler',
                p: 'Eski ahşap ve panel kapı yenilemelerinde eski izleri kapatan Aynalı kapı kolları; modern iç kapılarda ise minimal yuvarlak veya kare Rozetli modeller öne çıkar.',
            },
            {
                h: 'Oda, Yale (Silindir) ve WC Tipleri',
                p: 'Tüm serilerimiz oda anahtarlı (Oda), silindir barel uyumlu (Yale) ve banyo/tuvalet için mandallı (WC) olarak 3 kilit tipinde sunulur.',
            },
        ],
        faqs: [
            {
                q: 'Kapı kolları kaç farklı renkte üretiliyor?',
                a: 'Albrifin, Saten, İnox, Nikel, Füme, Antik, Altın, Rose, Mat Albrifin, Mat Antik ile yeni Mat Siyah ve İnox Boyalı dahil toplam 12 renkte üretim yapıyoruz.',
            },
            {
                q: 'Bravo ve diğer serilerde toptan fiyat alabilir miyim?',
                a: 'Evet. Online fiyatı açık modellerden doğrudan PayTR ile sipariş verebilir, toptan proje adetleri için ürün kartlarındaki Teklif Al seçeneğinden teklif isteyebilirsiniz.',
            },
            {
                q: 'Kapı kolu montajı için vida ve kare mil kutuya dahil mi?',
                a: 'Evet, tüm MMZARA Metal kapı kolu setleri kapı kolu çifti, 8 mm standart kare mil ve montaj vidalarıyla birlikte eksiksiz sevk edilir.',
            },
        ],
    },
    {
        cat: 'hinges',
        slug: 'mentese.html',
        breadcrumbName: 'Menteşe Çeşitleri',
        title: 'Kapı Menteşesi Çeşitleri — Cumbalı, Yönsüz, Okka &amp; Pomel Menteşe | MMZARA METAL',
        metaDesc:
            'Ahşap, Amerikan panel, PVC ve alüminyum kapılar için 26 farklı yerli üretim menteşe modeli: Cumbalı, yönsüz, okka, pomel, kelebek ve kuyruklu menteşeler.',
        badge: 'Menteşe Koleksiyonu · 26 Model',
        h1: 'Yüksek Mukavemetli Kapı Menteşesi Çeşitleri',
        lead: 'Alüminyum, pirinç ve çelik sac gövdeli cumbalı, okka, yönsüz, pomel ve kelebek kapı menteşelerinde doğrudan üreticiden toptan ve hızlı tedarik.',
        filterHref: 'products.html?cat=hinges',
        guides: [
            {
                h: 'Yönsüz ve Cumbalı Menteşeler',
                p: 'Sağ veya sol yön ayrımı gerektirmeyen yönsüz menteşeler montaj süresini kısaltır; bilyalı mekanizmalar ağır kapılarda sürtünmesiz ve sessiz çalışma sağlar.',
            },
            {
                h: 'Pomel, Kelebek &amp; Okka Menteşe',
                p: 'Mobilya kapakları, hafif panel kapılar ve pencere kasaları için ince sac kesimli kelebek ve yüksek taşıma kapasiteli okka/pomel serileri üretiyoruz.',
            },
            {
                h: 'Korozyon &amp; Yüzey Dayanımı',
                p: 'Statik boyalı, saten nikel, krom ve sarı pirinç kaplama seçenekleri nemli alanlarda uzun ömürlü kullanım sunar.',
            },
        ],
        faqs: [
            {
                q: 'Bir iç oda kapısı için kaç adet menteşe kullanılmalıdır?',
                a: 'Standart iç oda kapılarında yükü dengeli dağıtmak ve esnemeyi önlemek için kapı başına 2 veya tercihen 3 adet menteşe önerilir.',
            },
            {
                q: 'Menteşelerde özel ölçü veya toptan alım mümkün mü?',
                a: 'Evet. Tüm 26 menteşe modelimiz için ürün penceresinden ölçü/adet seçerek doğrudan info@mmzara.com adresine teklif talebi gönderebilirsiniz.',
            },
        ],
    },
    {
        cat: 'locks',
        slug: 'kilit-barel.html',
        breadcrumbName: 'Kilit & Barel Sistemleri',
        title: 'Kapı Kilidi &amp; Barel Çeşitleri — Gömme Oda, Yale, WC Kilit | MMZARA METAL',
        metaDesc:
            '40 mm ve 45 mm gömme oda, banyo (WC) ve silindirli kapı kilitleri, pirinç güvenlik barelleri ve elektrikli otomat kilit modelleri MMZARA Metal’de.',
        badge: 'Kilit & Barel Sistemleri · 10 Model',
        h1: 'Gömme Kapı Kilitleri, Pirinç Barel &amp; Kilit Sistemleri',
        lead: 'İç ve dış kapı kollarıyla tam uyumlu 40/45 mm gömme oda, WC ve silindirli kilitler ile yüksek güvenlikli pirinç barel ve apartman otomatı çözümleri.',
        filterHref: 'products.html?cat=locks',
        guides: [
            {
                h: '40 mm ve 45 mm Gömme Kapı Kilitleri',
                p: 'Tüm oda, WC ve silindirli iç kapı kollarıyla uyumlu standart ayna/dil ölçülerine sahip sessiz mandallı gömme kilit mekanizmaları.',
            },
            {
                h: 'Pirinç Güvenlik Barelleri',
                p: '68 mm ve standart kapı kalınlıklarına uygun pirinç gövdeli, bilyalı ve yüksek anahtar kombinasyonlu silindir barel çeşitleri.',
            },
            {
                h: 'Elektrikli Kapı Otomatları',
                p: 'Apartman ve iş yeri girişleri için 12V AC/DC uyumlu, uzun ömürlü bobin yapısına sahip elektrikli kapı açma otomatları.',
            },
        ],
        faqs: [
            {
                q: 'Kapı kolu ile birlikte uyumlu kilidi nasıl seçebilirim?',
                a: 'Oda, Yale veya WC tipine göre seçtiğiniz kapı koluna aynı tipteki 40/45 mm gömme kilidimiz birebir uyum sağlar.',
            },
            {
                q: 'Barel ölçüsü alırken nelere dikkat edilmelidir?',
                a: 'Kapı kanat kalınlığına göre barel vida merkezinden sağa ve sola olan uzunluk (genellikle 34+34=68 mm veya 80 mm) ölçülmelidir.',
            },
        ],
    },
    {
        cat: 'knobs',
        slug: 'mobilya-kulpu.html',
        breadcrumbName: 'Mobilya Kulpları',
        title: 'Mobilya Kulpu &amp; Dolap Kulpu Modelleri (96mm – 512mm) | MMZARA METAL',
        metaDesc:
            'Mutfak, banyo ve vestiyer dolapları için 96 mm’den 512 mm’ye kadar Krom, İnox ve Mat Siyah alüminyum mobilya ve çekmece kulpu çeşitleri.',
        badge: 'Mobilya Kulpları · 24 Model',
        h1: 'Alüminyum Mobilya, Dolap &amp; Çekmece Kulpları',
        lead: '96 mm, 128 mm, 160 mm, 192 mm, 224 mm, 320 mm ve 512 mm delik ekseni ölçülerinde Krom, İnox ve Mat Siyah modern mobilya kulp koleksiyonu.',
        filterHref: 'products.html?cat=knobs',
        guides: [
            {
                h: 'Doğru Delik Ekseni Ölçüsü Seçimi',
                p: 'İki vida deliği merkezi arasındaki mesafe 96 mm’den 512 mm’ye kadar standarttır; mevcut dolaplarınızda aynı eksen ölçüsünü seçerek delik açmadan yenileyebilirsiniz.',
            },
            {
                h: 'Mutfak &amp; Banyo Neme Dayanımı',
                p: 'Eloksallı ve statik fırın boyalı alüminyum kulplar mutfak buharına, banyo nemine ve temizlik kimyasallarına karşı kararma yapmaz.',
            },
            {
                h: 'Kapı Kollarıyla Takım Bütünlüğü',
                p: 'Mat Siyah ve İnox mobilya kulplarımız kapı kolu renklerimizle ton uyumu sağlayarak iç mekan tasarımında bütünlük oluşturur.',
            },
        ],
        faqs: [
            {
                q: 'Mobilya kulpları hangi ölçülerde mevcut?',
                a: 'Modeline göre 96 mm, 128 mm, 160 mm, 192 mm, 224 mm, 256 mm, 320 mm ve uzun gardırop kapakları için 512 mm eksen ölçülerinde sunulmaktadır.',
            },
            {
                q: 'Montaj vidaları ürünle birlikte geliyor mu?',
                a: 'Evet, 18 mm standart MDF/sunta dolap kapaklarına uygun M4 bağlantı vidaları her kulpla birlikte gönderilir.',
            },
        ],
    },
];

function renderNavLinks(currentSlug) {
    return PAGES.map(
        (p) =>
            `<a href="${p.slug}" class="seo-cat-pill ${p.slug === currentSlug ? 'active' : ''}">${esc(p.breadcrumbName)}</a>`
    ).join('\n                        ');
}

function renderCardHtml(p, idx) {
    const isPriced = !!p.showPrice;
    const imgSrc = p.image || p.imageAyna || 'public/images/catalog/troy/pozanti-ayna.jpg';
    const altText = `${p.name} — ${p.material} ${p.code}`;
    // Modern Web Guidance (optimize-image-priority): fetchpriority="high" on first 2 cards without loading="lazy"; loading="lazy" alone below
    const imgAttrs =
        idx < 2
            ? 'fetchpriority="high" width="640" height="640"'
            : 'loading="lazy" width="640" height="640"';
    const priceHtml = isPriced
        ? `<div class="ecom-price-row">
                <span class="ecom-price">${esc(formatTRY(p.priceAyna))}</span>
                <span class="ecom-vat-note">KDV Dahil</span>
           </div>`
        : `<div class="ecom-price-row">
                <span class="ecom-quote-tag"><i class="fa-regular fa-envelope" aria-hidden="true"></i> Teklif Alınız</span>
           </div>`;
    const btnText = isPriced
        ? p.has3Step
            ? '3 Aşamalı Seç & Sepete Ekle'
            : 'Seçenekleri Seç & Sepete Ekle'
        : p.has3Step
            ? '3 Aşamalı Seç & Teklif Al'
            : 'Seçenekleri Seç & Teklif Al';

    return `<article class="ecom-card ${isPriced ? 'is-priced' : ''}" data-pid="${esc(p.id)}">
                    <div class="ecom-card-media" data-open-pid="${esc(p.id)}">
                        <img src="${esc(imgSrc)}" alt="${esc(altText)}" ${imgAttrs}>
                        <span class="ecom-badge-mat">${esc(p.material)}</span>
                        <span class="ecom-badge-code">${esc(p.code)}</span>
                    </div>
                    <div class="ecom-card-body">
                        <h2 class="ecom-card-title" data-open-pid="${esc(p.id)}">${esc(p.name)}</h2>
                        <p class="ecom-card-sub">${esc(p.description || '')}</p>
                        <div class="ecom-card-footer">
                            ${priceHtml}
                            <button type="button" class="ecom-select-btn ${isPriced ? 'btn-gold-card' : ''}" data-open-pid="${esc(p.id)}">
                                <i class="fa-solid ${isPriced ? 'fa-cart-plus' : 'fa-sliders'}" aria-hidden="true"></i>
                                <span>${esc(btnText)}</span>
                            </button>
                        </div>
                    </div>
                </article>`;
}

function buildJsonLd(page, catProducts) {
    const graph = [
        {
            '@type': 'CollectionPage',
            name: page.breadcrumbName,
            url: `${SITE}/${page.slug}`,
            description: page.metaDesc,
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${SITE}/` },
                { '@type': 'ListItem', position: 2, name: 'Ürünler', item: `${SITE}/products.html` },
                { '@type': 'ListItem', position: 3, name: page.breadcrumbName, item: `${SITE}/${page.slug}` },
            ],
        },
        {
            '@type': 'ItemList',
            numberOfItems: catProducts.length,
            itemListElement: catProducts.slice(0, 30).map((p, i) => {
                const prodNode = {
                    '@type': 'Product',
                    name: p.name,
                    sku: p.code,
                    image: `${SITE}/${p.image || p.imageAyna}`,
                    description: p.description || p.name,
                    material: p.material,
                    brand: { '@type': 'Brand', name: 'MMZARA METAL' },
                };
                if (p.showPrice && Number(p.priceAyna) > 0) {
                    prodNode.offers = {
                        '@type': 'Offer',
                        priceCurrency: 'TRY',
                        price: String(Number(p.priceAyna)),
                        availability:
                            p.inStock === false
                                ? 'https://schema.org/OutOfStock'
                                : 'https://schema.org/InStock',
                        url: `${SITE}/${page.slug}`,
                    };
                }
                return {
                    '@type': 'ListItem',
                    position: i + 1,
                    item: prodNode,
                };
            }),
        },
        {
            '@type': 'FAQPage',
            mainEntity: page.faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
        },
    ];
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/</g, '\\u003c');
}

function buildPageHtml(page) {
    const catProducts = products.filter((p) => p.category === page.cat);
    const ogImg = `${SITE}/${catProducts[0]?.image || catProducts[0]?.imageAyna || 'public/images/catalog/troy/pozanti-ayna.jpg'}`;
    const jsonLd = buildJsonLd(page, catProducts);

    return `<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${esc(page.metaDesc)}">
    <meta name="robots" content="index,follow,max-image-preview:large">
    <title>${page.title}</title>
    <link rel="canonical" href="${SITE}/${page.slug}">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="tr_TR">
    <meta property="og:site_name" content="MMZARA METAL">
    <meta property="og:title" content="${page.title}">
    <meta property="og:description" content="${esc(page.metaDesc)}">
    <meta property="og:url" content="${SITE}/${page.slug}">
    <meta property="og:image" content="${esc(ogImg)}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="icon" type="image/png" href="public/images/logo.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="ecommerce.css">
    <script type="application/ld+json">
${jsonLd}
    </script>
</head>
<body>
    <header class="main-header scrolled" id="header">
        <div class="header-container">
            <a href="index.html" class="logo-link-img" id="logo-link">
                <img src="public/images/logo.png" alt="MMZARA METAL" class="logo-img">
                <div class="logo-text-group">
                    <span class="logo-text">MMZARA</span>
                    <span class="logo-subtext">METAL</span>
                </div>
            </a>

            <nav class="nav-menu" id="nav-menu">
                <ul>
                    <li><a href="index.html#about" class="nav-link" data-tr="Hakkımızda" data-ar="من نحن" data-en="About Us">Hakkımızda</a></li>
                    <li><a href="products.html" class="nav-link active" data-tr="Ürünler" data-ar="المنتجات" data-en="Products">Ürünler</a></li>
                    <li><a href="index.html#why-us" class="nav-link" data-tr="Neden Biz?" data-ar="لماذا نحن؟" data-en="Why Us?">Neden Biz?</a></li>
                    <li><a href="index.html#contact" class="nav-link" data-tr="İletişim" data-ar="اتصل بنا" data-en="Contact">İletişim</a></li>
                </ul>
            </nav>

            <div class="header-actions">
                <div class="lang-switcher" id="lang-switcher">
                    <button type="button" class="lang-btn active" id="lang-tr" data-lang="tr">TR</button>
                    <span class="lang-divider">|</span>
                    <button type="button" class="lang-btn" id="lang-en" data-lang="en">EN</button>
                    <span class="lang-divider">|</span>
                    <button type="button" class="lang-btn" id="lang-ar" data-lang="ar">AR</button>
                </div>
                <button type="button" class="cart-nav-btn" id="cart-open-btn" aria-label="Sepeti aç">
                    <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>
                    <span class="cart-nav-label" data-tr="Sepet" data-en="Cart" data-ar="السلة">Sepet</span>
                    <span class="cart-badge" id="cart-badge">0</span>
                </button>
                <button type="button" class="mobile-toggle" id="mobile-toggle" aria-label="Toggle navigation">
                    <i class="fa-solid fa-bars"></i>
                </button>
            </div>
        </div>
    </header>

    <main class="products-page-main">
        <section class="products-section">
            <div class="section-container">
                <nav class="seo-breadcrumb" aria-label="İçerik konumu">
                    <a href="index.html">Ana Sayfa</a>
                    <span aria-hidden="true">/</span>
                    <a href="products.html">Ürünler</a>
                    <span aria-hidden="true">/</span>
                    <span>${esc(page.breadcrumbName)}</span>
                </nav>

                <div class="section-header-center">
                    <div class="section-badge">${esc(page.badge)}</div>
                    <h1 class="section-title">${page.h1}</h1>
                    <p class="section-subtitle">${esc(page.lead)}</p>
                    <div class="seo-cat-nav-pills">
                        ${renderNavLinks(page.slug)}
                        <a href="${esc(page.filterHref)}" class="seo-cat-pill">Filtreli Görünümde Aç <i class="fa-solid fa-sliders" aria-hidden="true"></i></a>
                    </div>
                </div>

                <div class="ecom-grid" id="seo-static-grid" style="margin-top:28px;">
                    ${catProducts.map((p, idx) => renderCardHtml(p, idx)).join('\n                    ')}
                </div>
            </div>
        </section>

        <section class="seo-guide-section" aria-labelledby="guide-heading">
            <div class="section-container">
                <div class="section-header-center">
                    <h2 class="section-title" id="guide-heading">${esc(page.breadcrumbName)} Seçim Rehberi</h2>
                </div>
                <div class="seo-guide-grid">
                    ${page.guides
                        .map(
                            (g) => `<article class="seo-guide-card">
                        <h3>${g.h}</h3>
                        <p>${esc(g.p)}</p>
                    </article>`
                        )
                        .join('\n                    ')}
                </div>
            </div>
        </section>

        <section class="seo-faq-section" aria-labelledby="cat-faq-heading">
            <div class="section-container">
                <div class="section-header-center">
                    <h2 class="section-title" id="cat-faq-heading">${esc(page.breadcrumbName)} Hakkında Sık Sorulanlar</h2>
                </div>
                <div class="seo-faq-list">
                    ${page.faqs
                        .map(
                            (f) => `<details>
                        <summary>${esc(f.q)}</summary>
                        <p>${esc(f.a)}</p>
                    </details>`
                        )
                        .join('\n                    ')}
                </div>
            </div>
        </section>
    </main>

    <footer class="main-footer">
        <div class="ecom-footer-grid">
            <div>
                <div class="footer-logo" style="margin-bottom: 14px;">
                    <img src="public/images/logo.png" alt="MMZARA METAL" class="footer-logo-img" loading="lazy">
                    <div class="logo-text-group">
                        <span class="logo-text">MMZARA</span>
                        <span class="logo-subtext">METAL</span>
                    </div>
                </div>
                <p style="font-size: 0.84rem; color: var(--color-dark-muted); line-height: 1.6;">
                    <strong style="color:#ffffff;">MM ZARA METAL SANAYİ VE TİCARET LİMİTED ŞİRKETİ</strong><br>
                    <span>Osmangazi Mah. Küçük Ayazma Cad. No: 52 A Esenyurt / İstanbul</span><br>
                    <span>Esenyurt V.D. · VKN: 6222404692</span><br>
                    <span>Telefon: <a href="tel:+905397863541" style="color: #ffffff;">+90 539 786 35 41</a></span><br>
                    <span>E-Posta: <a href="mailto:info@mmzara.com" style="color: #ffffff;">info@mmzara.com</a></span><br>
                    <span>Çalışma Saatleri: Pzt–Cmt 08:30 – 18:00</span>
                </p>
            </div>

            <div>
                <h4 class="footer-col-title">Kategoriler</h4>
                <ul class="footer-links-list">
                    <li><a href="kapi-kolu.html">Kapı Kolları (Alüminyum &amp; Zamak)</a></li>
                    <li><a href="mentese.html">Menteşe Çeşitleri</a></li>
                    <li><a href="kilit-barel.html">Kilit &amp; Barel Sistemleri</a></li>
                    <li><a href="mobilya-kulpu.html">Mobilya Kulpları</a></li>
                    <li><a href="products.html">Tüm Ürün Kataloğu</a></li>
                </ul>
            </div>

            <div>
                <h4 class="footer-col-title">Yasal Bilgilendirme</h4>
                <ul class="footer-links-list">
                    <li><a href="legal.html#mesafeli-satis">Mesafeli Satış Sözleşmesi</a></li>
                    <li><a href="legal.html#on-bilgilendirme">Ön Bilgilendirme Formu</a></li>
                    <li><a href="legal.html#iptal-iade">İptal &amp; İade Koşulları</a></li>
                    <li><a href="legal.html#teslimat">Teslimat &amp; Kargo Bilgileri</a></li>
                    <li><a href="legal.html#kvkk">KVKK &amp; Gizlilik Politikası</a></li>
                    <li><a href="legal.html#cerez">Çerez Politikası</a></li>
                </ul>
            </div>

            <div>
                <h4 class="footer-col-title">Güvenli Ödeme</h4>
                <img src="public/images/paytr-logo-white.svg" alt="PayTR" class="footer-paytr-logo" width="130" height="22" loading="lazy">
                <p style="font-size: 0.82rem; color: var(--color-dark-muted); margin-bottom: 10px;">
                    PayTR güvenli ödeme altyapısı ile 256-bit SSL sertifikası ve 3D Secure korumalı alışveriş.
                </p>
                <div class="payment-badges-row">
                    <span class="pay-pill"><i class="fa-solid fa-lock"></i> 256-BIT SSL</span>
                    <span class="pay-pill">VISA</span>
                    <span class="pay-pill">MASTERCARD</span>
                    <span class="pay-pill">TROY</span>
                    <span class="pay-pill">3D SECURE</span>
                </div>
            </div>
        </div>

        <div class="footer-bottom-bar">
            <span>&copy; 2026 MMZARA METAL. Tüm hakları saklıdır.</span>
            <span>Tasarım &amp; Geliştirme: Selim Albayrak</span>
        </div>
    </footer>

    <dialog id="product-modal" class="ecom-dialog" closedby="any" aria-labelledby="pm-title">
        <div class="dialog-header">
            <h1 id="pm-title" class="dialog-title">Ürün Seçenekleri</h1>
            <form method="dialog">
                <button type="submit" class="dialog-close-btn" aria-label="Kapat" autofocus>
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
            </form>
        </div>
        <div class="configurator-body" id="pm-body"></div>
    </dialog>

    <dialog id="cart-dialog" class="cart-dialog" closedby="any" aria-labelledby="cart-title">
        <div class="dialog-header">
            <h1 id="cart-title" class="dialog-title"><i class="fa-solid fa-bag-shopping" aria-hidden="true"></i> <span id="cart-title-text">Sepetim</span></h1>
            <form method="dialog">
                <button type="submit" class="dialog-close-btn" aria-label="Sepeti kapat" autofocus>
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
            </form>
        </div>
        <div class="shipping-progress-bar" id="cart-shipping-bar"></div>
        <div class="cart-items-list" id="cart-items-list"></div>
        <div class="cart-footer" id="cart-footer"></div>
    </dialog>

    <dialog id="checkout-dialog" class="ecom-dialog checkout-dialog" closedby="closerequest" aria-labelledby="checkout-title">
        <div class="dialog-header">
            <h1 id="checkout-title" class="dialog-title"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i> <span id="checkout-title-text">Güvenli Ödeme</span></h1>
            <form method="dialog">
                <button type="submit" class="dialog-close-btn" aria-label="Ödemeyi kapat">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
            </form>
        </div>
        <div class="checkout-steps-bar" id="checkout-steps-bar">
            <div class="checkout-step-pill active" data-step="1" id="co-pill-1">1. Teslimat &amp; Fatura</div>
            <div class="checkout-step-pill" data-step="2" id="co-pill-2">2. Ödeme Yöntemi</div>
            <div class="checkout-step-pill" data-step="3" id="co-pill-3">3. Sipariş Özeti</div>
        </div>
        <div class="checkout-body" id="checkout-body"></div>
    </dialog>

    <div id="ecom-toast" class="ecom-toast" role="status" aria-live="polite"></div>

    <script src="app.js"></script>
    <script src="ecommerce.js"></script>
</body>
</html>
`;
}

for (const page of PAGES) {
    const outPath = path.join(ROOT, page.slug);
    fs.writeFileSync(outPath, buildPageHtml(page), 'utf8');
    console.log(`Generated ${page.slug}`);
}

const sitemapUrls = [
    { loc: `${SITE}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${SITE}/kapi-kolu.html`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${SITE}/mentese.html`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${SITE}/kilit-barel.html`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${SITE}/mobilya-kulpu.html`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${SITE}/products.html`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${SITE}/legal.html`, changefreq: 'monthly', priority: '0.4' },
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
    .map(
        (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');
console.log('Generated sitemap.xml');
