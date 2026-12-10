/**
 * MMZARA METAL - Core Website Logic
 * Includes: Persistent TR/EN/AR mapping, Hero Video toggle, Menu interactions, Contact Mail + Mailto fallback
 */

document.addEventListener('DOMContentLoaded', () => {
    const LS_LANG_KEY = 'mmzara_lang';
    const LS_VIDEO_PAUSED_KEY = 'mmzara_hero_video_paused';
    let currentLang = localStorage.getItem(LS_LANG_KEY) || 'tr';
    if (!['tr', 'en', 'ar'].includes(currentLang)) currentLang = 'tr';

    // Elements
    const header = document.getElementById('header');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const langTr = document.getElementById('lang-tr');
    const langEn = document.getElementById('lang-en');
    const langAr = document.getElementById('lang-ar');
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const directMailBtn = document.getElementById('direct-mailto-btn');
    const heroVideo = document.getElementById('hero-video');
    const heroBg = document.getElementById('hero-bg');
    const heroVideoToggle = document.getElementById('hero-video-toggle');

    // ==========================================================================
    // 1. Language Switcher (TR / EN / AR)
    // ==========================================================================
    const translations = {
        tr: {
            placeholderName: 'Örn. Ahmet Yılmaz',
            placeholderEmail: 'name@company.com',
            placeholderPhone: '+90 5xx xxx xx xx',
            placeholderMessage: 'Taleplerinizi veya sormak istediklerinizi yazınız...',
            sending: 'Gönderiliyor...',
            formSuccess: 'Mesajınız başarıyla gönderildi! En kısa sürede sizinle iletişime geçeceğiz.',
            formErrorLocal: 'Yerel önizlemede FormSubmit çalışmaz; doğrudan e-posta uygulamanızla göndermek için aşağıdaki bağlantıya tıklayın:',
            formErrorLive: 'Form servisi yanıt vermedi (ilk kurulumda info@mmzara.com aktivasyonu gerekebilir). Aşağıdan doğrudan e-posta ile gönderebilirsiniz:',
            openMailClient: 'E-Posta Uygulamasıyla Gönder (info@mmzara.com)',
            pauseVideo: 'Videoyu Durdur',
            playVideo: 'Videoyu Oynat',
            mailSubject: 'MMZARA Metal Web Sitesi - Teklif / İletişim Talebi',
            wrongCaptcha: 'Güvenlik sorusu cevabı hatalı. Lütfen işlemi tekrar yanıtlayın.',
            tooFast: 'Lütfen formu doldurmak için birkaç saniye bekleyip tekrar gönderin.',
            rateLimit: 'Az önce mesaj gönderdiniz. Yeni bir mesaj için lütfen biraz bekleyin.',
            spamBlocked: 'Mesajınızda çok fazla bağlantı bulunduğu için otomatik engellendi. Lütfen e-posta ile ulaşın.',
        },
        en: {
            placeholderName: 'e.g. John Doe',
            placeholderEmail: 'name@company.com',
            placeholderPhone: '+1 xxx xxx xxxx',
            placeholderMessage: 'Type your requests or questions here...',
            sending: 'Sending...',
            formSuccess: 'Your message has been sent successfully! We will contact you shortly.',
            formErrorLocal: 'FormSubmit is disabled on localhost preview; use the direct email link below to send your message:',
            formErrorLive: 'Form service could not deliver automatically. Please send directly via your email app using the link below:',
            openMailClient: 'Send via Email App (info@mmzara.com)',
            pauseVideo: 'Pause Video',
            playVideo: 'Play Video',
            mailSubject: 'MMZARA Metal Website - Quote / Contact Request',
            wrongCaptcha: 'Security verification answer is incorrect. Please try the new question.',
            tooFast: 'Please take a few seconds to complete the form before submitting.',
            rateLimit: 'You just sent a message. Please wait a moment before sending another.',
            spamBlocked: 'Your message was blocked because it contains too many links.',
        },
        ar: {
            placeholderName: 'مثال: أحمد محمد',
            placeholderEmail: 'name@company.com',
            placeholderPhone: '+90 5xx xxx xx xx',
            placeholderMessage: 'اكتب طلباتك أو استفساراتك هنا...',
            sending: 'جاري الإرسال...',
            formSuccess: 'تم إرسال رسالتك بنجاح! سنتصل بك في أقرب وقت ممكن.',
            formErrorLocal: 'خدمة النماذج لا تعمل على المعاينة المحلية؛ يمكنك الإرسال مباشرة عبر تطبيق البريد الإلكتروني أدناه:',
            formErrorLive: 'تعذر الإرسال التلقائي عبر النموذج. يرجى الإرسال مباشرة عبر تطبيق البريد الإلكتروني أدناه:',
            openMailClient: 'إرسال عبر البريد الإلكتروني (info@mmzara.com)',
            pauseVideo: 'إيقاف الفيديو',
            playVideo: 'تشغيل الفيديو',
            mailSubject: 'موقع MMZARA Metal - طلب عرض سعر / تواصل',
            wrongCaptcha: 'إجابة التحقق الأمني غير صحيحة. يرجى المحاولة مرة أخرى.',
            tooFast: 'يرجى الانتظار بضع ثوانٍ قبل إرسال النموذج.',
            rateLimit: 'لقد أرسلت رسالة للتو. يرجى الانتظار قليلاً قبل الإرسال مجدداً.',
            spamBlocked: 'تم حظر الرسالة لاحتوائها على روابط كثيرة.',
        },
    };

    function updateVideoToggleLabel() {
        if (!heroVideoToggle || !heroVideo) return;
        const t = translations[currentLang] || translations.tr;
        const isPaused = heroVideo.paused;
        const icon = heroVideoToggle.querySelector('i');
        const label = heroVideoToggle.querySelector('span');
        if (icon) {
            icon.className = isPaused ? 'fa-solid fa-play' : 'fa-solid fa-pause';
        }
        if (label) {
            label.textContent = isPaused ? t.playVideo : t.pauseVideo;
        }
        heroVideoToggle.setAttribute('aria-pressed', String(isPaused));
    }

    function switchLanguage(lang) {
        if (!['tr', 'en', 'ar'].includes(lang)) lang = 'tr';
        currentLang = lang;
        localStorage.setItem(LS_LANG_KEY, lang);

        document.querySelectorAll('.lang-btn').forEach((btn) => btn.classList.remove('active'));
        const activeBtn = document.getElementById(`lang-${lang}`);
        if (activeBtn) activeBtn.classList.add('active');

        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

        document.querySelectorAll('[data-tr]').forEach((el) => {
            const translationText = el.getAttribute(`data-${lang}`);
            if (!translationText) return;
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return;

            const icon = el.querySelector('i');
            if (icon) {
                const iconPos = el.firstElementChild === icon ? 'start' : 'end';
                el.innerHTML = '';
                if (iconPos === 'start') {
                    el.appendChild(icon);
                    el.appendChild(document.createTextNode(' ' + translationText));
                } else {
                    el.appendChild(document.createTextNode(translationText + ' '));
                    el.appendChild(icon);
                }
            } else {
                el.textContent = translationText;
            }
        });

        const inputName = document.getElementById('form-name');
        const inputEmail = document.getElementById('form-email');
        const inputPhone = document.getElementById('form-phone');
        const textareaMsg = document.getElementById('form-message');

        if (inputName) inputName.placeholder = translations[lang].placeholderName;
        if (inputEmail) inputEmail.placeholder = translations[lang].placeholderEmail;
        if (inputPhone) inputPhone.placeholder = translations[lang].placeholderPhone;
        if (textareaMsg) textareaMsg.placeholder = translations[lang].placeholderMessage;

        updateVideoToggleLabel();
        window.dispatchEvent(new CustomEvent('mmzara:langchange', { detail: { lang } }));
    }

    if (langTr) langTr.addEventListener('click', () => switchLanguage('tr'));
    if (langEn) langEn.addEventListener('click', () => switchLanguage('en'));
    if (langAr) langAr.addEventListener('click', () => switchLanguage('ar'));

    // ==========================================================================
    // 2. Hero Video Play / Pause Optimization Control
    // ==========================================================================
    if (heroVideo && heroVideoToggle) {
        const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const savedPaused = localStorage.getItem(LS_VIDEO_PAUSED_KEY) === '1';

        if (prefersReduced || savedPaused) {
            heroVideo.pause();
            heroBg?.classList.add('is-paused');
        }

        heroVideoToggle.addEventListener('click', () => {
            if (heroVideo.paused) {
                heroVideo.play().catch(() => {});
                heroBg?.classList.remove('is-paused');
                localStorage.setItem(LS_VIDEO_PAUSED_KEY, '0');
            } else {
                heroVideo.pause();
                heroBg?.classList.add('is-paused');
                localStorage.setItem(LS_VIDEO_PAUSED_KEY, '1');
            }
            updateVideoToggleLabel();
        });
    }

    // ==========================================================================
    // 3. Navigation Header Scroll Effect
    // ==========================================================================
    window.addEventListener('scroll', () => {
        if (!header) return;
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        highlightNavLinkOnScroll();
    });

    function highlightNavLinkOnScroll() {
        const scrollPosition = window.scrollY + 120;
        document.querySelectorAll('section[id]').forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach((link) => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else if (link.getAttribute('href')?.startsWith('#')) {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }

    // ==========================================================================
    // 4. Mobile Menu Interactions
    // ==========================================================================
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-xmark');
                } else {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navMenu?.classList.remove('active');
            const icon = mobileToggle?.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });

    // ==========================================================================
    // 5. Contact Form Submission + Quote Prefill + Mailto Fallback
    // ==========================================================================
    function buildMailtoHref() {
        const name = document.getElementById('form-name')?.value.trim() || '';
        const email = document.getElementById('form-email')?.value.trim() || '';
        const phone = document.getElementById('form-phone')?.value.trim() || '';
        const msg = document.getElementById('form-message')?.value.trim() || '';
        const subj = (translations[currentLang] || translations.tr).mailSubject;
        const bodyLines = [
            name ? `Ad Soyad: ${name}` : '',
            email ? `E-Posta: ${email}` : '',
            phone ? `Telefon: ${phone}` : '',
            '',
            msg || '',
        ]
            .filter((x, i, arr) => x !== '' || (i > 0 && arr[i - 1] !== ''))
            .join('\n');
        return `mailto:info@mmzara.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(bodyLines)}`;
    }

    // Prefill quote message if navigated with ?quote=...
    const urlParams = new URLSearchParams(window.location.search);
    const quoteParam = urlParams.get('quote');
    if (quoteParam) {
        const msgBox = document.getElementById('form-message');
        if (msgBox) msgBox.value = quoteParam;
    }

    if (directMailBtn) {
        directMailBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = buildMailtoHref();
        });
    }

    const SS_LAST_SUBMIT_KEY = 'mmzara_contact_last_submit';
    const formLoadedAt = Date.now();
    let expectedHumanSum = 0;

    function refreshHumanChallenge() {
        const qEl = document.getElementById('form-human-question');
        const ansEl = document.getElementById('form-human-answer');
        const a = Math.floor(Math.random() * 8) + 2;
        const b = Math.floor(Math.random() * 9) + 1;
        expectedHumanSum = a + b;
        if (qEl) qEl.textContent = `${a} + ${b} = ?`;
        if (ansEl) ansEl.value = '';
    }

    refreshHumanChallenge();

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const t = translations[currentLang] || translations.tr;
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnHtml = submitBtn.innerHTML;

            const honeyVal = document.getElementById('form-website')?.value.trim() || '';
            if (honeyVal) {
                formStatus.className = 'form-message-status success';
                formStatus.textContent = t.formSuccess;
                contactForm.reset();
                refreshHumanChallenge();
                return;
            }

            if (Date.now() - formLoadedAt < 2500) {
                formStatus.className = 'form-message-status error';
                formStatus.textContent = t.tooFast;
                return;
            }

            const lastSent = Number(sessionStorage.getItem(SS_LAST_SUBMIT_KEY) || 0);
            if (lastSent && Date.now() - lastSent < 45000) {
                formStatus.className = 'form-message-status error';
                formStatus.textContent = t.rateLimit;
                return;
            }

            const userAnswer = Number(document.getElementById('form-human-answer')?.value);
            if (!Number.isFinite(userAnswer) || userAnswer !== expectedHumanSum) {
                formStatus.className = 'form-message-status error';
                formStatus.textContent = t.wrongCaptcha;
                refreshHumanChallenge();
                return;
            }

            const formData = new FormData(contactForm);
            const data = {};
            formData.forEach((value, key) => {
                if (key !== '_honey') data[key] = value;
            });

            const msgText = String(data.message || '');
            const urlMatches = msgText.match(/(https?:\/\/|www\.)/gi) || [];
            if (urlMatches.length >= 3 || /\b(viagra|cialis|casino|crypto\s*signal|porn|seo\s*service)\b/i.test(msgText)) {
                formStatus.className = 'form-message-status error';
                formStatus.textContent = t.spamBlocked;
                return;
            }

            data._subject = t.mailSubject;
            data._replyto = data.email || '';
            data._template = 'table';
            data._honey = '';

            const mailtoUrl = buildMailtoHref();
            const isLocal = ['localhost', '127.0.0.1', ''].includes(window.location.hostname);

            if (isLocal || window.location.protocol === 'file:') {
                formStatus.className = 'form-message-status error';
                formStatus.innerHTML = `${t.formErrorLocal}<br><a href="${mailtoUrl}" style="display:inline-block;margin-top:8px;text-decoration:underline;font-weight:700;color:var(--color-primary-dark);">${t.openMailClient}</a>`;
                window.location.href = mailtoUrl;
                return;
            }

            submitBtn.disabled = true;
            submitBtn.innerHTML = `${t.sending} <i class="fa-solid fa-spinner fa-spin"></i>`;
            formStatus.className = 'form-message-status';
            formStatus.textContent = '';

            fetch('https://formsubmit.co/ajax/0b9989bbdb5610767d12c705d108cb90', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify(data),
            })
                .then((response) => response.json().then((res) => ({ ok: response.ok, res })))
                .then(({ ok, res }) => {
                    if (ok && (res.success === 'true' || res.success === true)) {
                        sessionStorage.setItem(SS_LAST_SUBMIT_KEY, String(Date.now()));
                        formStatus.classList.add('success');
                        formStatus.textContent = t.formSuccess;
                        contactForm.reset();
                        refreshHumanChallenge();
                    } else {
                        throw new Error(res?.message || 'FormSubmit error');
                    }
                })
                .catch(() => {
                    formStatus.className = 'form-message-status error';
                    formStatus.innerHTML = `${t.formErrorLive}<br><a href="${mailtoUrl}" style="display:inline-block;margin-top:8px;text-decoration:underline;font-weight:700;color:var(--color-primary-dark);">${t.openMailClient}</a>`;
                })
                .finally(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHtml;
                });
        });
    }

    // Apply persisted language on load
    switchLanguage(currentLang);
});
