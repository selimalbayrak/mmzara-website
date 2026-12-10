/**
 * MMZARA METAL - Admin Panel (Auth, Product/Price Management, Orders, GitHub Publish)
 */
(() => {
    const LS_OVERRIDE_KEY = 'mmzara_catalog_override';
    const LS_ORDERS_KEY = 'mmzara_orders';
    const LS_PAYMENT_KEY = 'mmzara_payment_config';
    const LS_PASS_HASH_KEY = 'mmzara_admin_pass_hash';
    const LS_GH_KEY = 'mmzara_github_cfg';
    const SS_GH_TOKEN_KEY = 'mmzara_github_session_token';
    const SS_AUTH_KEY = 'mmzara_admin_authed';
    const SS_FAIL_KEY = 'mmzara_admin_login_fails';
    const ADMIN_AUTH_URL = 'https://mmzara-paytr.mmzara.workers.dev/api/admin/login';
    const FALLBACK_PASS_HASH = '988ab381875918f6c9c8810128e0be75070229b305e701fe31d55cad92367dad';

    const state = {
        catalog: null,
        products: [],
        orders: [],
        dirty: false,
        editingProduct: null,
        filters: {
            search: '',
            category: 'all',
            material: 'all',
        },
    };

    function esc(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function showToast(msg) {
        const el = document.getElementById('ad-toast');
        if (!el) return;
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => el.classList.remove('show'), 3200);
    }

    async function sha256(text) {
        const data = new TextEncoder().encode(text);
        const hashBuf = await crypto.subtle.digest('SHA-256', data);
        return Array.from(new Uint8Array(hashBuf))
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('');
    }

    function utf8ToBase64(str) {
        const bytes = new TextEncoder().encode(str);
        let bin = '';
        for (let i = 0; i < bytes.length; i++) {
            bin += String.fromCharCode(bytes[i]);
        }
        return btoa(bin);
    }

    async function verifyPassword(input) {
        if (window.location.protocol !== 'file:') {
            try {
                const res = await fetch(ADMIN_AUTH_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ password: input }),
                });
                const json = await res.json().catch(() => null);
                if (json && json.configured === true) {
                    return Boolean(json.ok);
                }
            } catch {
                // Fall back to local hash verification when offline
            }
        }
        const inputHash = await sha256(input);
        const storedHash = localStorage.getItem(LS_PASS_HASH_KEY);
        const targetHash = storedHash || FALLBACK_PASS_HASH;
        return inputHash === targetHash;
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

    async function initDashboard() {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('admin-app').style.display = 'block';

        const res = await fetch('data/products.json', { cache: 'no-store' });
        const base = await res.json();

        let data = base;
        const overrideRaw = localStorage.getItem(LS_OVERRIDE_KEY);
        if (overrideRaw) {
            try {
                const ov = JSON.parse(overrideRaw);
                if (ov && Array.isArray(ov.products)) {
                    data = { ...base, ...ov };
                }
            } catch {
                // ignore bad override
            }
        }

        state.catalog = data;
        state.products = data.products || [];
        loadOrders();
        populateFilterOptions();
        loadSettingsInputs();
        renderKPIs();
        renderProductsTable();
        renderOrdersTable();
    }

    function loadOrders() {
        try {
            state.orders = JSON.parse(localStorage.getItem(LS_ORDERS_KEY) || '[]');
        } catch {
            state.orders = [];
        }
    }

    function populateFilterOptions() {
        const matSel = document.getElementById('ad-mat-filter');
        if (!matSel) return;
        const mats = state.catalog?.materials || ['Alüminyum', 'Zamak', 'Zamak & Alüminyum', 'Paslanmaz Çelik', 'Çelik / Sac', 'Pirinç', 'Kimyasal / Boya'];
        matSel.innerHTML =
            '<option value="all">Tüm Hammaddeler</option>' +
            mats.map((m) => `<option value="${esc(m)}">${esc(m)}</option>`).join('');
    }

    function renderKPIs() {
        const el = document.getElementById('admin-kpis');
        if (!el) return;
        const total = state.products.length;
        const pricedCnt = state.products.filter((p) => p.showPrice).length;
        const quoteCnt = total - pricedCnt;
        const ordersCnt = state.orders.length;

        el.innerHTML = `
            <div class="kpi-card">
                <div class="kpi-label">Toplam Ürün</div>
                <div class="kpi-value">${total}</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Online Fiyatlı / Teklif Al</div>
                <div class="kpi-value" style="font-size:1.25rem;margin-top:6px;">${pricedCnt} Fiyatlı · ${quoteCnt} Teklif</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">3 Aşamalı Kapı Kolu</div>
                <div class="kpi-value">${state.products.filter((p) => p.has3Step).length}</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Kayıtlı Sipariş / Durum</div>
                <div class="kpi-value" style="font-size:1.15rem;margin-top:8px;">
                    ${ordersCnt} Sipariş · ${state.dirty ? '<span style="color:#d97706;">Kaydedilmemiş Değişiklik</span>' : '<span style="color:#16a34a;">Güncel</span>'}
                </div>
            </div>
        `;
    }

    function getFilteredProducts() {
        const q = state.filters.search.trim().toLocaleLowerCase('tr');
        return state.products.filter((p) => {
            if (state.filters.category !== 'all' && p.category !== state.filters.category) return false;
            if (state.filters.material !== 'all') {
                if (state.filters.material === 'Zamak & Alüminyum') {
                    if (p.material !== 'Zamak' && p.material !== 'Alüminyum' && p.material !== 'Zamak & Alüminyum') return false;
                } else if (p.material !== state.filters.material) {
                    return false;
                }
            }
            if (q) {
                const hay = `${p.name} ${p.model} ${p.code} ${p.rozetCode || ''}`.toLocaleLowerCase('tr');
                if (!hay.includes(q)) return false;
            }
            return true;
        });
    }

    function getVariantDisabledSummary(p) {
        const vs = p?.variantStock;
        if (!vs || typeof vs !== 'object') return '';
        const parts = [];
        const mounts = (vs.disabledMounts || []).length;
        const colors = (vs.disabledColors || []).length;
        const locks = (vs.disabledLocks || []).length;
        const opts = (vs.disabledOptions || []).length;
        const fins = (vs.disabledFinishes || []).length;
        if (mounts) parts.push(`${mounts} tip`);
        if (colors) parts.push(`${colors} renk`);
        if (locks) parts.push(`${locks} kilit`);
        if (opts) parts.push(`${opts} seçenek`);
        if (fins) parts.push(`${fins} kaplama`);
        return parts.length ? `${parts.join(', ')} kapalı` : '';
    }

    function renderProductsTable() {
        const tbody = document.getElementById('ad-products-tbody');
        if (!tbody) return;
        const list = getFilteredProducts();

        if (!list.length) {
            tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:30px;color:var(--ad-muted);">Eşleşen ürün bulunamadı.</td></tr>`;
            return;
        }

        tbody.innerHTML = list
            .map((p) => {
                const rozetCell = p.has3Step
                    ? `<input type="number" class="inline-price-input" data-inline-rozet="${esc(p.id)}" value="${Number(p.priceRozet || p.priceAyna)}" min="0">`
                    : `<span style="color:var(--ad-muted);">—</span>`;
                const vsSummary = getVariantDisabledSummary(p);
                const vsBadge = vsSummary
                    ? `<br><button type="button" class="ad-vs-badge" data-edit-variants-pid="${esc(p.id)}" title="Seçenek stoklarını düzenle"><i class="fa-solid fa-sliders"></i> ${esc(vsSummary)}</button>`
                    : '';
                return `<tr>
                    <td><img class="ad-thumb" src="${esc(p.image || p.imageAyna || '')}" alt="" loading="lazy"></td>
                    <td>
                        <strong>${esc(p.name)}</strong><br>
                        <span style="font-size:0.75rem;color:var(--ad-muted);">${esc(p.code)}${p.rozetCode ? ' / ' + esc(p.rozetCode) : ''}</span>
                        ${vsBadge}
                    </td>
                    <td>${esc(p.category)}</td>
                    <td>${esc(p.material)}</td>
                    <td>
                        <input type="number" class="inline-price-input" data-inline-ayna="${esc(p.id)}" value="${Number(p.priceAyna || 0)}" min="0">
                    </td>
                    <td>${rozetCell}</td>
                    <td>
                        <input type="checkbox" data-inline-showprice="${esc(p.id)}" ${p.showPrice ? 'checked' : ''} aria-label="Fiyat Göster">
                    </td>
                    <td>
                        <input type="checkbox" data-inline-stock="${esc(p.id)}" ${p.inStock !== false ? 'checked' : ''} aria-label="Stokta">
                    </td>
                    <td style="white-space:nowrap;">
                        <button type="button" class="ad-btn" style="padding:5px 9px;" data-edit-variants-pid="${esc(p.id)}" title="Seçenek Stokları (Ayna/Renk/Kilit)">
                            <i class="fa-solid fa-sliders"></i>
                        </button>
                        <button type="button" class="ad-btn" style="padding:5px 9px;" data-edit-pid="${esc(p.id)}" title="Düzenle">
                            <i class="fa-solid fa-pen"></i>
                        </button>
                        <button type="button" class="ad-btn ad-btn-danger" style="padding:5px 9px;" data-del-pid="${esc(p.id)}" title="Sil">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </td>
                </tr>`;
            })
            .join('');
    }

    function renderOrdersTable() {
        const tbody = document.getElementById('ad-orders-tbody');
        if (!tbody) return;
        loadOrders();
        if (!state.orders.length) {
            tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:30px;color:var(--ad-muted);">Henüz sipariş kaydı yok. Mağaza üzerinden test siparişi oluşturduğunuzda burada listelenir.</td></tr>`;
            return;
        }
        const statuses = ['Ödeme Alındı', 'Havale Bekleniyor', 'Hazırlanıyor', 'Kargolandı', 'İptal'];
        tbody.innerHTML = state.orders
            .map((o, idx) => {
                const dt = new Date(o.createdAt).toLocaleString('tr-TR');
                const itemsStr = (o.items || [])
                    .map((it) => `${esc(it.qty)}x ${esc(it.name)} (${esc(it.variant)}) [${esc(it.sku)}]`)
                    .join('<br>');
                return `<tr>
                    <td><strong>${esc(o.id)}</strong></td>
                    <td style="font-size:0.78rem;">${esc(dt)}</td>
                    <td style="font-size:0.8rem;">
                        <strong>${esc(o.customer?.fullname)}</strong><br>
                        ${esc(o.customer?.phone)}<br>
                        ${esc(o.customer?.district)}/${esc(o.customer?.city)}
                    </td>
                    <td style="font-size:0.78rem;">${itemsStr}</td>
                    <td style="font-size:0.8rem;">${esc(o.paymentMethod)}</td>
                    <td><strong>${Number(o.total || 0).toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺</strong></td>
                    <td>
                        <select class="ad-select" data-order-status="${idx}">
                            ${statuses.map((s) => `<option value="${esc(s)}" ${o.status === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
                        </select>
                    </td>
                </tr>`;
            })
            .join('');
    }

    function buildCatalogPayload() {
        return {
            ...state.catalog,
            updatedAt: new Date().toISOString().slice(0, 10),
            products: state.products,
        };
    }

    function saveLocalPreview() {
        const payload = buildCatalogPayload();
        localStorage.setItem(LS_OVERRIDE_KEY, JSON.stringify(payload));
        state.dirty = false;
        renderKPIs();
        showToast('Değişiklikler yerel mağaza önizlemesine kaydedildi!');
    }

    async function publishToGitHub() {
        const ghCfg = JSON.parse(localStorage.getItem(LS_GH_KEY) || '{}');
        const token =
            document.getElementById('gh-token')?.value.trim() ||
            sessionStorage.getItem(SS_GH_TOKEN_KEY) ||
            ghCfg.token ||
            '';
        const repo = document.getElementById('gh-repo')?.value.trim() || ghCfg.repo || 'selimalbayrak/mmzara-website';
        const branch = document.getElementById('gh-branch')?.value.trim() || ghCfg.branch || 'main';
        const rememberToken = !!document.getElementById('gh-remember-token')?.checked;

        if (!token) {
            showToast('Lütfen önce Ayarlar sekmesinden GitHub Token girin.');
            document.querySelector('[data-tab="settings"]')?.click();
            return;
        }

        sessionStorage.setItem(SS_GH_TOKEN_KEY, token);
        const storedGh = { repo, branch };
        if (rememberToken) {
            storedGh.token = token;
        }
        localStorage.setItem(LS_GH_KEY, JSON.stringify(storedGh));
        saveLocalPreview();

        const apiUrl = `https://api.github.com/repos/${repo}/contents/data/products.json`;
        const headers = {
            Authorization: `Bearer ${token}`,
            Accept: 'application/vnd.github+json',
            'Content-Type': 'application/json',
        };

        try {
            showToast('GitHub üzerinden canlıya yayınlanıyor...');
            const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
            if (!getRes.ok) throw new Error(`GitHub okuma hatası (${getRes.status})`);
            const getJson = await getRes.json();

            const jsonStr = JSON.stringify(buildCatalogPayload(), null, 2);
            const putRes = await fetch(apiUrl, {
                method: 'PUT',
                headers,
                body: JSON.stringify({
                    message: `Katalog güncellemesi (${new Date().toISOString().slice(0, 16)})`,
                    content: utf8ToBase64(jsonStr),
                    sha: getJson.sha,
                    branch,
                }),
            });

            if (!putRes.ok) {
                const errText = await putRes.text();
                throw new Error(`Yayınlama hatası (${putRes.status}): ${errText.slice(0, 120)}`);
            }
            state.dirty = false;
            renderKPIs();
            showToast('Başarılı! mmzara.com ~30 saniye içinde güncellenecek.');
        } catch (err) {
            console.error(err);
            alert(err.message);
        }
    }

    function compressImageFileToDataUrl(file, maxDim = 600) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    canvas.width = maxDim;
                    canvas.height = maxDim;
                    const ctx = canvas.getContext('2d');
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(0, 0, maxDim, maxDim);
                    const scale = Math.min((maxDim * 0.88) / img.width, (maxDim * 0.88) / img.height);
                    const w = img.width * scale;
                    const h = img.height * scale;
                    ctx.drawImage(img, (maxDim - w) / 2, (maxDim - h) / 2, w, h);
                    resolve(canvas.toDataURL('image/jpeg', 0.84));
                };
                img.onerror = reject;
                img.src = reader.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    function renderVariantStockControls(p, has3Step) {
        const wrap = document.getElementById('pf-variant-stock-wrap');
        if (!wrap) return;

        const vs = p?.variantStock || {};
        const disabledMounts = new Set(vs.disabledMounts || []);
        const disabledColors = new Set(vs.disabledColors || []);
        const disabledLocks = new Set(vs.disabledLocks || []);
        const disabledOptions = new Set(vs.disabledOptions || []);
        const disabledFinishes = new Set(vs.disabledFinishes || []);

        const makeChip = (group, value, label, isChecked, swatch = '') => `
            <label class="vs-chip ${isChecked ? '' : 'is-off'}">
                <input type="checkbox" data-vs-group="${esc(group)}" value="${esc(value)}" ${isChecked ? 'checked' : ''}>
                ${swatch ? `<span class="vs-dot" style="background:${esc(swatch)};"></span>` : ''}
                <span>${esc(label)}</span>
            </label>`;

        if (has3Step) {
            const colors = state.catalog?.colors || [];
            const rozetLabel = p?.rosetteType === 'kare' ? 'Rozetli (Kare)' : 'Rozetli (Yuvarlak)';
            const locks = [
                { id: 'oda', label: 'Oda (Anahtarlı)' },
                { id: 'yale', label: 'Yale (Silindirli)' },
                { id: 'wc', label: 'WC (Banyo)' },
            ];

            wrap.innerHTML = `
                <div class="variant-stock-panel">
                    <div class="vs-panel-title">
                        <span><i class="fa-solid fa-sliders"></i> 3 Aşamalı Seçenek Stok Yönetimi</span>
                        <span class="vs-panel-hint">İşaretli = Stokta / Açık · İşaretsiz = Stokta Yok (Kapalı)</span>
                    </div>

                    <div class="vs-group">
                        <div class="vs-group-head">
                            <span>1. Aşama — Ayna / Rozet</span>
                        </div>
                        <div class="vs-chip-grid">
                            ${makeChip('mount', 'ayna', 'Aynalı', !disabledMounts.has('ayna'))}
                            ${makeChip('mount', 'rozet', rozetLabel, !disabledMounts.has('rozet'))}
                        </div>
                    </div>

                    <div class="vs-group">
                        <div class="vs-group-head">
                            <span>2. Aşama — Renk Seçenekleri (${colors.length} Renk)</span>
                            <div class="vs-mini-actions">
                                <button type="button" class="vs-mini-btn" data-vs-all="color:on">Tümünü Aç</button>
                                <button type="button" class="vs-mini-btn" data-vs-all="color:off">Tümünü Kapat</button>
                            </div>
                        </div>
                        <div class="vs-color-grid">
                            ${colors.map((c) => makeChip('color', c.code, `${c.code} ${c.name}`, !disabledColors.has(c.code), c.swatch)).join('')}
                        </div>
                    </div>

                    <div class="vs-group">
                        <div class="vs-group-head">
                            <span>3. Aşama — Kilit Tipi</span>
                        </div>
                        <div class="vs-chip-grid">
                            ${locks.map((l) => makeChip('lock', l.id, l.label, !disabledLocks.has(l.id))).join('')}
                        </div>
                    </div>
                </div>`;
            return;
        }

        const opts = Array.isArray(p?.options) ? p.options : [];
        const fins = Array.isArray(p?.finishOptions) ? p.finishOptions : [];

        if (!opts.length && !fins.length) {
            wrap.innerHTML = `
                <div class="variant-stock-panel">
                    <div class="vs-panel-title">
                        <span><i class="fa-solid fa-sliders"></i> Seçenek Stok Yönetimi</span>
                        <span class="vs-panel-hint">Bu ürünün alt varyant seçeneği yok; genel stok durumunu tablodaki Stok kutusundan yönetebilirsiniz.</span>
                    </div>
                </div>`;
            return;
        }

        wrap.innerHTML = `
            <div class="variant-stock-panel">
                <div class="vs-panel-title">
                    <span><i class="fa-solid fa-sliders"></i> Seçenek Stok Yönetimi</span>
                    <span class="vs-panel-hint">İşaretli = Stokta / Açık · İşaretsiz = Stokta Yok (Kapalı)</span>
                </div>
                ${
                    opts.length
                        ? `<div class="vs-group">
                            <div class="vs-group-head">
                                <span>Model / Ölçü Seçenekleri</span>
                                <div class="vs-mini-actions">
                                    <button type="button" class="vs-mini-btn" data-vs-all="option:on">Tümünü Aç</button>
                                    <button type="button" class="vs-mini-btn" data-vs-all="option:off">Tümünü Kapat</button>
                                </div>
                            </div>
                            <div class="vs-chip-grid">
                                ${opts.map((o) => makeChip('option', o, o, !disabledOptions.has(o))).join('')}
                            </div>
                          </div>`
                        : ''
                }
                ${
                    fins.length
                        ? `<div class="vs-group">
                            <div class="vs-group-head">
                                <span>Kaplama / Renk Seçenekleri</span>
                                <div class="vs-mini-actions">
                                    <button type="button" class="vs-mini-btn" data-vs-all="finish:on">Tümünü Aç</button>
                                    <button type="button" class="vs-mini-btn" data-vs-all="finish:off">Tümünü Kapat</button>
                                </div>
                            </div>
                            <div class="vs-chip-grid">
                                ${fins.map((f) => makeChip('finish', f, f, !disabledFinishes.has(f))).join('')}
                            </div>
                          </div>`
                        : ''
                }
            </div>`;
    }

    function collectVariantStockFromForm(has3Step) {
        const wrap = document.getElementById('pf-variant-stock-wrap');
        if (!wrap) return null;

        const readDisabled = (group) =>
            Array.from(wrap.querySelectorAll(`input[data-vs-group="${group}"]`))
                .filter((cb) => !cb.checked)
                .map((cb) => cb.value);

        const vs = {};
        if (has3Step) {
            const mounts = readDisabled('mount');
            const colors = readDisabled('color');
            const locks = readDisabled('lock');
            if (mounts.length) vs.disabledMounts = mounts;
            if (colors.length) vs.disabledColors = colors;
            if (locks.length) vs.disabledLocks = locks;
        } else {
            const opts = readDisabled('option');
            const fins = readDisabled('finish');
            if (opts.length) vs.disabledOptions = opts;
            if (fins.length) vs.disabledFinishes = fins;
        }
        return Object.keys(vs).length ? vs : null;
    }

    function openProductDialog(pid = null, focusVariants = false) {
        const dlg = document.getElementById('ad-product-dialog');
        const title = document.getElementById('ad-dialog-title');
        const p = pid ? state.products.find((x) => x.id === pid) : null;
        state.editingProduct = p;

        title.textContent = p ? `Düzenle: ${p.name}` : 'Yeni Ürün Ekle';
        document.getElementById('pf-id').value = p ? p.id : '';
        document.getElementById('pf-name').value = p ? p.name : '';
        document.getElementById('pf-model').value = p ? p.model : '';
        document.getElementById('pf-code').value = p ? p.code : '';
        document.getElementById('pf-rozet-code').value = p ? (p.rozetCode || '') : '';
        document.getElementById('pf-category').value = p ? p.category : 'handles';
        document.getElementById('pf-material').value = p ? p.material : 'Alüminyum';
        document.getElementById('pf-price-ayna').value = p ? Number(p.priceAyna || 0) : 400;
        document.getElementById('pf-price-rozet').value = p ? Number(p.priceRozet || p.priceAyna || 0) : 450;
        document.getElementById('pf-rosette').value = p ? (p.rosetteType || 'yuvarlak') : 'yuvarlak';
        document.getElementById('pf-has3step').value = p ? String(!!p.has3Step) : 'true';
        document.getElementById('pf-show-price').value = p ? String(!!p.showPrice) : 'false';
        document.getElementById('pf-img-ayna').value = p ? (p.imageAyna || p.image || '') : 'public/images/product_1.jpg';
        document.getElementById('pf-img-rozet').value = p ? (p.imageRozet || p.image || '') : 'public/images/rosette.jpg';
        document.getElementById('pf-desc').value = p ? (p.description || '') : '';
        renderVariantStockControls(p, p ? !!p.has3Step : true);

        if (dlg && !dlg.open) dlg.showModal();
        if (focusVariants) {
            requestAnimationFrame(() => {
                document.getElementById('pf-variant-stock-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
        }
    }

    function loadSettingsInputs() {
        try {
            const gh = JSON.parse(localStorage.getItem(LS_GH_KEY) || '{}');
            const sessionTok = sessionStorage.getItem(SS_GH_TOKEN_KEY) || '';
            const activeTok = sessionTok || gh.token || '';
            if (activeTok) document.getElementById('gh-token').value = activeTok;
            const rememberChk = document.getElementById('gh-remember-token');
            if (rememberChk) rememberChk.checked = Boolean(gh.token);
            if (gh.repo) document.getElementById('gh-repo').value = gh.repo;
            if (gh.branch) document.getElementById('gh-branch').value = gh.branch;

            const pos = JSON.parse(localStorage.getItem(LS_PAYMENT_KEY) || '{}');
            if (pos.provider) document.getElementById('pos-provider').value = pos.provider;
            if (pos.mode) document.getElementById('pos-mode').value = pos.mode;
            if (pos.endpointUrl) document.getElementById('pos-endpoint').value = pos.endpointUrl;
        } catch {
            // ignore
        }
    }

    function bindAdminEvents() {
        // Tabs
        document.querySelectorAll('.ad-tab-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.ad-tab-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                const target = btn.dataset.tab;
                ['products', 'orders', 'settings'].forEach((t) => {
                    const sec = document.getElementById(`tab-${t}`);
                    if (sec) sec.style.display = t === target ? 'flex' : 'none';
                });
            });
        });

        // Filters
        document.getElementById('ad-search')?.addEventListener('input', (e) => {
            state.filters.search = e.target.value;
            renderProductsTable();
        });
        document.getElementById('ad-cat-filter')?.addEventListener('change', (e) => {
            state.filters.category = e.target.value;
            renderProductsTable();
        });
        document.getElementById('ad-mat-filter')?.addEventListener('change', (e) => {
            state.filters.material = e.target.value;
            renderProductsTable();
        });

        // Inline edits
        document.getElementById('ad-products-tbody')?.addEventListener('change', (e) => {
            const aynaInp = e.target.closest('[data-inline-ayna]');
            const rozetInp = e.target.closest('[data-inline-rozet]');
            const showPriceChk = e.target.closest('[data-inline-showprice]');
            const stockChk = e.target.closest('[data-inline-stock]');
            if (aynaInp) {
                const p = state.products.find((x) => x.id === aynaInp.dataset.inlineAyna);
                if (p) {
                    p.priceAyna = Math.max(0, Number(aynaInp.value) || 0);
                    state.dirty = true;
                    renderKPIs();
                    showToast(`${p.name} fiyatı güncellendi (Kaydetmeyi unutmayın)`);
                }
            } else if (rozetInp) {
                const p = state.products.find((x) => x.id === rozetInp.dataset.inlineRozet);
                if (p) {
                    p.priceRozet = Math.max(0, Number(rozetInp.value) || 0);
                    state.dirty = true;
                    renderKPIs();
                    showToast(`${p.name} rozet fiyatı güncellendi`);
                }
            } else if (showPriceChk) {
                const p = state.products.find((x) => x.id === showPriceChk.dataset.inlineShowprice);
                if (p) {
                    p.showPrice = showPriceChk.checked;
                    state.dirty = true;
                    renderKPIs();
                    showToast(`${p.name}: ${p.showPrice ? 'Fiyatlı satış açıldı' : 'Teklif Al moduna alındı'}`);
                }
            } else if (stockChk) {
                const p = state.products.find((x) => x.id === stockChk.dataset.inlineStock);
                if (p) {
                    p.inStock = stockChk.checked;
                    state.dirty = true;
                    renderKPIs();
                }
            }
        });

        document.getElementById('ad-products-tbody')?.addEventListener('click', (e) => {
            const varBtn = e.target.closest('[data-edit-variants-pid]');
            const editBtn = e.target.closest('[data-edit-pid]');
            const delBtn = e.target.closest('[data-del-pid]');
            if (varBtn) {
                openProductDialog(varBtn.dataset.editVariantsPid, true);
            } else if (editBtn) {
                openProductDialog(editBtn.dataset.editPid);
            } else if (delBtn) {
                const id = delBtn.dataset.delPid;
                const p = state.products.find((x) => x.id === id);
                if (p && confirm(`"${p.name}" ürününü silmek istediğinize emin misiniz?`)) {
                    state.products = state.products.filter((x) => x.id !== id);
                    state.dirty = true;
                    renderKPIs();
                    renderProductsTable();
                    showToast('Ürün silindi.');
                }
            }
        });

        // Bulk price apply
        document.getElementById('btn-bulk-apply')?.addEventListener('click', () => {
            const scope = document.getElementById('bulk-scope').value;
            const mode = document.getElementById('bulk-mode').value;
            const val = Number(document.getElementById('bulk-val').value);
            if (!val) {
                showToast('Lütfen geçerli bir sayı girin.');
                return;
            }
            const targets = scope === 'filtered'
                ? getFilteredProducts()
                : state.products.filter((p) => scope === 'all' || p.category === scope);

            targets.forEach((p) => {
                const calc = (oldP) => {
                    const n = mode === 'percent' ? oldP * (1 + val / 100) : oldP + val;
                    return Math.max(1, Math.round(n));
                };
                p.priceAyna = calc(Number(p.priceAyna || 0));
                if (p.priceRozet) p.priceRozet = calc(Number(p.priceRozet));
            });

            state.dirty = true;
            renderKPIs();
            renderProductsTable();
            showToast(`${targets.length} ürünün fiyatı toplu güncellendi!`);
        });

        function applyBulkShowPrice(flag) {
            const scope = document.getElementById('bulk-scope').value;
            const targets = scope === 'filtered'
                ? getFilteredProducts()
                : state.products.filter((p) => scope === 'all' || p.category === scope);
            targets.forEach((p) => { p.showPrice = flag; });
            state.dirty = true;
            renderKPIs();
            renderProductsTable();
            showToast(`${targets.length} ürün ${flag ? 'Fiyatlı Satış' : 'Teklif Al'} moduna alındı!`);
        }

        document.getElementById('btn-bulk-showprice')?.addEventListener('click', () => applyBulkShowPrice(true));
        document.getElementById('btn-bulk-quote')?.addEventListener('click', () => applyBulkShowPrice(false));

        // Add / Save product form
        document.getElementById('btn-add-product')?.addEventListener('click', () => openProductDialog(null));

        document.getElementById('pf-has3step')?.addEventListener('change', (e) => {
            renderVariantStockControls(state.editingProduct, e.target.value === 'true');
        });

        document.getElementById('pf-variant-stock-wrap')?.addEventListener('change', (e) => {
            const cb = e.target.closest('input[data-vs-group]');
            if (cb) {
                cb.closest('.vs-chip')?.classList.toggle('is-off', !cb.checked);
            }
        });

        document.getElementById('pf-variant-stock-wrap')?.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-vs-all]');
            if (!btn) return;
            const [group, mode] = btn.dataset.vsAll.split(':');
            const checked = mode === 'on';
            document.querySelectorAll(`#pf-variant-stock-wrap input[data-vs-group="${group}"]`).forEach((cb) => {
                cb.checked = checked;
                cb.closest('.vs-chip')?.classList.toggle('is-off', !checked);
            });
        });

        document.getElementById('pf-file-ayna')?.addEventListener('change', async (e) => {
            const f = e.target.files?.[0];
            if (f) document.getElementById('pf-img-ayna').value = await compressImageFileToDataUrl(f);
        });
        document.getElementById('pf-file-rozet')?.addEventListener('change', async (e) => {
            const f = e.target.files?.[0];
            if (f) document.getElementById('pf-img-rozet').value = await compressImageFileToDataUrl(f);
        });

        document.getElementById('ad-product-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const existingId = document.getElementById('pf-id').value;
            const prev = existingId ? state.products.find((x) => x.id === existingId) : null;
            const has3 = document.getElementById('pf-has3step').value === 'true';
            const imgA = document.getElementById('pf-img-ayna').value.trim();
            const imgR = document.getElementById('pf-img-rozet').value.trim();
            const newName = document.getElementById('pf-name').value.trim();
            const variantStock = collectVariantStockFromForm(has3);
            const obj = {
                id: existingId || 'custom-' + Date.now(),
                name: newName,
                nameEn: prev && prev.name === newName && prev.nameEn ? prev.nameEn : newName,
                nameAr: prev && prev.name === newName && prev.nameAr ? prev.nameAr : newName,
                model: document.getElementById('pf-model').value.trim(),
                code: document.getElementById('pf-code').value.trim(),
                rozetCode: document.getElementById('pf-rozet-code').value.trim(),
                category: document.getElementById('pf-category').value,
                material: document.getElementById('pf-material').value,
                rosetteType: document.getElementById('pf-rosette').value,
                has3Step: has3,
                showPrice: document.getElementById('pf-show-price').value === 'true',
                priceAyna: Number(document.getElementById('pf-price-ayna').value) || 0,
                priceRozet: Number(document.getElementById('pf-price-rozet').value) || Number(document.getElementById('pf-price-ayna').value) || 0,
                wcExtra: prev?.wcExtra ?? 30,
                image: imgA || 'public/images/product_1.jpg',
                imageAyna: imgA || 'public/images/product_1.jpg',
                imageRozet: imgR || imgA || 'public/images/rosette.jpg',
                description: document.getElementById('pf-desc').value.trim(),
                inStock: prev ? prev.inStock !== false : true,
            };

            if (existingId) {
                const idx = state.products.findIndex((x) => x.id === existingId);
                if (idx !== -1) {
                    const merged = { ...state.products[idx], ...obj };
                    if (variantStock) merged.variantStock = variantStock;
                    else delete merged.variantStock;
                    state.products[idx] = merged;
                }
            } else {
                if (variantStock) obj.variantStock = variantStock;
                state.products.unshift(obj);
            }

            state.dirty = true;
            document.getElementById('ad-product-dialog')?.close();
            renderKPIs();
            renderProductsTable();
            showToast('Ürün kaydedildi. Önizlemeye veya GitHub’a yayınlamayı unutmayın.');
        });

        // Orders status update
        document.getElementById('ad-orders-tbody')?.addEventListener('change', (e) => {
            const sel = e.target.closest('[data-order-status]');
            if (!sel) return;
            const idx = Number(sel.dataset.orderStatus);
            if (state.orders[idx]) {
                state.orders[idx].status = sel.value;
                localStorage.setItem(LS_ORDERS_KEY, JSON.stringify(state.orders));
                showToast('Sipariş durumu güncellendi.');
            }
        });

        document.getElementById('btn-refresh-orders')?.addEventListener('click', () => {
            renderOrdersTable();
            renderKPIs();
        });

        // Save preview & Publish buttons
        document.getElementById('btn-save-preview')?.addEventListener('click', saveLocalPreview);
        document.getElementById('btn-publish-github')?.addEventListener('click', publishToGitHub);
        document.getElementById('btn-gh-save-publish')?.addEventListener('click', publishToGitHub);

        document.getElementById('btn-gh-clear-token')?.addEventListener('click', () => {
            sessionStorage.removeItem(SS_GH_TOKEN_KEY);
            try {
                const gh = JSON.parse(localStorage.getItem(LS_GH_KEY) || '{}');
                delete gh.token;
                localStorage.setItem(LS_GH_KEY, JSON.stringify(gh));
            } catch {
                localStorage.removeItem(LS_GH_KEY);
            }
            const tokInp = document.getElementById('gh-token');
            const remChk = document.getElementById('gh-remember-token');
            if (tokInp) tokInp.value = '';
            if (remChk) remChk.checked = false;
            showToast('GitHub token bu tarayıcıdan temizlendi.');
        });

        document.getElementById('btn-export-json')?.addEventListener('click', () => {
            const blob = new Blob([JSON.stringify(buildCatalogPayload(), null, 2)], { type: 'application/json' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'products.json';
            a.click();
            URL.revokeObjectURL(a.href);
        });

        document.getElementById('input-import-json')?.addEventListener('change', (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                try {
                    const parsed = JSON.parse(reader.result);
                    if (!Array.isArray(parsed.products)) throw new Error('Geçersiz products.json formatı');
                    state.catalog = parsed;
                    state.products = parsed.products;
                    state.dirty = true;
                    renderKPIs();
                    renderProductsTable();
                    showToast(`${state.products.length} ürün içe aktarıldı!`);
                } catch (err) {
                    alert(err.message);
                }
            };
            reader.readAsText(file);
        });

        document.getElementById('btn-reset-preview')?.addEventListener('click', () => {
            if (confirm('Yerel tarayıcıdaki kaydedilmiş taslak değişiklikler silinip data/products.json orijinaline dönülecek. Emin misiniz?')) {
                localStorage.removeItem(LS_OVERRIDE_KEY);
                location.reload();
            }
        });

        document.getElementById('btn-save-pos')?.addEventListener('click', () => {
            const cfg = {
                provider: document.getElementById('pos-provider').value,
                mode: document.getElementById('pos-mode').value,
                endpointUrl: document.getElementById('pos-endpoint').value.trim(),
            };
            localStorage.setItem(LS_PAYMENT_KEY, JSON.stringify(cfg));
            showToast('PayTR / iyzico POS ayarları kaydedildi.');
        });

        document.getElementById('btn-change-pass')?.addEventListener('click', async () => {
            const np = document.getElementById('new-admin-pass').value.trim();
            if (np.length < 6) {
                showToast('Şifre en az 6 karakter olmalıdır.');
                return;
            }
            const h = await sha256(np);
            localStorage.setItem(LS_PASS_HASH_KEY, h);
            document.getElementById('new-admin-pass').value = '';
            showToast('Admin şifresi güncellendi.');
        });

        document.getElementById('btn-logout')?.addEventListener('click', () => {
            sessionStorage.removeItem(SS_AUTH_KEY);
            sessionStorage.removeItem(SS_GH_TOKEN_KEY);
            location.reload();
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        setupDialogFallback();
        bindAdminEvents();

        if (sessionStorage.getItem(SS_AUTH_KEY) === '1') {
            initDashboard();
        }

        document.getElementById('login-form')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const errEl = document.getElementById('login-error');
            let failState = { count: 0, lockUntil: 0 };
            try {
                failState = JSON.parse(sessionStorage.getItem(SS_FAIL_KEY) || '{"count":0,"lockUntil":0}');
            } catch {
                failState = { count: 0, lockUntil: 0 };
            }

            if (failState.lockUntil && Date.now() < failState.lockUntil) {
                const remSec = Math.ceil((failState.lockUntil - Date.now()) / 1000);
                if (errEl) {
                    errEl.textContent = `Çok fazla hatalı deneme. Lütfen ${remSec} saniye bekleyin.`;
                    errEl.style.display = 'block';
                }
                return;
            }

            const pwd = document.getElementById('login-password').value;
            if (await verifyPassword(pwd)) {
                sessionStorage.removeItem(SS_FAIL_KEY);
                sessionStorage.setItem(SS_AUTH_KEY, '1');
                if (errEl) errEl.style.display = 'none';
                await initDashboard();
            } else {
                const nextCount = (failState.count || 0) + 1;
                const nextState =
                    nextCount >= 5
                        ? { count: 0, lockUntil: Date.now() + 60_000 }
                        : { count: nextCount, lockUntil: 0 };
                sessionStorage.setItem(SS_FAIL_KEY, JSON.stringify(nextState));
                if (errEl) {
                    errEl.textContent =
                        nextState.lockUntil > 0
                            ? 'Çok fazla hatalı deneme. Lütfen 60 saniye bekleyin.'
                            : 'Hatalı şifre.';
                    errEl.style.display = 'block';
                }
            }
        });
    });
})();
