/**
 * MMZARA METAL - E-Commerce Catalog, 3-Step Configurator, Quote/Mailto Mode, Cart & PayTR/iyzico Checkout
 */
(() => {
    const LS_OVERRIDE_KEY = 'mmzara_catalog_override';
    const LS_CART_KEY = 'mmzara_cart';
    const LS_ORDERS_KEY = 'mmzara_orders';
    const LS_PAYMENT_KEY = 'mmzara_payment_config';
    const DEFAULT_PAYTR_TOKEN_URL = 'https://mmzara-paytr.mmzara.workers.dev/api/paytr/token';

    const I18N = {
        tr: {
            searchPlaceholder: 'Model adı, ürün kodu (ör. TR101, 100, 2007) veya özellik ara...',
            sortFeatured: 'Önerilen Sıralama',
            sortPriceAsc: 'Fiyat: Düşükten Yükseğe',
            sortPriceDesc: 'Fiyat: Yüksekten Düşüğe',
            sortNameAsc: 'İsim: A - Z',
            productsListed: (n) => `${n} ürün listeleniyor`,
            allMaterials: (n) => `Tüm Hammaddeler (${n})`,
            allMaterialsShort: 'Tüm Hammaddeler',
            rosetteAll: 'Tümü',
            rosetteKare: 'Kare Rozet',
            rosetteYuvarlak: 'Yuvarlak Rozet',
            priceMinPlaceholder: 'Min ₺',
            priceMaxPlaceholder: 'Max ₺',
            filtersBtn: 'Filtreler',
            noResultsTitle: 'Eşleşen ürün bulunamadı',
            noResultsDesc: 'Filtreleri veya arama kelimesini değiştirerek tekrar deneyebilirsiniz.',
            showAllBtn: 'Tüm Ürünleri Göster',
            vatIncluded: 'KDV Dahil',
            quoteLabel: 'Teklif Alınız',
            quoteBanner: 'Teklif Üzerine Fiyatlandırılır',
            quoteNote: 'Seçtiğiniz özellikler doğrudan mailinize eklenir',
            btnSelectAdd: 'Seçenekleri Seç & Sepete Ekle',
            btnSelect3Add: '3 Aşamalı Seç & Sepete Ekle',
            btnSelectQuote: 'Seçenekleri Seç & Teklif Al',
            btnSelect3Quote: '3 Aşamalı Seç & Teklif Al',
            outOfStock: 'Stokta Yok',
            moreColors: (n) => `+${n} renk (Mat Siyah & İnox Boyalı dahil)`,
            loadMore: (add, rem) => `Daha Fazla Ürün Göster (+${add} / Kalan ${rem})`,
            showingAll: (n) => `Tüm ${n} ürün gösteriliyor`,
            step1Mount: 'Ayna mı Rozet mi?',
            mountAyna: 'Aynalı',
            mountRozet: (isKare) => `Rozetli (${isKare ? 'Kare' : 'Yuvarlak'})`,
            step2Color: 'Renk Seçimi (12 Renk)',
            step3Lock: 'Kilit Tipi Seçimi (Oda / Yale / WC)',
            stepOptModel: 'Model / Ölçü Seçimi',
            stepOptFinish: 'Kaplama / Renk Seçimi',
            lockOda: 'Oda (Anahtarlı)',
            lockYale: 'Yale (Silindirli)',
            lockWc: 'WC (Banyo / Tuvalet)',
            included: 'Dahil',
            skuLabel: 'Stok Kodu (SKU)',
            materialLabel: 'Hammadde',
            dimsLabel: 'Ölçü / Tip',
            shippingLabel: 'Teslimat',
            shippingTime: '1–3 İş Gününde Kargo',
            perPieceVat: (p) => `(${p} / adet · KDV Dahil)`,
            addToCartBtn: 'Sepete Ekle',
            emailQuoteBtn: 'E-Posta ile Teklif Al (info@mmzara.com)',
            formQuoteLink: 'İletişim Formundan Gönder',
            wholesaleLink: 'Toptan Proje Teklifi Al',
            inStockBadge: 'Stokta Mevcut · Yerli Üretim',
            addedToast: (name) => `${name} sepete eklendi`,
            cartTitle: 'Sepetim',
            freeShipWon: 'Tebrikler! Ücretsiz Kargo kazandınız.',
            freeShipRem: (rem, thr) => `Ücretsiz kargo için <strong>${rem}</strong> daha ekleyin (${thr} üzeri ücretsiz).`,
            cartEmpty: 'Sepetiniz şu an boş.',
            cartEmptySub: 'Fiyatlı ürünlerimizden sepete ekleyebilir veya diğer modeller için teklif isteyebilirsiniz.',
            subtotalLabel: 'Ara Toplam (KDV Dahil)',
            shipFeeLabel: 'Kargo Ücreti',
            freeLabel: 'Ücretsiz',
            grandTotalLabel: 'Genel Toplam',
            proceedCheckout: 'Güvenli Ödemeye Geç',
            checkoutTitle: 'Güvenli Ödeme',
            stepPill1: '1. Teslimat & Fatura',
            stepPill2: '2. Ödeme Yöntemi',
            stepPill3: '3. Sipariş Özeti',
            coFullname: 'Ad Soyad *',
            coPhone: 'Telefon *',
            coEmail: 'E-Posta *',
            coInvoiceType: 'Fatura Tipi',
            coIndiv: 'Bireysel Fatura',
            coCorp: 'Kurumsal (Şirket) Faturası',
            coCompany: 'Firma Ünvanı',
            coTax: 'Vergi Dairesi & VKN',
            coCity: 'İl *',
            coDistrict: 'İlçe *',
            coAddress: 'Açık Teslimat Adresi *',
            coSameBilling: 'Fatura adresim teslimat adresim ile aynıdır.',
            coTotalPay: 'Ödenecek Tutar:',
            coNextPayment: 'Ödeme Adımına Geç',
            coCardTab: (prov) => `Kredi / Banka Kartı (${prov} 3D)`,
            coEftTab: 'Havale / EFT',
            coPaytrInfoTitle: 'PayTR 256-Bit SSL Güvenli Ödeme Altyapısı',
            coPaytrInfoDesc: 'Sözleşmeleri onaylayıp devam ettiğinizde resmi PayTR güvenli ödeme ekranı açılır. Visa, Mastercard ve Troy kartlarınızla tek çekim veya taksitli 3D Secure ödeme yapabilirsiniz.',
            coPaytrProceedBtn: (tot) => `PayTR Güvenli Ödeme Ekranına Geç (${tot})`,
            coPaytrLoading: 'PayTR ödeme ekranı hazırlanıyor...',
            coPaytrIframeTitle: 'PayTR Güvenli Ödeme Ekranı',
            coPaytrErrGeneric: 'PayTR ödeme oturumu başlatılamadı. Lütfen bilgilerinizi kontrol edin veya Havale / EFT ile devam edin.',
            coEftTitle: 'Banka Havalesi / EFT Bilgileri',
            coEftDesc: 'Alıcı Ünvanı: <strong>MM ZARA METAL SANAYİ VE TİCARET LİMİTED ŞİRKETİ</strong><br>Açıklama: Sipariş numaranızı ödeme açıklamasına yazınız.',
            coLegal1: 'Ön Bilgilendirme Formu',
            coLegal1Tail: "'nu okudum ve onaylıyorum.",
            coLegal2a: 'Mesafeli Satış Sözleşmesi',
            coLegal2b: 'İptal/İade Koşulları',
            coLegal2Tail: "'nı kabul ediyorum.",
            coLegal3: 'KVKK Aydınlatma Metni',
            coLegal3Tail: ' kapsamında kişisel verilerimin işlenmesini onaylıyorum.',
            coBack: 'Geri Dön',
            coConfirmOrder: (tot) => `Siparişi Onayla (${tot})`,
            coDoneTitle: 'Siparişiniz Alındı!',
            coDoneSub: (id, email) => `Sipariş Numaranız: <strong>${id}</strong><br>Sipariş detaylarınız <strong>${email}</strong> adresine ve Yönetim Paneline kaydedildi.`,
            coDoneMethod: 'Ödeme Yöntemi:',
            coDoneAddr: 'Teslimat:',
            coDoneTotal: 'Toplam Tutar:',
            coBackStore: 'Mağazaya Dön',
            chipCat: 'Kategori',
            chipMat: 'Hammadde',
            chipRos: 'Rozet',
            chipSearch: 'Arama',
            chipPrice: 'Fiyat',
            chipPriced: 'Sadece Fiyatlı',
            quoteMailSubject: (name, sku) => `Teklif Talebi: ${name} (${sku})`,
            quoteMailBody: (pName, sku, variant, qty) => `Merhaba MMZARA Metal,\n\nAşağıdaki ürün için fiyat teklifi talep ediyorum:\n\nÜrün: ${pName}\nStok Kodu (SKU): ${sku}\nSeçenekler: ${variant}\nTalep Edilen Adet: ${qty}\n\nİyi çalışmalar.`,
        },
        en: {
            searchPlaceholder: 'Search model name, code (e.g. TR101, 100, 2007) or spec...',
            sortFeatured: 'Featured',
            sortPriceAsc: 'Price: Low to High',
            sortPriceDesc: 'Price: High to Low',
            sortNameAsc: 'Name: A - Z',
            productsListed: (n) => `Showing ${n} products`,
            allMaterials: (n) => `All Raw Materials (${n})`,
            allMaterialsShort: 'All Raw Materials',
            rosetteAll: 'All',
            rosetteKare: 'Square Rosette',
            rosetteYuvarlak: 'Round Rosette',
            priceMinPlaceholder: 'Min ₺',
            priceMaxPlaceholder: 'Max ₺',
            filtersBtn: 'Filters',
            noResultsTitle: 'No matching products found',
            noResultsDesc: 'Try adjusting your filters or search keyword.',
            showAllBtn: 'Show All Products',
            vatIncluded: 'VAT Included',
            quoteLabel: 'Request Quote',
            quoteBanner: 'Priced Upon Quote',
            quoteNote: 'Your selected configuration is attached directly to the email',
            btnSelectAdd: 'Select Options & Add to Cart',
            btnSelect3Add: '3-Step Configure & Add to Cart',
            btnSelectQuote: 'Select Options & Get Quote',
            btnSelect3Quote: '3-Step Configure & Get Quote',
            outOfStock: 'Out of Stock',
            moreColors: (n) => `+${n} colors (incl. Matte Black & Painted Inox)`,
            loadMore: (add, rem) => `Load More (+${add} / ${rem} left)`,
            showingAll: (n) => `Showing all ${n} products`,
            step1Mount: 'Plate or Rosette?',
            mountAyna: 'Long Plate',
            mountRozet: (isKare) => `Rosette (${isKare ? 'Square' : 'Round'})`,
            step2Color: 'Finish Color (12 Colors)',
            step3Lock: 'Lock Type (Room / Yale / WC)',
            stepOptModel: 'Size / Model Option',
            stepOptFinish: 'Finish / Color Option',
            lockOda: 'Room (Key)',
            lockYale: 'Yale (Cylinder)',
            lockWc: 'WC (Bathroom)',
            included: 'Included',
            skuLabel: 'SKU Code',
            materialLabel: 'Raw Material',
            dimsLabel: 'Dimensions / Type',
            shippingLabel: 'Shipping',
            shippingTime: 'Dispatches in 1–3 Business Days',
            perPieceVat: (p) => `(${p} / pc · VAT Incl.)`,
            addToCartBtn: 'Add to Cart',
            emailQuoteBtn: 'Request Quote via Email (info@mmzara.com)',
            formQuoteLink: 'Send via Contact Form',
            wholesaleLink: 'Wholesale Project Inquiry',
            inStockBadge: 'In Stock · Direct Manufacturer',
            addedToast: (name) => `${name} added to cart`,
            cartTitle: 'Shopping Cart',
            freeShipWon: 'Congratulations! You unlocked Free Shipping.',
            freeShipRem: (rem, thr) => `Add <strong>${rem}</strong> more for free shipping (over ${thr}).`,
            cartEmpty: 'Your cart is currently empty.',
            cartEmptySub: 'Add priced items to your cart or request an email quote for any catalog model.',
            subtotalLabel: 'Subtotal (VAT Incl.)',
            shipFeeLabel: 'Shipping',
            freeLabel: 'Free',
            grandTotalLabel: 'Total',
            proceedCheckout: 'Proceed to Secure Checkout',
            checkoutTitle: 'Secure Checkout',
            stepPill1: '1. Delivery & Billing',
            stepPill2: '2. Payment Method',
            stepPill3: '3. Order Summary',
            coFullname: 'Full Name *',
            coPhone: 'Phone *',
            coEmail: 'Email *',
            coInvoiceType: 'Invoice Type',
            coIndiv: 'Individual',
            coCorp: 'Corporate',
            coCompany: 'Company Name',
            coTax: 'Tax Office & Tax ID',
            coCity: 'City *',
            coDistrict: 'District *',
            coAddress: 'Street Address *',
            coSameBilling: 'Billing address is the same as delivery address.',
            coTotalPay: 'Total Payable:',
            coNextPayment: 'Proceed to Payment',
            coCardTab: (prov) => `Credit / Debit Card (${prov} 3D)`,
            coEftTab: 'Bank Transfer / EFT',
            coPaytrInfoTitle: 'PayTR 256-Bit SSL Secure Checkout',
            coPaytrInfoDesc: 'After accepting the agreements below, the official PayTR secure payment screen opens inside this window. Pay via 3D Secure with Visa, Mastercard, or Troy (single or installment).',
            coPaytrProceedBtn: (tot) => `Proceed to PayTR Secure Checkout (${tot})`,
            coPaytrLoading: 'Preparing PayTR payment screen...',
            coPaytrIframeTitle: 'PayTR Secure Payment Form',
            coPaytrErrGeneric: 'Could not start PayTR checkout session. Please check your details or use Bank Transfer / EFT.',
            coEftTitle: 'Bank Transfer / EFT Details',
            coEftDesc: 'Account Holder: <strong>MM ZARA METAL SANAYİ VE TİCARET LİMİTED ŞİRKETİ</strong><br>Reference: Include your order ID in the transfer description.',
            coLegal1: 'Preliminary Information Form',
            coLegal1Tail: ' — I have read and accept.',
            coLegal2a: 'Distance Sales Agreement',
            coLegal2b: 'Return & Refund Policy',
            coLegal2Tail: ' — I accept.',
            coLegal3: 'KVKK Privacy Policy',
            coLegal3Tail: ' — I consent to data processing for order fulfillment.',
            coBack: 'Back',
            coConfirmOrder: (tot) => `Confirm Order (${tot})`,
            coDoneTitle: 'Order Confirmed!',
            coDoneSub: (id, email) => `Order Number: <strong>${id}</strong><br>Your order details have been saved for <strong>${email}</strong>.`,
            coDoneMethod: 'Payment Method:',
            coDoneAddr: 'Delivery:',
            coDoneTotal: 'Total Amount:',
            coBackStore: 'Return to Store',
            chipCat: 'Category',
            chipMat: 'Material',
            chipRos: 'Rosette',
            chipSearch: 'Search',
            chipPrice: 'Price',
            chipPriced: 'Online Priced Only',
            quoteMailSubject: (name, sku) => `Quote Request: ${name} (${sku})`,
            quoteMailBody: (pName, sku, variant, qty) => `Hello MMZARA Metal,\n\nI would like to request a quote for the following item:\n\nProduct: ${pName}\nSKU: ${sku}\nConfiguration: ${variant}\nQuantity: ${qty}\n\nThank you.`,
        },
        ar: {
            searchPlaceholder: 'ابحث باسم الموديل أو الرمز (مثل TR101, 100)...',
            sortFeatured: 'الترتيب الموصى به',
            sortPriceAsc: 'السعر: من الأقل إلى الأعلى',
            sortPriceDesc: 'السعر: من الأعلى إلى الأقل',
            sortNameAsc: 'الاسم: أ - ي',
            productsListed: (n) => `عرض ${n} منتجاً`,
            allMaterials: (n) => `جميع المواد الخام (${n})`,
            allMaterialsShort: 'جميع المواد الخام',
            rosetteAll: 'الكل',
            rosetteKare: 'روزيت مربع',
            rosetteYuvarlak: 'روزيت دائري',
            priceMinPlaceholder: 'الحد الأدنى ₺',
            priceMaxPlaceholder: 'الحد الأقصى ₺',
            filtersBtn: 'تصفية',
            noResultsTitle: 'لم يتم العثور على منتجات مطابقة',
            noResultsDesc: 'جرّب تغيير عوامل التصفية أو كلمة البحث.',
            showAllBtn: 'عرض جميع المنتجات',
            vatIncluded: 'شامل الضريبة',
            quoteLabel: 'اطلب عرض سعر',
            quoteBanner: 'يتم التسعير بناءً على عرض السعر',
            quoteNote: 'تُرفق الخيارات المحددة تلقائياً في البريد الإلكتروني',
            btnSelectAdd: 'اختر المواصفات وأضف للسلة',
            btnSelect3Add: 'اختر (3 خطوات) وأضف للسلة',
            btnSelectQuote: 'اختر المواصفات واطلب عرض سعر',
            btnSelect3Quote: 'اختر (3 خطوات) واطلب عرض سعر',
            outOfStock: 'غير متوفر',
            moreColors: (n) => `+${n} ألوان (تشمل الأسود المطفي والإينوكس المطلي)`,
            loadMore: (add, rem) => `عرض المزيد (+${add} / متبقي ${rem})`,
            showingAll: (n) => `عرض جميع المنتجات (${n})`,
            step1Mount: 'لوحة أم روزيت؟',
            mountAyna: 'مع لوحة (Aynalı)',
            mountRozet: (isKare) => `روزيت (${isKare ? 'مربع' : 'دائري'})`,
            step2Color: 'اختيار اللون (12 لوناً)',
            step3Lock: 'نوع القفل (غرفة / ييل / حمام)',
            stepOptModel: 'المقاس / الموديل',
            stepOptFinish: 'الطلاء / اللون',
            lockOda: 'غرفة (مفتاح)',
            lockYale: 'ييل (أسطوانة)',
            lockWc: 'حمام (WC)',
            included: 'مشمول',
            skuLabel: 'رمز المنتج (SKU)',
            materialLabel: 'المادة الخام',
            dimsLabel: 'المقاس / النوع',
            shippingLabel: 'الشحن',
            shippingTime: 'الشحن خلال 1–3 أيام عمل',
            perPieceVat: (p) => `(${p} / قطعة · شامل الضريبة)`,
            addToCartBtn: 'أضف إلى السلة',
            emailQuoteBtn: 'طلب عرض سعر عبر البريد (info@mmzara.com)',
            formQuoteLink: 'إرسال عبر نموذج التواصل',
            wholesaleLink: 'طلب عرض سعر للمشاريع',
            inStockBadge: 'متوفر في المخزون · إنتاج محلي',
            addedToast: (name) => `تمت إضافة ${name} إلى السلة`,
            cartTitle: 'سلة التسوق',
            freeShipWon: 'تهانينا! لقد حصلت على شحن مجاني.',
            freeShipRem: (rem, thr) => `أضف <strong>${rem}</strong> للحصول على شحن مجاني (فوق ${thr}).`,
            cartEmpty: 'سلة التسوق فارغة حالياً.',
            cartEmptySub: 'يمكنك إضافة المنتجات المسعرة إلى السلة أو طلب عرض سعر لأي موديل.',
            subtotalLabel: 'المجموع الفرعي (شامل الضريبة)',
            shipFeeLabel: 'رسوم الشحن',
            freeLabel: 'مجاني',
            grandTotalLabel: 'الإجمالي الكلي',
            proceedCheckout: 'المتابعة للدفع الآمن',
            checkoutTitle: 'الدفع الآمن',
            stepPill1: '1. التوصيل والفاتورة',
            stepPill2: '2. طريقة الدفع',
            stepPill3: '3. تأكيد الطلب',
            coFullname: 'الاسم الكامل *',
            coPhone: 'رقم الهاتف *',
            coEmail: 'البريد الإلكتروني *',
            coInvoiceType: 'نوع الفاتورة',
            coIndiv: 'فاتورة فردية',
            coCorp: 'فاتورة شركة',
            coCompany: 'اسم الشركة',
            coTax: 'الدائرة الضريبية والرقم الضريبي',
            coCity: 'المدينة *',
            coDistrict: 'المنطقة *',
            coAddress: 'العنوان التفصيلي *',
            coSameBilling: 'عنوان الفاتورة مطابق لعنوان التوصيل.',
            coTotalPay: 'المبلغ المطلوب:',
            coNextPayment: 'الانتقال للدفع',
            coCardTab: (prov) => `بطاقة ائتمان / خصم (${prov} 3D)`,
            coEftTab: 'تحويل بنكي / EFT',
            coPaytrInfoTitle: 'بوابة الدفع الآمنة PayTR بتشفير 256-bit SSL',
            coPaytrInfoDesc: 'عند الموافقة على الشروط والمتابعة ستظهر شاشة الدفع الرسمية من PayTR بتقنية 3D Secure لبطاقات Visa و Mastercard و Troy.',
            coPaytrProceedBtn: (tot) => `الانتقال إلى شاشة PayTR الآمنة (${tot})`,
            coPaytrLoading: 'جاري تجهيز شاشة الدفع...',
            coPaytrIframeTitle: 'شاشة الدفع الآمنة PayTR',
            coPaytrErrGeneric: 'تعذر بدء جلسة الدفع عبر PayTR. يرجى التحقق من البيانات أو اختيار التحويل البنكي.',
            coEftTitle: 'بيانات التحويل البنكي',
            coEftDesc: 'اسم المستفيد: <strong>MM ZARA METAL SANAYİ VE TİCARET LİMİTED ŞİRKETİ</strong><br>يرجى كتابة رقم الطلب في ملاحظات التحويل.',
            coLegal1: 'نموذج المعلومات المسبقة',
            coLegal1Tail: ' — قرأت وأوافق.',
            coLegal2a: 'اتفاقية البيع عن بعد',
            coLegal2b: 'سياسة الإلغاء والإرجاع',
            coLegal2Tail: ' — أوافق عليها.',
            coLegal3: 'سياسة الخصوصية (KVKK)',
            coLegal3Tail: ' — أوافق على معالجة البيانات لإتمام الطلب.',
            coBack: 'رجوع',
            coConfirmOrder: (tot) => `تأكيد الطلب (${tot})`,
            coDoneTitle: 'تم استلام طلبك بنجاح!',
            coDoneSub: (id, email) => `رقم الطلب: <strong>${id}</strong><br>تم تسجيل تفاصيل طلبك لبريد <strong>${email}</strong>.`,
            coDoneMethod: 'طريقة الدفع:',
            coDoneAddr: 'التوصيل:',
            coDoneTotal: 'الإجمالي:',
            coBackStore: 'العودة للمتجر',
            chipCat: 'الفئة',
            chipMat: 'المادة',
            chipRos: 'الروزيت',
            chipSearch: 'بحث',
            chipPrice: 'السعر',
            chipPriced: 'المسعرة فقط',
            quoteMailSubject: (name, sku) => `طلب عرض سعر: ${name} (${sku})`,
            quoteMailBody: (pName, sku, variant, qty) => `مرحباً MMZARA Metal،\n\nأود طلب عرض سعر للمنتج التالي:\n\nالمنتج: ${pName}\nالرمز (SKU): ${sku}\nالمواصفات: ${variant}\nالكمية: ${qty}\n\nشكراً لكم.`,
        },
    };

    const CATEGORY_META = {
        all: { tr: 'Tüm Ürünler', en: 'All Products', ar: 'جميع المنتجات' },
        handles: { tr: 'Kapı Kolları', en: 'Door Handles', ar: 'مقابض الأبواب' },
        'handles-ayna': { tr: 'Aynalı Kapı Kolu', en: 'Long Plate Handles', ar: 'مقابض بلوحة' },
        'handles-rozet': { tr: 'Rozetli Kapı Kolu', en: 'Rosette Handles', ar: 'مقابض روزيت' },
        hinges: { tr: 'Menteşeler', en: 'Hinges', ar: 'المفصلات' },
        locks: { tr: 'Kilit & Barel', en: 'Locks & Barrels', ar: 'الأقفال' },
        knobs: { tr: 'Mobilya Kulpları', en: 'Furniture Handles', ar: 'مقابض الأثاث' },
        chemicals: { tr: 'Boya & Kimyasallar', en: 'Paints & Chemicals', ar: 'الدهانات والكيماويات' },
    };

    const MATERIAL_META = {
        Alüminyum: { tr: 'Alüminyum', en: 'Aluminum', ar: 'ألومنيوم' },
        Zamak: { tr: 'Zamak', en: 'Zamak', ar: 'زاماك' },
        'Zamak & Alüminyum': { tr: 'Zamak & Alüminyum', en: 'Zamak & Aluminum', ar: 'زاماك وألومنيوم' },
        'Paslanmaz Çelik': { tr: 'Paslanmaz Çelik', en: 'Stainless Steel', ar: 'فولاذ مقاوم للصدأ' },
        'Çelik / Sac': { tr: 'Çelik / Sac', en: 'Steel / Sheet', ar: 'فولاذ وصفائح' },
        Pirinç: { tr: 'Pirinç', en: 'Brass', ar: 'نحاس' },
        'Kimyasal / Boya': { tr: 'Kimyasal / Boya', en: 'Chemicals & Paint', ar: 'كيماويات ودهانات' },
    };

    const state = {
        catalog: null,
        products: [],
        colors: [],
        materials: [],
        filters: {
            category: 'all',
            material: 'all',
            rosette: 'all',
            pricedOnly: false,
            search: '',
            minPrice: '',
            maxPrice: '',
            sort: 'featured',
        },
        pageSize: 24,
        visibleCount: 24,
        cart: [],
        isLocalPreview: false,
        activeProduct: null,
        modalSel: {
            mountType: 'ayna',
            colorCode: 'C1',
            lockType: 'oda',
            option: '',
            finish: '',
            qty: 1,
        },
        checkoutStep: 1,
        checkoutData: {
            fullname: '',
            email: '',
            phone: '',
            city: '',
            district: '',
            address: '',
            invoiceType: 'bireysel',
            tcOrTax: '',
            companyName: '',
            taxOffice: '',
            sameBilling: true,
            paymentTab: 'card',
            installment: 1,
        },
        lang: localStorage.getItem('mmzara_lang') || document.documentElement.lang || 'tr',
    };

    function t() {
        return I18N[state.lang] || I18N.tr;
    }

    function trMat(m) {
        return MATERIAL_META[m]?.[state.lang] || m;
    }

    function trProductName(p) {
        if (state.lang === 'en' && p.nameEn) return p.nameEn;
        if (state.lang === 'ar' && p.nameAr) return p.nameAr;
        return p.name;
    }

    function trColorName(c) {
        if (state.lang === 'en' && c.nameEn) return c.nameEn;
        if (state.lang === 'ar' && c.nameAr) return c.nameAr;
        return c.name;
    }

    function esc(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatTRY(num) {
        return new Intl.NumberFormat('tr-TR', {
            style: 'currency',
            currency: 'TRY',
            minimumFractionDigits: 2,
        }).format(Number(num) || 0);
    }

    function showToast(msg) {
        const el = document.getElementById('ecom-toast');
        if (!el) return;
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => el.classList.remove('show'), 3200);
    }

    function getPaymentConfig() {
        try {
            const raw = localStorage.getItem(LS_PAYMENT_KEY);
            const parsed = raw ? JSON.parse(raw) : {};
            return {
                provider: parsed.provider || 'paytr',
                mode: parsed.mode || 'live',
                endpointUrl: (parsed.endpointUrl || '').trim() || DEFAULT_PAYTR_TOKEN_URL,
            };
        } catch {
            return { provider: 'paytr', mode: 'live', endpointUrl: DEFAULT_PAYTR_TOKEN_URL };
        }
    }

    function loadCart() {
        try {
            const raw = localStorage.getItem(LS_CART_KEY);
            state.cart = raw ? JSON.parse(raw) : [];
        } catch {
            state.cart = [];
        }
        updateCartBadge();
    }

    function saveCart() {
        localStorage.setItem(LS_CART_KEY, JSON.stringify(state.cart));
        updateCartBadge();
    }

    function updateCartBadge() {
        const badge = document.getElementById('cart-badge');
        if (!badge) return;
        const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
        badge.textContent = String(count);
    }

    function setupDialogFallback() {
        if (!('closedBy' in HTMLDialogElement.prototype)) {
            const outside = (e, dialog) => {
                const r = dialog.getBoundingClientRect();
                return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
            };
            for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
                let pressedOutside = false;
                dialog.addEventListener('pointerdown', (e) => {
                    pressedOutside = outside(e, dialog);
                });
                dialog.addEventListener('pointerup', (e) => {
                    if (pressedOutside && outside(e, dialog)) dialog.close();
                });
            }
        }
    }

    async function loadCatalog() {
        const res = await fetch('data/products.json', { cache: 'no-store' });
        const base = await res.json();
        let data = base;

        try {
            const overrideRaw = localStorage.getItem(LS_OVERRIDE_KEY);
            if (overrideRaw) {
                const override = JSON.parse(overrideRaw);
                if (override && Array.isArray(override.products)) {
                    data = { ...base, ...override };
                    state.isLocalPreview = true;
                }
            }
        } catch (err) {
            console.warn('Override parse failed:', err);
        }

        state.catalog = data;
        state.products = data.products || [];
        state.colors = data.colors || [];
        state.materials = data.materials || [
            'Alüminyum',
            'Zamak',
            'Zamak & Alüminyum',
            'Paslanmaz Çelik',
            'Çelik / Sac',
            'Pirinç',
            'Kimyasal / Boya',
        ];
        window.MMZARA_PAYMENT_CONFIG = getPaymentConfig();
    }

    function applyUrlFilters() {
        const params = new URLSearchParams(window.location.search);
        const cat = params.get('cat');
        const mat = params.get('mat');
        const q = params.get('q');
        if (cat && CATEGORY_META[cat]) state.filters.category = cat;
        if (mat && state.materials.includes(mat)) state.filters.material = mat;
        if (q) {
            state.filters.search = q;
            const sInp = document.getElementById('catalog-search');
            if (sInp) sInp.value = q;
        }
    }

    function syncStaticStoreLabels() {
        const tr = t();
        const searchEl = document.getElementById('catalog-search');
        if (searchEl) searchEl.placeholder = tr.searchPlaceholder;

        const sortEl = document.getElementById('catalog-sort');
        if (sortEl) {
            const cur = state.filters.sort;
            sortEl.innerHTML = `
                <option value="featured" ${cur === 'featured' ? 'selected' : ''}>${esc(tr.sortFeatured)}</option>
                <option value="price-asc" ${cur === 'price-asc' ? 'selected' : ''}>${esc(tr.sortPriceAsc)}</option>
                <option value="price-desc" ${cur === 'price-desc' ? 'selected' : ''}>${esc(tr.sortPriceDesc)}</option>
                <option value="name-asc" ${cur === 'name-asc' ? 'selected' : ''}>${esc(tr.sortNameAsc)}</option>
            `;
        }

        const rosPills = document.getElementById('rosette-pills');
        if (rosPills) {
            const r = state.filters.rosette;
            rosPills.innerHTML = `
                <button type="button" class="rosette-pill-btn ${r === 'all' ? 'active' : ''}" data-rosette="all">${esc(tr.rosetteAll)}</button>
                <button type="button" class="rosette-pill-btn ${r === 'kare' ? 'active' : ''}" data-rosette="kare">${esc(tr.rosetteKare)}</button>
                <button type="button" class="rosette-pill-btn ${r === 'yuvarlak' ? 'active' : ''}" data-rosette="yuvarlak">${esc(tr.rosetteYuvarlak)}</button>
            `;
        }

        const pmin = document.getElementById('price-min');
        const pmax = document.getElementById('price-max');
        if (pmin) pmin.placeholder = tr.priceMinPlaceholder;
        if (pmax) pmax.placeholder = tr.priceMaxPlaceholder;

        const cartTitleText = document.getElementById('cart-title-text');
        if (cartTitleText) cartTitleText.textContent = tr.cartTitle;
        const coTitleText = document.getElementById('checkout-title-text');
        if (coTitleText) coTitleText.textContent = tr.checkoutTitle;
        const p1 = document.getElementById('co-pill-1');
        const p2 = document.getElementById('co-pill-2');
        const p3 = document.getElementById('co-pill-3');
        if (p1) p1.textContent = tr.stepPill1;
        if (p2) p2.textContent = tr.stepPill2;
        if (p3) p3.textContent = tr.stepPill3;
    }

    function matchesCategory(p, cat) {
        if (cat === 'all') return true;
        if (cat === 'handles-ayna') return p.category === 'handles' && !!p.imageAyna;
        if (cat === 'handles-rozet') return p.category === 'handles' && !!p.imageRozet;
        return p.category === cat;
    }

    function matchesMaterial(p, mat) {
        if (mat === 'all') return true;
        if (mat === 'Zamak & Alüminyum') {
            return p.material === 'Zamak' || p.material === 'Alüminyum' || p.material === 'Zamak & Alüminyum';
        }
        return p.material === mat;
    }

    function getFilteredProducts() {
        const { category, material, rosette, pricedOnly, search, minPrice, maxPrice, sort } = state.filters;
        const q = search.trim().toLocaleLowerCase('tr');
        const minP = minPrice !== '' ? Number(minPrice) : null;
        const maxP = maxPrice !== '' ? Number(maxPrice) : null;

        const list = state.products.filter((p) => {
            if (!matchesCategory(p, category)) return false;
            if (!matchesMaterial(p, material)) return false;
            if (rosette !== 'all' && p.rosetteType !== rosette) return false;
            if (pricedOnly && !p.showPrice) return false;

            const basePrice = Number(p.priceAyna) || 0;
            if (minP !== null && (!p.showPrice || basePrice < minP)) return false;
            if (maxP !== null && (!p.showPrice || basePrice > maxP)) return false;

            if (q) {
                const haystack = `${p.name} ${p.nameEn || ''} ${p.model} ${p.code} ${p.rozetCode || ''} ${p.material} ${p.description || ''}`.toLocaleLowerCase('tr');
                if (!haystack.includes(q)) return false;
            }
            return true;
        });

        if (sort === 'price-asc') {
            list.sort((a, b) => {
                if (!!a.showPrice !== !!b.showPrice) return a.showPrice ? -1 : 1;
                return (a.priceAyna || 0) - (b.priceAyna || 0);
            });
        } else if (sort === 'price-desc') {
            list.sort((a, b) => {
                if (!!a.showPrice !== !!b.showPrice) return a.showPrice ? -1 : 1;
                return (b.priceAyna || 0) - (a.priceAyna || 0);
            });
        } else if (sort === 'name-asc') {
            list.sort((a, b) => String(trProductName(a)).localeCompare(String(trProductName(b)), state.lang));
        } else {
            // Default: priced items (e.g. Brawo) first, then featured
            list.sort((a, b) => {
                if (!!a.showPrice !== !!b.showPrice) return a.showPrice ? -1 : 1;
                return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
            });
        }
        return list;
    }

    function renderSidebar() {
        const catContainer = document.getElementById('sidebar-categories');
        const matSelect = document.getElementById('material-select');
        const matList = document.getElementById('sidebar-materials');
        if (!catContainer || !matSelect || !matList) return;

        const tr = t();
        const baseForCats = state.products.filter((p) => matchesMaterial(p, state.filters.material));
        const catKeys = [
            { id: 'all', isSub: false },
            { id: 'handles', isSub: false },
            { id: 'handles-ayna', isSub: true },
            { id: 'handles-rozet', isSub: true },
            { id: 'hinges', isSub: false },
            { id: 'locks', isSub: false },
            { id: 'knobs', isSub: false },
            { id: 'chemicals', isSub: false },
        ];

        catContainer.innerHTML = catKeys
            .map((item) => {
                const count = baseForCats.filter((p) => matchesCategory(p, item.id)).length;
                const label = (CATEGORY_META[item.id] && CATEGORY_META[item.id][state.lang]) || CATEGORY_META[item.id].tr;
                const active = state.filters.category === item.id ? 'active' : '';
                const subCls = item.isSub ? 'is-sub' : '';
                return `<button type="button" class="cat-tree-btn ${subCls} ${active}" data-cat="${item.id}">
                    <span>${esc(label)}</span>
                    <span class="cat-count-pill">${count}</span>
                </button>`;
            })
            .join('');

        const baseForMats = state.products.filter((p) => matchesCategory(p, state.filters.category));
        matSelect.innerHTML =
            `<option value="all">${esc(tr.allMaterials(baseForMats.length))}</option>` +
            state.materials
                .map((m) => {
                    const cnt = baseForMats.filter((p) => matchesMaterial(p, m)).length;
                    const sel = state.filters.material === m ? 'selected' : '';
                    return `<option value="${esc(m)}" ${sel}>${esc(trMat(m))} (${cnt})</option>`;
                })
                .join('');

        matList.innerHTML =
            `<button type="button" class="material-opt-btn ${state.filters.material === 'all' ? 'active' : ''}" data-mat="all">
                <span>${esc(tr.allMaterialsShort)}</span>
                <span class="cat-count-pill">${baseForMats.length}</span>
            </button>` +
            state.materials
                .map((m) => {
                    const cnt = baseForMats.filter((p) => matchesMaterial(p, m)).length;
                    const active = state.filters.material === m ? 'active' : '';
                    return `<button type="button" class="material-opt-btn ${active}" data-mat="${esc(m)}">
                        <span>${esc(trMat(m))}</span>
                        <span class="cat-count-pill">${cnt}</span>
                    </button>`;
                })
                .join('');

        const pricedChk = document.getElementById('priced-only-checkbox');
        if (pricedChk) pricedChk.checked = state.filters.pricedOnly;

        const rosetteGroup = document.getElementById('rosette-filter-group');
        if (rosetteGroup) {
            const showRosette = state.filters.category === 'all' || state.filters.category.startsWith('handles');
            rosetteGroup.style.display = showRosette ? 'block' : 'none';
        }
    }

    function renderActiveChips() {
        const container = document.getElementById('active-filter-chips');
        const mobLbl = document.getElementById('mobile-filter-label');
        const tr = t();
        const chips = [];

        if (state.filters.category !== 'all') {
            const label = CATEGORY_META[state.filters.category]?.[state.lang] || state.filters.category;
            chips.push({ key: 'category', label: `${tr.chipCat}: ${label}` });
        }
        if (state.filters.material !== 'all') {
            chips.push({ key: 'material', label: `${tr.chipMat}: ${trMat(state.filters.material)}` });
        }
        if (state.filters.pricedOnly) {
            chips.push({ key: 'priced', label: tr.chipPriced });
        }
        if (state.filters.rosette !== 'all') {
            chips.push({ key: 'rosette', label: `${tr.chipRos}: ${state.filters.rosette === 'kare' ? tr.rosetteKare : tr.rosetteYuvarlak}` });
        }
        if (state.filters.search.trim()) {
            chips.push({ key: 'search', label: `${tr.chipSearch}: "${state.filters.search.trim()}"` });
        }
        if (state.filters.minPrice || state.filters.maxPrice) {
            chips.push({ key: 'price', label: `${tr.chipPrice}: ${state.filters.minPrice || 0} - ${state.filters.maxPrice || '∞'} ₺` });
        }

        if (mobLbl) {
            mobLbl.textContent = chips.length ? `${tr.filtersBtn} (${chips.length})` : tr.filtersBtn;
        }

        if (!container) return;
        container.innerHTML = chips
            .map(
                (c) => `<button type="button" class="filter-chip" data-clear="${c.key}">
                    <span>${esc(c.label)}</span>
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>`
            )
            .join('');
    }

    function getCardImage(p) {
        if (state.filters.category === 'handles-rozet' && p.imageRozet) return p.imageRozet;
        return p.image || p.imageAyna || 'public/images/product_1.jpg';
    }

    function renderCatalog() {
        syncStaticStoreLabels();
        renderSidebar();
        renderActiveChips();

        const grid = document.getElementById('ecom-grid');
        const countEl = document.getElementById('catalog-count');
        const pagEl = document.getElementById('catalog-pagination');
        if (!grid || !countEl || !pagEl) return;

        const tr = t();
        const filtered = getFilteredProducts();
        const shown = filtered.slice(0, state.visibleCount);

        countEl.textContent = tr.productsListed(filtered.length);

        if (filtered.length === 0) {
            grid.innerHTML = `<div class="catalog-empty">
                <i class="fa-solid fa-box-open" style="font-size:2rem;margin-bottom:10px;color:var(--color-primary);"></i>
                <h3>${esc(tr.noResultsTitle)}</h3>
                <p style="margin:8px 0 16px;">${esc(tr.noResultsDesc)}</p>
                <button type="button" class="btn btn-primary" id="empty-reset-btn">${esc(tr.showAllBtn)}</button>
            </div>`;
            pagEl.innerHTML = '';
            return;
        }

        grid.innerHTML = shown
            .map((p) => {
                const imgSrc = getCardImage(p);
                const dispPrice = state.filters.category === 'handles-rozet' && p.priceRozet ? p.priceRozet : p.priceAyna;
                const displayCode = state.filters.category === 'handles-rozet' && p.rozetCode ? p.rozetCode : p.code;
                const isPriced = !!p.showPrice;
                const outOfStock = !hasAnyAvailableSelection(p);
                const availColors = p.has3Step ? state.colors.filter((c) => isColorAvailable(p, c.code)) : [];
                const previewColors = availColors.slice(0, 6);
                const swatchHtml = p.has3Step
                    ? (availColors.length
                        ? `<div class="ecom-swatch-strip">
                            ${previewColors.map((c) => `<span class="mini-swatch-dot" style="background:${esc(c.swatch)};"></span>`).join('')}
                            <span class="swatch-more-label">${esc(tr.moreColors(Math.max(0, availColors.length - previewColors.length)))}</span>
                          </div>`
                        : `<div class="ecom-swatch-strip"><span class="swatch-more-label" style="color:#b91c1c;">${esc(tr.outOfStock)}</span></div>`)
                    : `<div class="ecom-swatch-strip"><span class="swatch-more-label">${esc((p.options || []).slice(0, 3).join(' · '))}</span></div>`;

                const priceHtml = isPriced
                    ? `<div class="ecom-price-row">
                        <span class="ecom-price">${formatTRY(dispPrice)}</span>
                        <span class="ecom-vat-note">${esc(tr.vatIncluded)}</span>
                      </div>`
                    : `<div class="ecom-price-row">
                        <span class="ecom-quote-tag"><i class="fa-regular fa-envelope" aria-hidden="true"></i> ${esc(tr.quoteLabel)}</span>
                      </div>`;

                const btnText = isPriced
                    ? (p.has3Step ? tr.btnSelect3Add : tr.btnSelectAdd)
                    : (p.has3Step ? tr.btnSelect3Quote : tr.btnSelectQuote);

                return `<article class="ecom-card ${isPriced ? 'is-priced' : ''}" data-pid="${esc(p.id)}">
                    <div class="ecom-card-media" data-open-pid="${esc(p.id)}">
                        <img src="${esc(imgSrc)}" alt="${esc(trProductName(p))}" loading="lazy">
                        <span class="ecom-badge-mat">${esc(trMat(p.material))}</span>
                        <span class="ecom-badge-code">${esc(displayCode)}</span>
                    </div>
                    <div class="ecom-card-body">
                        <h3 class="ecom-card-title" data-open-pid="${esc(p.id)}">${esc(trProductName(p))}</h3>
                        <p class="ecom-card-sub">${esc(p.description || '')}</p>
                        ${swatchHtml}
                        <div class="ecom-card-footer">
                            ${priceHtml}
                            <button type="button" class="ecom-select-btn ${isPriced ? 'btn-gold-card' : ''}" data-open-pid="${esc(p.id)}" ${outOfStock ? 'disabled' : ''}>
                                <i class="fa-solid ${isPriced ? 'fa-cart-plus' : 'fa-sliders'}" aria-hidden="true"></i>
                                <span>${outOfStock ? esc(tr.outOfStock) : esc(btnText)}</span>
                            </button>
                        </div>
                    </div>
                </article>`;
            })
            .join('');

        if (filtered.length > state.visibleCount) {
            const remaining = filtered.length - state.visibleCount;
            pagEl.innerHTML = `<button type="button" class="btn btn-primary" id="load-more-btn">
                ${esc(tr.loadMore(Math.min(state.pageSize, remaining), remaining))}
            </button>`;
        } else if (filtered.length > state.pageSize) {
            pagEl.innerHTML = `<span class="catalog-count">${esc(tr.showingAll(filtered.length))}</span>`;
        } else {
            pagEl.innerHTML = '';
        }
    }

    // =========================================================================
    // 3-Step Product Configurator Modal (Supports Online Priced + Email Quote)
    // =========================================================================
    function getLockTypes() {
        const tr = t();
        return [
            { id: 'oda', label: tr.lockOda, suffix: '1', extra: 0 },
            { id: 'yale', label: tr.lockYale, suffix: '2', extra: 0 },
            { id: 'wc', label: tr.lockWc, suffix: '3', extra: null },
        ];
    }

    function computeHandleSku(p, mountType, colorCode, lockType) {
        const baseCode = mountType === 'rozet' && p.rozetCode ? p.rozetCode : p.code;
        const lockObj = getLockTypes().find((l) => l.id === lockType) || getLockTypes()[0];
        if (/^(TR|TKR|TYR|MN|TKM)\d+1$/.test(baseCode)) {
            return `${baseCode.slice(0, -1) + lockObj.suffix}-${colorCode}`;
        }
        return `${baseCode}-${colorCode}-${lockType.toUpperCase()}`;
    }

    function computeModalUnitPrice(p) {
        if (p.has3Step) {
            const base = state.modalSel.mountType === 'rozet' && p.priceRozet ? Number(p.priceRozet) : Number(p.priceAyna);
            const wcAdd = state.modalSel.lockType === 'wc' ? Number(p.wcExtra ?? 30) : 0;
            return base + wcAdd;
        }
        return Number(p.priceAyna) || 0;
    }

    function getCurrentSelectionSummary(p) {
        const tr = t();
        let sku = p.code;
        let imgSrc = p.image;
        let variantText = '';
        let dims = p.dimensionsAyna || trMat(p.material);

        if (p.has3Step) {
            const mountLabel = state.modalSel.mountType === 'rozet'
                ? tr.mountRozet(p.rosetteType === 'kare')
                : tr.mountAyna;
            const col = state.colors.find((c) => c.code === state.modalSel.colorCode) || state.colors[0];
            const lockObj = getLockTypes().find((l) => l.id === state.modalSel.lockType) || getLockTypes()[0];
            sku = computeHandleSku(p, state.modalSel.mountType, state.modalSel.colorCode, state.modalSel.lockType);
            imgSrc = state.modalSel.mountType === 'rozet' && p.imageRozet ? p.imageRozet : (p.imageAyna || p.image);
            dims = state.modalSel.mountType === 'rozet' ? (p.dimensionsRozet || tr.mountRozet(p.rosetteType === 'kare')) : (p.dimensionsAyna || tr.mountAyna);
            variantText = `${mountLabel} · ${col.code} ${trColorName(col)} · ${lockObj.label}`;
        } else {
            const parts = [state.modalSel.option, state.modalSel.finish].filter(Boolean);
            variantText = parts.join(' · ') || trMat(p.material);
            sku = `${p.code}${state.modalSel.option ? '-' + state.modalSel.option.replace(/\s+/g, '') : ''}`;
        }
        return { sku, imgSrc, variantText, dims };
    }

    function isMountAvailable(p, mountId) {
        return !(p?.variantStock?.disabledMounts || []).includes(mountId);
    }

    function isColorAvailable(p, colorCode) {
        return !(p?.variantStock?.disabledColors || []).includes(colorCode);
    }

    function isLockAvailable(p, lockId) {
        return !(p?.variantStock?.disabledLocks || []).includes(lockId);
    }

    function isOptionAvailable(p, opt) {
        return !(p?.variantStock?.disabledOptions || []).includes(opt);
    }

    function isFinishAvailable(p, fin) {
        return !(p?.variantStock?.disabledFinishes || []).includes(fin);
    }

    function hasAnyAvailableSelection(p) {
        if (!p || p.inStock === false) return false;
        if (p.has3Step) {
            const hasMount = isMountAvailable(p, 'ayna') || isMountAvailable(p, 'rozet');
            const hasColor = state.colors.some((c) => isColorAvailable(p, c.code));
            const hasLock = ['oda', 'yale', 'wc'].some((l) => isLockAvailable(p, l));
            return hasMount && hasColor && hasLock;
        }
        if (p.options?.length && !p.options.some((o) => isOptionAvailable(p, o))) return false;
        if (p.finishOptions?.length && !p.finishOptions.some((f) => isFinishAvailable(p, f))) return false;
        return true;
    }

    function isCurrentSelectionAvailable(p) {
        if (!p || p.inStock === false) return false;
        if (p.has3Step) {
            return (
                isMountAvailable(p, state.modalSel.mountType) &&
                isColorAvailable(p, state.modalSel.colorCode) &&
                isLockAvailable(p, state.modalSel.lockType)
            );
        }
        if (p.options?.length && !isOptionAvailable(p, state.modalSel.option)) return false;
        if (p.finishOptions?.length && !isFinishAvailable(p, state.modalSel.finish)) return false;
        return true;
    }

    function openProductModal(pid) {
        const p = state.products.find((item) => item.id === pid);
        if (!p) return;
        state.activeProduct = p;

        const preferRozet = state.filters.category === 'handles-rozet' && p.imageRozet && isMountAvailable(p, 'rozet');
        const firstMount = preferRozet ? 'rozet' : (isMountAvailable(p, 'ayna') ? 'ayna' : (isMountAvailable(p, 'rozet') ? 'rozet' : 'ayna'));
        const firstColor = (state.colors.find((c) => isColorAvailable(p, c.code)) || state.colors[0])?.code || 'C1';
        const firstLock = ['oda', 'yale', 'wc'].find((l) => isLockAvailable(p, l)) || 'oda';
        const firstOpt = (p.options && (p.options.find((o) => isOptionAvailable(p, o)) || p.options[0])) || '';
        const firstFin = (p.finishOptions && (p.finishOptions.find((f) => isFinishAvailable(p, f)) || p.finishOptions[0])) || '';

        state.modalSel = {
            mountType: firstMount,
            colorCode: firstColor,
            lockType: firstLock,
            option: firstOpt,
            finish: firstFin,
            qty: 1,
        };
        renderProductModal();
        const dlg = document.getElementById('product-modal');
        if (dlg && !dlg.open) dlg.showModal();
    }

    function renderProductModal() {
        const p = state.activeProduct;
        const body = document.getElementById('pm-body');
        const title = document.getElementById('pm-title');
        if (!p || !body || !title) return;

        const tr = t();
        const isPriced = !!p.showPrice;
        const pName = trProductName(p);
        title.textContent = pName;

        const unitPrice = computeModalUnitPrice(p);
        const selColor = state.colors.find((c) => c.code === state.modalSel.colorCode) || state.colors[0];
        const { sku, imgSrc, variantText, dims } = getCurrentSelectionSummary(p);
        const lockTypes = getLockTypes();
        const selectionAvailable = isCurrentSelectionAvailable(p);

        const aynaAvail = isMountAvailable(p, 'ayna');
        const rozetAvail = isMountAvailable(p, 'rozet');

        const stepsHtml = p.has3Step
            ? `
            <div class="config-step-block">
                <div class="config-step-label">
                    <span class="step-num-badge">1</span>
                    <span>${esc(tr.step1Mount)}</span>
                </div>
                <div class="step-choice-grid">
                    <button type="button" class="step-choice-btn ${state.modalSel.mountType === 'ayna' && aynaAvail ? 'active' : ''} ${aynaAvail ? '' : 'is-unavailable'}" data-pm-mount="ayna" ${aynaAvail ? '' : 'disabled aria-disabled="true"'}>
                        <span>${esc(tr.mountAyna)}</span>
                        ${aynaAvail ? (isPriced ? `<small>${formatTRY(p.priceAyna)}</small>` : '') : `<small class="variant-oos-tag">${esc(tr.outOfStock)}</small>`}
                    </button>
                    <button type="button" class="step-choice-btn ${state.modalSel.mountType === 'rozet' && rozetAvail ? 'active' : ''} ${rozetAvail ? '' : 'is-unavailable'}" data-pm-mount="rozet" ${rozetAvail ? '' : 'disabled aria-disabled="true"'}>
                        <span>${esc(tr.mountRozet(p.rosetteType === 'kare'))}</span>
                        ${rozetAvail ? (isPriced ? `<small>${formatTRY(p.priceRozet || p.priceAyna)}</small>` : '') : `<small class="variant-oos-tag">${esc(tr.outOfStock)}</small>`}
                    </button>
                </div>
            </div>

            <div class="config-step-block">
                <div class="config-step-label">
                    <span class="step-num-badge">2</span>
                    <span>${esc(tr.step2Color)}: <strong>${esc(selColor?.code)} ${esc(trColorName(selColor))}</strong></span>
                </div>
                <div class="color-swatch-grid">
                    ${state.colors
                        .map((c) => {
                            const avail = isColorAvailable(p, c.code);
                            return `<button type="button" class="color-swatch-btn ${state.modalSel.colorCode === c.code && avail ? 'active' : ''} ${avail ? '' : 'is-unavailable'}" data-pm-color="${esc(c.code)}" ${avail ? '' : 'disabled aria-disabled="true"'}>
                                <span class="color-chip-circle" style="background:${esc(c.swatch)};"></span>
                                <span class="color-chip-text">
                                    <span class="color-chip-name">${esc(c.code)} ${esc(trColorName(c))}</span>
                                    ${avail ? '' : `<span class="variant-oos-tag">${esc(tr.outOfStock)}</span>`}
                                </span>
                            </button>`;
                        })
                        .join('')}
                </div>
            </div>

            <div class="config-step-block">
                <div class="config-step-label">
                    <span class="step-num-badge">3</span>
                    <span>${esc(tr.step3Lock)}</span>
                </div>
                <div class="step-choice-grid">
                    ${lockTypes
                        .map((l) => {
                            const avail = isLockAvailable(p, l.id);
                            const extraLabel = l.id === 'wc' ? `+${formatTRY(p.wcExtra ?? 30)}` : tr.included;
                            return `<button type="button" class="step-choice-btn ${state.modalSel.lockType === l.id && avail ? 'active' : ''} ${avail ? '' : 'is-unavailable'}" data-pm-lock="${l.id}" ${avail ? '' : 'disabled aria-disabled="true"'}>
                                <span>${esc(l.label)}</span>
                                ${avail ? (isPriced ? `<small>${esc(extraLabel)}</small>` : '') : `<small class="variant-oos-tag">${esc(tr.outOfStock)}</small>`}
                            </button>`;
                        })
                        .join('')}
                </div>
            </div>`
            : `
            ${
                p.options && p.options.length
                    ? `<div class="config-step-block">
                        <div class="config-step-label">
                            <span class="step-num-badge">1</span>
                            <span>${esc(tr.stepOptModel)}</span>
                        </div>
                        <div class="step-choice-grid">
                            ${p.options
                                .map((opt) => {
                                    const avail = isOptionAvailable(p, opt);
                                    return `<button type="button" class="step-choice-btn ${state.modalSel.option === opt && avail ? 'active' : ''} ${avail ? '' : 'is-unavailable'}" data-pm-opt="${esc(opt)}" ${avail ? '' : 'disabled aria-disabled="true"'}>
                                        <span>${esc(opt)}</span>
                                        ${avail ? '' : `<small class="variant-oos-tag">${esc(tr.outOfStock)}</small>`}
                                    </button>`;
                                })
                                .join('')}
                        </div>
                      </div>`
                    : ''
            }
            ${
                p.finishOptions && p.finishOptions.length
                    ? `<div class="config-step-block">
                        <div class="config-step-label">
                            <span class="step-num-badge">2</span>
                            <span>${esc(tr.stepOptFinish)}</span>
                        </div>
                        <div class="step-choice-grid">
                            ${p.finishOptions
                                .map((fin) => {
                                    const avail = isFinishAvailable(p, fin);
                                    return `<button type="button" class="step-choice-btn ${state.modalSel.finish === fin && avail ? 'active' : ''} ${avail ? '' : 'is-unavailable'}" data-pm-fin="${esc(fin)}" ${avail ? '' : 'disabled aria-disabled="true"'}>
                                        <span>${esc(fin)}</span>
                                        ${avail ? '' : `<small class="variant-oos-tag">${esc(tr.outOfStock)}</small>`}
                                    </button>`;
                                })
                                .join('')}
                        </div>
                      </div>`
                    : ''
            }`;

        const mailSubj = encodeURIComponent(tr.quoteMailSubject(pName, sku));
        const mailBody = encodeURIComponent(tr.quoteMailBody(pName, sku, variantText, state.modalSel.qty));
        const mailtoHref = `mailto:info@mmzara.com?subject=${mailSubj}&body=${mailBody}`;
        const formHref = `index.html?quote=${encodeURIComponent(`${pName} (${sku}) · ${variantText} · Adet: ${state.modalSel.qty}`)}#contact`;

        const priceBannerHtml = isPriced
            ? `<div class="config-price-banner">
                <span class="config-price-val">${formatTRY(unitPrice * state.modalSel.qty)}</span>
                <span class="ecom-vat-note">${esc(tr.perPieceVat(formatTRY(unitPrice)))}</span>
               </div>`
            : `<div class="config-price-banner config-quote-banner">
                <span class="config-price-val" style="font-size:1.3rem;color:var(--color-primary-dark);"><i class="fa-regular fa-envelope"></i> ${esc(tr.quoteBanner)}</span>
                <span class="ecom-vat-note">${esc(tr.quoteNote)}</span>
               </div>`;

        const ctaHtml = isPriced
            ? (selectionAvailable
                ? `<button type="button" class="btn btn-primary" id="pm-add-cart-btn" style="flex:1;">
                    <i class="fa-solid fa-cart-plus" aria-hidden="true"></i> ${esc(tr.addToCartBtn)}
                   </button>`
                : `<button type="button" class="btn btn-primary" id="pm-add-cart-btn" style="flex:1;opacity:0.55;cursor:not-allowed;" disabled>
                    <i class="fa-solid fa-ban" aria-hidden="true"></i> ${esc(tr.outOfStock)}
                   </button>`)
            : `<a href="${mailtoHref}" class="btn btn-primary" style="flex:1;text-align:center;">
                <i class="fa-regular fa-envelope" aria-hidden="true"></i> ${esc(tr.emailQuoteBtn)}
               </a>`;

        body.innerHTML = `
            <div class="config-preview-col">
                <div class="config-img-stage">
                    <img src="${esc(imgSrc)}" alt="${esc(pName)}">
                </div>
                <div class="config-meta-card">
                    <div class="config-meta-row"><span>${esc(tr.skuLabel)}</span><strong>${esc(sku)}</strong></div>
                    <div class="config-meta-row"><span>${esc(tr.materialLabel)}</span><strong>${esc(trMat(p.material))}</strong></div>
                    <div class="config-meta-row"><span>${esc(tr.dimsLabel)}</span><strong>${esc(dims)}</strong></div>
                    <div class="config-meta-row"><span>${esc(tr.shippingLabel)}</span><strong>${esc(tr.shippingTime)}</strong></div>
                </div>
            </div>

            <div class="config-options-col">
                ${priceBannerHtml}
                <p style="font-size:0.86rem;color:var(--color-light-muted);">${esc(p.description || '')}</p>

                ${stepsHtml}

                <div class="config-actions-bar">
                    <div class="qty-stepper" aria-label="Adet">
                        <button type="button" id="pm-qty-minus" aria-label="Azalt">−</button>
                        <span id="pm-qty-val">${state.modalSel.qty}</span>
                        <button type="button" id="pm-qty-plus" aria-label="Artır">+</button>
                    </div>
                    ${ctaHtml}
                </div>

                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:0.8rem;color:var(--color-light-muted);">
                    ${selectionAvailable
                        ? `<span><i class="fa-solid fa-check" style="color:#16a34a;"></i> ${esc(tr.inStockBadge)}</span>`
                        : `<span style="color:#b91c1c;font-weight:600;"><i class="fa-solid fa-circle-xmark"></i> ${esc(tr.outOfStock)}</span>`}
                    <a href="${formHref}" id="pm-wholesale-link" style="color:var(--color-primary-dark);font-weight:600;text-decoration:underline;">
                        ${esc(isPriced ? tr.wholesaleLink : tr.formQuoteLink)}
                    </a>
                </div>
            </div>
        `;
    }

    function addConfiguredToCart() {
        const p = state.activeProduct;
        if (!p || !p.showPrice || !isCurrentSelectionAvailable(p)) return;

        const { sku, imgSrc, variantText } = getCurrentSelectionSummary(p);
        const unitPrice = computeModalUnitPrice(p);

        const existing = state.cart.find((c) => c.sku === sku && c.productId === p.id && c.variant === variantText);
        if (existing) {
            existing.qty += state.modalSel.qty;
        } else {
            state.cart.push({
                productId: p.id,
                name: trProductName(p),
                sku,
                variant: variantText,
                unitPrice,
                qty: state.modalSel.qty,
                image: imgSrc,
                ...(p.has3Step
                    ? {
                          mountType: state.modalSel.mountType,
                          colorCode: state.modalSel.colorCode,
                          lockType: state.modalSel.lockType,
                      }
                    : {
                          option: state.modalSel.option,
                          finish: state.modalSel.finish,
                      }),
            });
        }

        saveCart();
        document.getElementById('product-modal')?.close();
        showToast(t().addedToast(trProductName(p)));
        openCartDrawer();
    }

    // =========================================================================
    // Shopping Cart Drawer
    // =========================================================================
    function getCartTotals() {
        const subtotal = state.cart.reduce((s, item) => s + item.unitPrice * item.qty, 0);
        const threshold = Number(state.catalog?.freeShippingThreshold ?? 2500);
        const baseShip = Number(state.catalog?.shippingFee ?? 120);
        const shipping = subtotal === 0 || subtotal >= threshold ? 0 : baseShip;
        return {
            subtotal,
            shipping,
            total: subtotal + shipping,
            threshold,
            remainingForFree: Math.max(0, threshold - subtotal),
        };
    }

    function openCartDrawer() {
        renderCartDrawer();
        const dlg = document.getElementById('cart-dialog');
        if (dlg && !dlg.open) dlg.showModal();
    }

    function renderCartDrawer() {
        const shipBar = document.getElementById('cart-shipping-bar');
        const listEl = document.getElementById('cart-items-list');
        const footerEl = document.getElementById('cart-footer');
        if (!shipBar || !listEl || !footerEl) return;

        const tr = t();
        const { subtotal, shipping, total, threshold, remainingForFree } = getCartTotals();
        const pct = Math.min(100, Math.round((subtotal / Math.max(1, threshold)) * 100));

        shipBar.innerHTML = remainingForFree === 0 && subtotal > 0
            ? `<span style="color:#15803d;"><i class="fa-solid fa-truck-fast"></i> ${esc(tr.freeShipWon)}</span>
               <div class="shipping-track"><div class="shipping-fill" style="width:100%;"></div></div>`
            : `<span>${tr.freeShipRem(`<strong>${formatTRY(remainingForFree)}</strong>`, formatTRY(threshold))}</span>
               <div class="shipping-track"><div class="shipping-fill" style="width:${pct}%;"></div></div>`;

        if (state.cart.length === 0) {
            listEl.innerHTML = `<div style="text-align:center;padding:48px 12px;color:var(--color-light-muted);">
                <i class="fa-solid fa-bag-shopping" style="font-size:2.4rem;margin-bottom:12px;opacity:0.4;"></i>
                <p>${esc(tr.cartEmpty)}</p>
                <p style="font-size:0.82rem;margin-top:6px;">${esc(tr.cartEmptySub)}</p>
            </div>`;
            footerEl.innerHTML = '';
            return;
        }

        listEl.innerHTML = state.cart
            .map(
                (item, idx) => `<div class="cart-item-row">
                    <img class="cart-item-img" src="${esc(item.image)}" alt="${esc(item.name)}">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${esc(item.name)}</div>
                        <div class="cart-item-variant">${esc(item.variant)}<br>SKU: ${esc(item.sku)}</div>
                        <div class="cart-item-bottom">
                            <div class="cart-mini-qty">
                                <button type="button" data-cart-dec="${idx}" aria-label="Azalt">−</button>
                                <span>${item.qty}</span>
                                <button type="button" data-cart-inc="${idx}" aria-label="Artır">+</button>
                            </div>
                            <strong>${formatTRY(item.unitPrice * item.qty)}</strong>
                            <button type="button" class="cart-remove-btn" data-cart-del="${idx}" aria-label="Kaldır">
                                <i class="fa-solid fa-trash-can"></i>
                            </button>
                        </div>
                    </div>
                </div>`
            )
            .join('');

        footerEl.innerHTML = `
            <div class="cart-summary-line"><span>${esc(tr.subtotalLabel)}</span><span>${formatTRY(subtotal)}</span></div>
            <div class="cart-summary-line"><span>${esc(tr.shipFeeLabel)}</span><span>${shipping === 0 ? esc(tr.freeLabel) : formatTRY(shipping)}</span></div>
            <div class="cart-summary-total"><span>${esc(tr.grandTotalLabel)}</span><span>${formatTRY(total)}</span></div>
            <button type="button" class="btn btn-primary btn-block" id="cart-checkout-btn">
                <i class="fa-solid fa-lock" aria-hidden="true"></i> ${esc(tr.proceedCheckout)}
            </button>
        `;
    }

    // =========================================================================
    // PayTR / iyzico Ready Checkout Modal
    // =========================================================================
    function loadPaytrIframeResizer() {
        const runResize = () => {
            if (typeof window.iFrameResize === 'function') {
                window.iFrameResize({ log: false }, '#paytriframe');
            }
        };
        if (typeof window.iFrameResize === 'function') {
            runResize();
            return;
        }
        const existing = document.getElementById('paytr-resizer-script');
        if (existing) {
            existing.addEventListener('load', runResize, { once: true });
            return;
        }
        const s = document.createElement('script');
        s.id = 'paytr-resizer-script';
        s.src = 'https://www.paytr.com/js/iframeResizer.min.js';
        s.onload = runResize;
        document.head.appendChild(s);
    }

    function openCheckoutModal() {
        document.getElementById('cart-dialog')?.close();
        state.checkoutStep = 1;
        state.paytrIframeUrl = null;
        renderCheckout();
        const dlg = document.getElementById('checkout-dialog');
        if (dlg && !dlg.open) dlg.showModal();
    }

    function renderCheckout() {
        const stepsBar = document.getElementById('checkout-steps-bar');
        const body = document.getElementById('checkout-body');
        if (!stepsBar || !body) return;

        const tr = t();
        stepsBar.querySelectorAll('.checkout-step-pill').forEach((el) => {
            el.classList.toggle('active', Number(el.dataset.step) === state.checkoutStep);
        });

        const { subtotal, shipping, total } = getCartTotals();
        const payCfg = getPaymentConfig();
        const providerName = payCfg.provider === 'iyzico' ? 'iyzico' : 'PayTR';

        if (state.checkoutStep === 1) {
            const d = state.checkoutData;
            body.innerHTML = `
                <form id="checkout-step1-form" style="display:flex;flex-direction:column;gap:14px;">
                    <div class="checkout-grid-2">
                        <div class="ecom-field">
                            <label for="co-name">${esc(tr.coFullname)}</label>
                            <input id="co-name" name="fullname" type="text" autocomplete="name" required value="${esc(d.fullname)}" autofocus>
                        </div>
                        <div class="ecom-field">
                            <label for="co-phone">${esc(tr.coPhone)}</label>
                            <input id="co-phone" name="phone" type="tel" autocomplete="tel" required value="${esc(d.phone)}" placeholder="05xx xxx xx xx">
                        </div>
                    </div>

                    <div class="checkout-grid-2">
                        <div class="ecom-field">
                            <label for="co-email">${esc(tr.coEmail)}</label>
                            <input id="co-email" name="email" type="email" autocomplete="email" required value="${esc(d.email)}" placeholder="name@company.com">
                        </div>
                        <div class="ecom-field">
                            <label for="co-invoice-type">${esc(tr.coInvoiceType)}</label>
                            <select id="co-invoice-type" name="invoiceType">
                                <option value="bireysel" ${d.invoiceType === 'bireysel' ? 'selected' : ''}>${esc(tr.coIndiv)}</option>
                                <option value="kurumsal" ${d.invoiceType === 'kurumsal' ? 'selected' : ''}>${esc(tr.coCorp)}</option>
                            </select>
                        </div>
                    </div>

                    <div class="checkout-grid-2" id="co-corporate-fields" style="display:${d.invoiceType === 'kurumsal' ? 'grid' : 'none'};">
                        <div class="ecom-field">
                            <label for="co-company">${esc(tr.coCompany)}</label>
                            <input id="co-company" name="companyName" type="text" autocomplete="organization" value="${esc(d.companyName)}">
                        </div>
                        <div class="ecom-field">
                            <label for="co-tax">${esc(tr.coTax)}</label>
                            <input id="co-tax" name="tcOrTax" type="text" value="${esc(d.tcOrTax)}">
                        </div>
                    </div>

                    <div class="checkout-grid-2">
                        <div class="ecom-field">
                            <label for="co-city">${esc(tr.coCity)}</label>
                            <input id="co-city" name="city" type="text" autocomplete="address-level1" required value="${esc(d.city)}">
                        </div>
                        <div class="ecom-field">
                            <label for="co-district">${esc(tr.coDistrict)}</label>
                            <input id="co-district" name="district" type="text" autocomplete="address-level2" required value="${esc(d.district)}">
                        </div>
                    </div>

                    <div class="ecom-field">
                        <label for="co-address">${esc(tr.coAddress)}</label>
                        <textarea id="co-address" name="address" rows="3" autocomplete="street-address" required>${esc(d.address)}</textarea>
                    </div>

                    <label class="legal-check-item">
                        <input type="checkbox" id="co-same-billing" ${d.sameBilling ? 'checked' : ''}>
                        <span>${esc(tr.coSameBilling)}</span>
                    </label>

                    <div class="checkout-sticky-foot">
                        <div><strong>${esc(tr.coTotalPay)}</strong> ${formatTRY(total)}</div>
                        <button type="submit" class="btn btn-primary" enterkeyhint="next">
                            ${esc(tr.coNextPayment)} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                </form>
            `;

            document.getElementById('co-invoice-type')?.addEventListener('change', (e) => {
                const corp = document.getElementById('co-corporate-fields');
                if (corp) corp.style.display = e.target.value === 'kurumsal' ? 'grid' : 'none';
            });

            document.getElementById('checkout-step1-form')?.addEventListener('submit', (e) => {
                e.preventDefault();
                const fd = new FormData(e.target);
                state.checkoutData.fullname = String(fd.get('fullname') || '');
                state.checkoutData.phone = String(fd.get('phone') || '');
                state.checkoutData.email = String(fd.get('email') || '');
                state.checkoutData.invoiceType = String(fd.get('invoiceType') || 'bireysel');
                state.checkoutData.companyName = String(fd.get('companyName') || '');
                state.checkoutData.tcOrTax = String(fd.get('tcOrTax') || '');
                state.checkoutData.city = String(fd.get('city') || '');
                state.checkoutData.district = String(fd.get('district') || '');
                state.checkoutData.address = String(fd.get('address') || '');
                state.checkoutData.sameBilling = !!document.getElementById('co-same-billing')?.checked;
                state.checkoutStep = 2;
                renderCheckout();
            });
            return;
        }

        if (state.checkoutStep === 2) {
            const isCard = state.checkoutData.paymentTab === 'card';
            body.innerHTML = `
                <form id="checkout-step2-form" style="display:flex;flex-direction:column;gap:16px;">
                    <div class="payment-tabs">
                        <button type="button" class="payment-tab-btn ${isCard ? 'active' : ''}" data-paytab="card">
                            <i class="fa-regular fa-credit-card" aria-hidden="true"></i>
                            <span>${esc(tr.coCardTab(providerName))}</span>
                        </button>
                        <button type="button" class="payment-tab-btn ${!isCard ? 'active' : ''}" data-paytab="eft">
                            <i class="fa-solid fa-building-columns" aria-hidden="true"></i>
                            <span>${esc(tr.coEftTab)}</span>
                        </button>
                    </div>

                    ${
                        isCard
                            ? `<div class="paytr-card-box">
                                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
                                    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                                        <img src="public/images/paytr-logo-color.svg" alt="PayTR" class="checkout-paytr-logo" width="130" height="22">
                                        <strong style="font-size:0.9rem;color:var(--color-dark);">${esc(tr.coPaytrInfoTitle)}</strong>
                                    </div>
                                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                                        <span class="pay-pill" style="background:var(--color-dark);color:#fff;">VISA</span>
                                        <span class="pay-pill" style="background:var(--color-dark);color:#fff;">MASTERCARD</span>
                                        <span class="pay-pill" style="background:var(--color-dark);color:#fff;">TROY</span>
                                        <span class="pay-pill" style="background:var(--color-primary);color:#fff;">3D SECURE</span>
                                    </div>
                                </div>
                                <p style="font-size:0.85rem;color:var(--color-light-muted);line-height:1.55;">
                                    ${esc(tr.coPaytrInfoDesc)}
                                </p>
                              </div>`
                            : `<div style="background:var(--color-light);border:1px solid var(--color-border);border-radius:10px;padding:16px;font-size:0.86rem;line-height:1.6;">
                                <strong>${esc(tr.coEftTitle)}</strong><br>
                                ${tr.coEftDesc}<br>
                                <strong>${esc(tr.coTotalPay)}</strong> <strong>${formatTRY(total)}</strong>
                              </div>`
                    }

                    <div id="co-paytr-error" class="paytr-error-box" style="display:none;"></div>

                    <div class="legal-checks">
                        <label class="legal-check-item">
                            <input type="checkbox" required>
                            <span><a href="legal.html#on-bilgilendirme" target="_blank" rel="noopener noreferrer">${esc(tr.coLegal1)}</a>${esc(tr.coLegal1Tail)}</span>
                        </label>
                        <label class="legal-check-item">
                            <input type="checkbox" required>
                            <span><a href="legal.html#mesafeli-satis" target="_blank" rel="noopener noreferrer">${esc(tr.coLegal2a)}</a> &amp; <a href="legal.html#iptal-iade" target="_blank" rel="noopener noreferrer">${esc(tr.coLegal2b)}</a>${esc(tr.coLegal2Tail)}</span>
                        </label>
                        <label class="legal-check-item">
                            <input type="checkbox" required>
                            <span><a href="legal.html#kvkk" target="_blank" rel="noopener noreferrer">${esc(tr.coLegal3)}</a>${esc(tr.coLegal3Tail)}</span>
                        </label>
                    </div>

                    <div class="checkout-sticky-foot">
                        <button type="button" class="sidebar-reset-btn" id="co-back-btn" style="width:auto;padding:10px 18px;">
                            <i class="fa-solid fa-arrow-left" aria-hidden="true"></i> ${esc(tr.coBack)}
                        </button>
                        <button type="submit" class="btn btn-primary" id="co-submit-pay-btn" enterkeyhint="done">
                            <i class="fa-solid fa-lock" aria-hidden="true"></i> ${esc(isCard ? tr.coPaytrProceedBtn(formatTRY(total)) : tr.coConfirmOrder(formatTRY(total)))}
                        </button>
                    </div>
                </form>
            `;

            body.querySelectorAll('[data-paytab]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    state.checkoutData.paymentTab = btn.dataset.paytab;
                    renderCheckout();
                });
            });

            document.getElementById('co-back-btn')?.addEventListener('click', () => {
                state.checkoutStep = 1;
                renderCheckout();
            });

            document.getElementById('checkout-step2-form')?.addEventListener('submit', async (e) => {
                e.preventDefault();
                const errBox = document.getElementById('co-paytr-error');
                const submitBtn = document.getElementById('co-submit-pay-btn');
                if (errBox) {
                    errBox.style.display = 'none';
                    errBox.textContent = '';
                }

                if (state.checkoutData.paymentTab === 'card') {
                    const origHtml = submitBtn ? submitBtn.innerHTML : '';
                    if (submitBtn) {
                        submitBtn.disabled = true;
                        submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> ${esc(tr.coPaytrLoading)}`;
                    }
                    try {
                        const verifiedItemsPayload = state.cart.map((item) => ({
                            productId: item.productId,
                            qty: item.qty,
                            mountType: item.mountType,
                            colorCode: item.colorCode,
                            lockType: item.lockType,
                            option: item.option,
                            finish: item.finish,
                            sku: item.sku,
                            variant: item.variant,
                        }));

                        const res = await fetch(payCfg.endpointUrl, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                customer: { ...state.checkoutData },
                                items: verifiedItemsPayload,
                                lang: state.lang === 'en' ? 'en' : 'tr',
                            }),
                        });
                        const json = await res.json().catch(() => ({}));
                        if (!res.ok || json.status !== 'success' || !json.iframeUrl) {
                            throw new Error(json.reason || tr.coPaytrErrGeneric);
                        }

                        const pendingOrder = {
                            id: json.merchant_oid,
                            createdAt: new Date().toISOString(),
                            status: 'PayTR Ödeme Bekleniyor',
                            paymentMethod: 'PayTR Kredi/Banka Kartı (3D)',
                            customer: { ...state.checkoutData },
                            items: [...state.cart],
                            subtotal: json.verifiedSubtotal ?? subtotal,
                            shipping: json.verifiedShipping ?? shipping,
                            total: json.verifiedTotal ?? total,
                        };
                        const existingOrders = JSON.parse(localStorage.getItem(LS_ORDERS_KEY) || '[]');
                        existingOrders.unshift(pendingOrder);
                        localStorage.setItem(LS_ORDERS_KEY, JSON.stringify(existingOrders));

                        state.lastOrder = pendingOrder;
                        state.paytrIframeUrl = json.iframeUrl;
                        state.checkoutStep = 3;
                        renderCheckout();
                        return;
                    } catch (err) {
                        if (errBox) {
                            errBox.textContent = err?.message || tr.coPaytrErrGeneric;
                            errBox.style.display = 'block';
                        }
                        if (submitBtn) {
                            submitBtn.disabled = false;
                            submitBtn.innerHTML = origHtml;
                        }
                        return;
                    }
                }

                // Havale / EFT order creation
                const orderId = 'MMZ-' + Date.now().toString().slice(-6);
                const order = {
                    id: orderId,
                    createdAt: new Date().toISOString(),
                    status: 'Havale Bekleniyor',
                    paymentMethod: 'Havale / EFT',
                    customer: { ...state.checkoutData },
                    items: [...state.cart],
                    subtotal,
                    shipping,
                    total,
                };

                const existingOrders = JSON.parse(localStorage.getItem(LS_ORDERS_KEY) || '[]');
                existingOrders.unshift(order);
                localStorage.setItem(LS_ORDERS_KEY, JSON.stringify(existingOrders));

                state.paytrIframeUrl = null;
                state.lastOrder = order;
                state.cart = [];
                saveCart();
                state.checkoutStep = 3;
                renderCheckout();
            });
            return;
        }

        if (state.paytrIframeUrl) {
            body.innerHTML = `
                <div style="display:flex;flex-direction:column;gap:12px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:0.84rem;">
                        <span><strong>${esc(tr.coPaytrIframeTitle)}</strong> · Ref: <code>${esc(state.lastOrder?.id || '')}</code></span>
                        <button type="button" class="sidebar-reset-btn" id="co-iframe-back" style="width:auto;padding:6px 12px;">
                            <i class="fa-solid fa-arrow-left" aria-hidden="true"></i> ${esc(tr.coBack)}
                        </button>
                    </div>
                    <div class="paytr-iframe-wrap">
                        <iframe src="${esc(state.paytrIframeUrl)}" id="paytriframe" class="paytr-iframe" frameborder="0" scrolling="yes" title="${esc(tr.coPaytrIframeTitle)}"></iframe>
                    </div>
                </div>
            `;
            loadPaytrIframeResizer();
            document.getElementById('co-iframe-back')?.addEventListener('click', () => {
                state.paytrIframeUrl = null;
                state.checkoutStep = 2;
                renderCheckout();
            });
            return;
        }

        const ord = state.lastOrder;
        body.innerHTML = `
            <div style="text-align:center;padding:24px 12px;display:flex;flex-direction:column;gap:14px;align-items:center;">
                <div style="width:64px;height:64px;border-radius:50%;background:#dcfce7;color:#15803d;display:flex;align-items:center;justify-content:center;font-size:1.8rem;">
                    <i class="fa-solid fa-check"></i>
                </div>
                <h2>${esc(tr.coDoneTitle)}</h2>
                <p style="color:var(--color-light-muted);max-width:480px;">
                    ${tr.coDoneSub(esc(ord?.id), esc(ord?.customer?.email))}
                </p>
                <div style="background:var(--color-light);border:1px solid var(--color-border);border-radius:10px;padding:14px 20px;width:100%;max-width:460px;text-align:left;font-size:0.86rem;">
                    <div><strong>${esc(tr.coDoneMethod)}</strong> ${esc(ord?.paymentMethod)}</div>
                    <div><strong>${esc(tr.coDoneAddr)}</strong> ${esc(ord?.customer?.fullname)} · ${esc(ord?.customer?.district)}/${esc(ord?.customer?.city)}</div>
                    <div><strong>${esc(tr.coDoneTotal)}</strong> ${formatTRY(ord?.total || 0)}</div>
                </div>
                <button type="button" class="btn btn-primary" id="co-finish-btn">${esc(tr.coBackStore)}</button>
            </div>
        `;
        document.getElementById('co-finish-btn')?.addEventListener('click', () => {
            document.getElementById('checkout-dialog')?.close();
        });
    }

    // =========================================================================
    // Event Delegation & Initialization
    // =========================================================================
    function bindEvents() {
        document.getElementById('catalog-search')?.addEventListener('input', (e) => {
            state.filters.search = e.target.value;
            state.visibleCount = state.pageSize;
            renderCatalog();
        });

        document.getElementById('catalog-sort')?.addEventListener('change', (e) => {
            state.filters.sort = e.target.value;
            renderCatalog();
        });

        document.getElementById('mobile-filter-toggle')?.addEventListener('click', () => {
            document.getElementById('shop-sidebar')?.classList.toggle('open');
        });
        document.getElementById('mobile-sidebar-close')?.addEventListener('click', () => {
            document.getElementById('shop-sidebar')?.classList.remove('open');
        });
        document.getElementById('mobile-sidebar-apply')?.addEventListener('click', () => {
            document.getElementById('shop-sidebar')?.classList.remove('open');
        });

        document.getElementById('material-select')?.addEventListener('change', (e) => {
            state.filters.material = e.target.value;
            state.visibleCount = state.pageSize;
            renderCatalog();
        });

        document.getElementById('priced-only-checkbox')?.addEventListener('change', (e) => {
            state.filters.pricedOnly = e.target.checked;
            state.visibleCount = state.pageSize;
            renderCatalog();
        });

        document.getElementById('price-min')?.addEventListener('input', (e) => {
            state.filters.minPrice = e.target.value;
            state.visibleCount = state.pageSize;
            renderCatalog();
        });

        document.getElementById('price-max')?.addEventListener('input', (e) => {
            state.filters.maxPrice = e.target.value;
            state.visibleCount = state.pageSize;
            renderCatalog();
        });

        document.getElementById('sidebar-reset-btn')?.addEventListener('click', resetFilters);

        document.getElementById('rosette-pills')?.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-rosette]');
            if (!btn) return;
            state.filters.rosette = btn.dataset.rosette;
            state.visibleCount = state.pageSize;
            renderCatalog();
        });

        document.getElementById('sidebar-categories')?.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-cat]');
            if (!btn) return;
            state.filters.category = btn.dataset.cat;
            state.visibleCount = state.pageSize;
            renderCatalog();
        });

        document.getElementById('sidebar-materials')?.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-mat]');
            if (!btn) return;
            state.filters.material = btn.dataset.mat;
            state.visibleCount = state.pageSize;
            renderCatalog();
        });

        document.getElementById('active-filter-chips')?.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-clear]');
            if (!btn) return;
            const k = btn.dataset.clear;
            if (k === 'category') state.filters.category = 'all';
            if (k === 'material') state.filters.material = 'all';
            if (k === 'priced') state.filters.pricedOnly = false;
            if (k === 'rosette') state.filters.rosette = 'all';
            if (k === 'search') {
                state.filters.search = '';
                const s = document.getElementById('catalog-search');
                if (s) s.value = '';
            }
            if (k === 'price') {
                state.filters.minPrice = '';
                state.filters.maxPrice = '';
                const pmin = document.getElementById('price-min');
                const pmax = document.getElementById('price-max');
                if (pmin) pmin.value = '';
                if (pmax) pmax.value = '';
            }
            renderCatalog();
        });

        document.getElementById('ecom-grid')?.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-open-pid]');
            if (trigger) {
                openProductModal(trigger.dataset.openPid);
                return;
            }
            if (e.target.closest('#empty-reset-btn')) {
                resetFilters();
            }
        });

        document.getElementById('seo-static-grid')?.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-open-pid]');
            if (trigger) {
                openProductModal(trigger.dataset.openPid);
            }
        });

        document.addEventListener('click', (e) => {
            const quickBtn = e.target.closest('[data-quick-brawo]');
            if (quickBtn) {
                openProductModal(quickBtn.dataset.quickBrawo);
            }
        });

        document.getElementById('catalog-pagination')?.addEventListener('click', (e) => {
            if (e.target.closest('#load-more-btn')) {
                state.visibleCount += state.pageSize;
                renderCatalog();
            }
        });

        document.getElementById('pm-body')?.addEventListener('click', (e) => {
            const p = state.activeProduct;
            const mBtn = e.target.closest('[data-pm-mount]');
            if (mBtn) {
                if (mBtn.disabled || !isMountAvailable(p, mBtn.dataset.pmMount)) return;
                state.modalSel.mountType = mBtn.dataset.pmMount;
                renderProductModal();
                return;
            }
            const cBtn = e.target.closest('[data-pm-color]');
            if (cBtn) {
                if (cBtn.disabled || !isColorAvailable(p, cBtn.dataset.pmColor)) return;
                state.modalSel.colorCode = cBtn.dataset.pmColor;
                renderProductModal();
                return;
            }
            const lBtn = e.target.closest('[data-pm-lock]');
            if (lBtn) {
                if (lBtn.disabled || !isLockAvailable(p, lBtn.dataset.pmLock)) return;
                state.modalSel.lockType = lBtn.dataset.pmLock;
                renderProductModal();
                return;
            }
            const oBtn = e.target.closest('[data-pm-opt]');
            if (oBtn) {
                if (oBtn.disabled || !isOptionAvailable(p, oBtn.dataset.pmOpt)) return;
                state.modalSel.option = oBtn.dataset.pmOpt;
                renderProductModal();
                return;
            }
            const fBtn = e.target.closest('[data-pm-fin]');
            if (fBtn) {
                if (fBtn.disabled || !isFinishAvailable(p, fBtn.dataset.pmFin)) return;
                state.modalSel.finish = fBtn.dataset.pmFin;
                renderProductModal();
                return;
            }
            if (e.target.closest('#pm-qty-minus')) {
                state.modalSel.qty = Math.max(1, state.modalSel.qty - 1);
                renderProductModal();
                return;
            }
            if (e.target.closest('#pm-qty-plus')) {
                state.modalSel.qty += 1;
                renderProductModal();
                return;
            }
            if (e.target.closest('#pm-add-cart-btn')) {
                addConfiguredToCart();
            }
        });

        document.getElementById('cart-open-btn')?.addEventListener('click', openCartDrawer);

        document.getElementById('cart-items-list')?.addEventListener('click', (e) => {
            const dec = e.target.closest('[data-cart-dec]');
            const inc = e.target.closest('[data-cart-inc]');
            const del = e.target.closest('[data-cart-del]');
            if (dec) {
                const idx = Number(dec.dataset.cartDec);
                if (state.cart[idx].qty > 1) state.cart[idx].qty -= 1;
                else state.cart.splice(idx, 1);
                saveCart();
                renderCartDrawer();
            } else if (inc) {
                const idx = Number(inc.dataset.cartInc);
                state.cart[idx].qty += 1;
                saveCart();
                renderCartDrawer();
            } else if (del) {
                const idx = Number(del.dataset.cartDel);
                state.cart.splice(idx, 1);
                saveCart();
                renderCartDrawer();
            }
        });

        document.getElementById('cart-footer')?.addEventListener('click', (e) => {
            if (e.target.closest('#cart-checkout-btn')) {
                openCheckoutModal();
            }
        });

        window.addEventListener('mmzara:langchange', (e) => {
            state.lang = e.detail?.lang || 'tr';
            syncStaticStoreLabels();
            if (state.catalog) applySiteContent();
            if (document.getElementById('ecom-grid')) renderCatalog();
            if (document.getElementById('product-modal')?.open) renderProductModal();
            if (document.getElementById('cart-dialog')?.open) renderCartDrawer();
            if (document.getElementById('checkout-dialog')?.open) renderCheckout();
        });
    }

    function resetFilters() {
        state.filters = {
            category: 'all',
            material: 'all',
            rosette: 'all',
            pricedOnly: false,
            search: '',
            minPrice: '',
            maxPrice: '',
            sort: 'featured',
        };
        state.visibleCount = state.pageSize;
        const s = document.getElementById('catalog-search');
        const pmin = document.getElementById('price-min');
        const pmax = document.getElementById('price-max');
        if (s) s.value = '';
        if (pmin) pmin.value = '';
        if (pmax) pmax.value = '';
        renderCatalog();
    }

    const DEFAULT_HOME_CATEGORIES = [
        {
            cat: 'handles',
            titleTr: 'Kapı Kolları',
            titleEn: 'Door Handles',
            titleAr: 'مقابض الأبواب',
            descTr: 'Alüminyum, Zamak ve Paslanmaz çelik serilerde Aynalı/Rozetli ve Oda/Yale/WC seçenekleri.',
            descEn: 'Aluminum, Zamak, and Stainless Steel series with Plate/Rosette and Room/Yale/WC options.',
            descAr: 'سلاسل الألومنيوم والزاماك والفولاذ المقاوم للصدأ.',
            image: 'public/images/catalog/troy/osmanli-ayna.jpg',
        },
        {
            cat: 'hinges',
            titleTr: 'Menteşe Çeşitleri',
            titleEn: 'Hinges',
            titleAr: 'المفصلات',
            descTr: 'Cumbalı, okka, yönsüz, pomel, kelebek ve kuyruklu alüminyum & çelik menteşeler.',
            descEn: 'Aluminum and steel butt, pomel, butterfly, and strap hinges.',
            descAr: 'مفصلات ألومنيوم وفولاذ عالية التحمل.',
            image: 'public/images/catalog/hinges/2004.jpg',
        },
        {
            cat: 'locks',
            titleTr: 'Kilit & Barel Sistemleri',
            titleEn: 'Locks & Barrels',
            titleAr: 'الأقفال والأسطوانات',
            descTr: '40/45mm gömme kapı kilitleri, pirinç güvenlik barelleri ve elektrikli otomatlar.',
            descEn: '40/45mm mortise locks, brass security cylinders, and electric rim locks.',
            descAr: 'أقفال غاطسة وأسطوانات أمان نحاسية.',
            image: 'public/images/catalog/locks/ym-609.jpg',
        },
        {
            cat: 'knobs',
            titleTr: 'Mobilya Kulpları',
            titleEn: 'Furniture Handles',
            titleAr: 'مقابض الأثاث',
            descTr: "96mm'den 512mm'ye kadar Krom, İnox ve Mat Siyah alüminyum mobilya kulpları.",
            descEn: 'Aluminum furniture pulls from 96mm to 512mm in Chrome, Inox, and Matte Black.',
            descAr: 'مقابض أثاث من الألومنيوم بمقاسات متعددة.',
            image: 'public/images/catalog/knobs/4025.jpg',
        },
        {
            cat: 'chemicals',
            titleTr: 'Boya & Yapı Kimyasalları',
            titleEn: 'Paints & Chemicals',
            titleAr: 'الدهانات والكيماويات',
            descTr: 'Sprey boyalar, endüstriyel tinerler, hızlı yapıştırıcılar, silikon ve köpükler.',
            descEn: 'Spray paints, industrial thinners, rapid adhesives, silicones, and foams.',
            descAr: 'بخاخات الطلاء والمذيبات والمواد اللاصقة والسيليكون.',
            image: 'public/images/catalog/chemicals/rex-akrilik-400.jpg',
        },
    ];

    function applySiteContent() {
        if (!state.catalog) return;
        const sc = state.catalog.siteContent || {};
        const lang = state.lang || 'tr';
        const totalCount = state.products.length;
        const colorCount = state.colors.length || 12;

        // 1. Optional site-wide announcement pill
        const annEl = document.getElementById('site-announcement-bar');
        const annText = String(sc.announcement || '').trim();
        const dismissed = sessionStorage.getItem('mmzara_ann_dismissed') === annText;
        if (annText && !dismissed) {
            if (!annEl) {
                const bar = document.createElement('div');
                bar.id = 'site-announcement-bar';
                bar.className = 'site-announcement-bar';
                bar.innerHTML = `<i class="fa-solid fa-bullhorn" aria-hidden="true"></i><span id="site-ann-text"></span><button type="button" class="site-announcement-close" id="site-ann-close" aria-label="Duyuruyu kapat">✕</button>`;
                document.body.appendChild(bar);
                document.getElementById('site-ann-close')?.addEventListener('click', () => {
                    sessionStorage.setItem('mmzara_ann_dismissed', annText);
                    bar.remove();
                });
            }
            const tEl = document.getElementById('site-ann-text');
            if (tEl) tEl.textContent = annText;
        } else if (annEl) {
            annEl.remove();
        }

        // 2. Variable Showcase & Products Headers
        const applyFieldText = (id, trVal) => {
            const el = document.getElementById(id);
            if (!el) return;
            if (trVal) el.setAttribute('data-tr', trVal);
            const active =
                (lang === 'en' && el.getAttribute('data-en')) ||
                (lang === 'ar' && el.getAttribute('data-ar')) ||
                el.getAttribute('data-tr');
            if (active) el.textContent = active;
        };
        applyFieldText('home-collections-title', sc.collectionsTitle);
        applyFieldText('home-collections-sub', sc.collectionsSub);
        applyFieldText('products-page-title', sc.productsTitle);
        applyFieldText('products-page-sub', sc.productsSub);

        // 3. Auto-sync model & color stats on index.html
        const statModels = document.getElementById('home-stat-models');
        if (statModels) statModels.textContent = `${totalCount}`;
        const statColors = document.getElementById('home-stat-colors');
        if (statColors) statColors.textContent = `${colorCount}`;

        const allBtnLbl = document.getElementById('home-all-catalog-label');
        if (allBtnLbl) {
            const lblTr = `Tüm Ürün Kataloğuna Git (${totalCount} Model)`;
            const lblEn = `Open Full Product Catalog (${totalCount} Models)`;
            const lblAr = `افتح كتالوج المنتجات الكامل (${totalCount} موديلاً)`;
            allBtnLbl.setAttribute('data-tr', lblTr);
            allBtnLbl.setAttribute('data-en', lblEn);
            allBtnLbl.setAttribute('data-ar', lblAr);
            allBtnLbl.textContent = lang === 'en' ? lblEn : lang === 'ar' ? lblAr : lblTr;
        }

        // 4. Auto-sync Shipping threshold copy
        const freeThr = Number(state.catalog.freeShippingThreshold ?? 2500);
        const freeFmt = new Intl.NumberFormat('tr-TR').format(freeThr);
        const shipDesc = document.getElementById('home-shipping-desc');
        if (shipDesc) {
            const sTr = `${freeFmt} ₺ üzeri siparişlerde ücretsiz kargo ve stoklu ürünlerde 1-3 iş gününde hızlı sevk.`;
            const sEn = `Free shipping on orders over ${freeFmt} TL and fast dispatch within 1-3 business days.`;
            const sAr = `شحن مجاني للطلبات فوق ${freeFmt} ليرة تركية وإرسال سريع خلال 1-3 أيام عمل.`;
            shipDesc.setAttribute('data-tr', sTr);
            shipDesc.setAttribute('data-en', sEn);
            shipDesc.setAttribute('data-ar', sAr);
            shipDesc.textContent = lang === 'en' ? sEn : lang === 'ar' ? sAr : sTr;
        }

        // 5. Dynamic Home Showcase Grid (5 editable category cards + N featured products)
        const homeGrid = document.getElementById('home-collections-grid');
        if (homeGrid) {
            const savedCats = Array.isArray(sc.homeCategories) ? sc.homeCategories : [];
            const viewModelsLabel = lang === 'en' ? 'View Models' : lang === 'ar' ? 'عرض الموديلات' : 'Modelleri Gör';

            const catCardsHtml = DEFAULT_HOME_CATEGORIES.map((def) => {
                const custom = savedCats.find((x) => x && x.cat === def.cat) || {};
                if (custom.visible === false) return '';
                const count = state.products.filter((p) => p.category === def.cat).length;
                let tagTxt = `${count} ${lang === 'en' ? 'Models' : lang === 'ar' ? 'موديلاً' : 'Model'}`;
                if (def.cat === 'handles') {
                    tagTxt =
                        lang === 'en'
                            ? `${count} Models · ${colorCount} Colors`
                            : lang === 'ar'
                                ? `${count} موديلاً · ${colorCount} لوناً`
                                : `${count} Model · ${colorCount} Renk`;
                } else if (def.cat === 'chemicals') {
                    tagTxt = `${count} ${lang === 'en' ? 'Models · Rexon' : lang === 'ar' ? 'موديلاً · ريكسون' : 'Model · Rexon'}`;
                }

                const titleTxt =
                    custom.title && custom.title !== def.titleTr
                        ? custom.title
                        : lang === 'en'
                            ? def.titleEn
                            : lang === 'ar'
                                ? def.titleAr
                                : custom.title || def.titleTr;
                const descTxt =
                    custom.desc && custom.desc !== def.descTr
                        ? custom.desc
                        : lang === 'en'
                            ? def.descEn
                            : lang === 'ar'
                                ? def.descAr
                                : custom.desc || def.descTr;
                const imgSrc = custom.image || def.image;
                const seoPageMap = {
                    handles: 'kapi-kolu.html',
                    hinges: 'mentese.html',
                    locks: 'kilit-barel.html',
                    knobs: 'mobilya-kulpu.html',
                };
                const catHref = seoPageMap[def.cat] || `products.html?cat=${esc(def.cat)}`;

                return `<a href="${esc(catHref)}" class="collection-card">
                    <div class="collection-img-wrap">
                        <img src="${esc(imgSrc)}" alt="${esc(titleTxt)}" loading="lazy">
                    </div>
                    <div class="collection-body">
                        <span class="collection-tag">${esc(tagTxt)}</span>
                        <h3>${esc(titleTxt)}</h3>
                        <p>${esc(descTxt)}</p>
                        <span class="collection-link"><span>${esc(viewModelsLabel)}</span> <i class="fa-solid fa-arrow-right"></i></span>
                    </div>
                </a>`;
            }).join('');

            let featList = [];
            if (Array.isArray(sc.featuredProducts)) {
                featList = sc.featuredProducts;
            } else if (sc.showFeaturedCard !== false) {
                featList = [{ productId: sc.featuredProductId || 'troy-brawo', badge: '', customDesc: '' }];
            }

            const featCardsHtml = featList
                .map((entry) => {
                    const fp = state.products.find((p) => p.id === entry.productId);
                    if (!fp) return '';
                    const isPriced = !!fp.showPrice;
                    const badgeTxt = entry.badge
                        ? entry.badge
                        : isPriced
                            ? lang === 'en' ? 'Available Online' : lang === 'ar' ? 'متاح أونلاين' : 'Online Satışta'
                            : lang === 'en' ? 'Featured Model' : lang === 'ar' ? 'موديل مميز' : 'Öne Çıkan Model';
                    const pName = trProductName(fp);
                    const codeLine = `${fp.code}${fp.rozetCode ? ' · ' + fp.rozetCode : ''}`;
                    const priceShort = new Intl.NumberFormat('tr-TR').format(Number(fp.priceAyna || 0));
                    const descTxt = entry.customDesc
                        ? entry.customDesc
                        : isPriced
                            ? lang === 'en'
                                ? `Configure options and add to cart starting from ${formatTRY(fp.priceAyna)}.`
                                : lang === 'ar'
                                    ? `اختر المواصفات وأضف إلى السلة ابتداءً من ${formatTRY(fp.priceAyna)}.`
                                    : `${formatTRY(fp.priceAyna)} fiyatından başlayan seçeneklerle hemen inceleyip sepete ekleyin.`
                            : lang === 'en'
                                ? 'Select dimensions/finishes and request a quick manufacturer quote.'
                                : lang === 'ar'
                                    ? 'اختر المواصفات واطلب عرض سعر مباشر من المصنع.'
                                    : 'Hemen seçeneklerini belirleyip doğrudan fabrika teklifi talep edin.';
                    const btnTxt = isPriced
                        ? lang === 'en'
                            ? `Configure & Buy (${priceShort} ₺)`
                            : lang === 'ar'
                                ? `اختر وأضف للسلة (${priceShort} ₺)`
                                : `Seç & Sepete Ekle (${priceShort} ₺)`
                        : lang === 'en'
                            ? 'Configure & Get Quote'
                            : lang === 'ar'
                                ? 'اختر واطلب عرض سعر'
                                : 'Seç & Teklif Al';

                    return `<div class="collection-card collection-card-featured">
                        <div class="collection-img-wrap">
                            <img src="${esc(fp.image || fp.imageAyna || '')}" alt="${esc(pName)}" loading="lazy">
                            <span class="ecom-badge-mat">${esc(badgeTxt)}</span>
                        </div>
                        <div class="collection-body">
                            <span class="collection-tag">${esc(codeLine)}</span>
                            <h3>${esc(pName)}</h3>
                            <p>${esc(descTxt)}</p>
                            <button type="button" class="btn btn-primary" data-quick-brawo="${esc(fp.id)}" style="width:100%;padding:10px 14px;font-size:0.84rem;">
                                ${esc(btnTxt)}
                            </button>
                        </div>
                    </div>`;
                })
                .join('');

            homeGrid.innerHTML = catCardsHtml + featCardsHtml;
        }
    }

    function renderPreviewBanner() {
        if (!state.isLocalPreview || document.getElementById('mmzara-preview-banner')) return;
        const banner = document.createElement('div');
        banner.id = 'mmzara-preview-banner';
        banner.className = 'preview-mode-banner';
        banner.setAttribute('role', 'status');
        banner.innerHTML = `
            <span><i class="fa-solid fa-eye"></i> Admin Önizleme Modu (Sadece sizin tarayıcınızda görünür)</span>
            <button type="button" class="preview-reset-btn" id="mmzara-exit-preview-btn">Canlıya Dön</button>
        `;
        document.body.appendChild(banner);
        document.getElementById('mmzara-exit-preview-btn')?.addEventListener('click', () => {
            localStorage.removeItem(LS_OVERRIDE_KEY);
            location.reload();
        });
    }

    document.addEventListener('DOMContentLoaded', async () => {
        setupDialogFallback();
        loadCart();
        bindEvents();
        try {
            await loadCatalog();
            applySiteContent();
            renderPreviewBanner();
            applyUrlFilters();
            syncStaticStoreLabels();
            if (document.getElementById('ecom-grid')) {
                renderCatalog();
            }
        } catch (err) {
            console.error('Failed to load catalog:', err);
            const grid = document.getElementById('ecom-grid');
            if (grid) {
                grid.innerHTML = `<div class="catalog-empty"><h3>Katalog yüklenemedi</h3><p>Lütfen sayfayı yenileyin.</p></div>`;
            }
        }
    });
})();
