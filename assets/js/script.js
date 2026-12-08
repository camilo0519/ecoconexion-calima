/**
 * Conexión Eco Calima - Lógica del Buscador, Catálogo Dinámico y Motor de Reservas (Airbnb Style)
 */

document.addEventListener('DOMContentLoaded', async () => {
    // Cargar base de datos desde MySQL
    await window.BookingData.init();

    // Cargar datos de Colombia y asignarlos globalmente
    try {
        const response = await fetch('assets/js/colombia-data.json');
        window.colombiaData = await response.json();
    } catch (e) {
        console.error("Error al cargar colombia-data.json:", e);
    }

    // --- 1. Header Sticky & Cambio de Color ---
    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // --- 2. Menú Móvil ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // --- 3. Sistema de Acordeón FAQ ---
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const isActive = faqItem.classList.contains('active');

            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
            });

            if (!isActive) {
                faqItem.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // ==========================================================================
    // LÓGICA DEL MOTOR DE BÚSQUEDA Y RESERVAS
    // ==========================================================================

    // Referencias HTML del Buscador y Grilla
    const searchForm = document.getElementById('airbnb-search-bar');
    const explorerGrid = document.getElementById('explorer-grid-container');
    const categoryTabsContainer = document.getElementById('category-tabs-list');
    const noResultsMsg = document.getElementById('no-results-msg');
    const bookingPageHost = document.getElementById('booking-page-wizard-host');
    const searchDateInput = document.getElementById('search-date');
    const searchCheckinInput = document.getElementById('search-checkin');
    const searchCheckoutInput = document.getElementById('search-checkout');

    // Estado global de filtrado
    const initialCatalogCategory = document.body.dataset.catalogCategory || 'todos';
    const catalogMode = document.body.dataset.catalogMode || 'full';
    let currentCategoryFilter = initialCatalogCategory;
    let searchQuery = '';
    let searchGuestsFilter = 0;
    let searchDateFilter = '';
    let searchCheckinFilter = '';
    let searchCheckoutFilter = '';

    const explorerMobileCount = document.getElementById('explorer-mobile-count');
    const explorerRailPrev = document.getElementById('explorer-rail-prev');
    const explorerRailNext = document.getElementById('explorer-rail-next');
    const explorerRailStatus = document.getElementById('explorer-rail-status');
    const prefersReducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let explorerPendingIdx = null;
    let explorerLastSettledIdx = 0;
    let explorerUserNavigated = false;

    const getExplorerRailMetrics = () => {
        if (!explorerGrid) return { cards: [], currentIdx: 0, baseOffset: 0, maxScroll: 0 };
        const cards = Array.from(explorerGrid.querySelectorAll('.explorer-card'));
        if (!cards.length) return { cards: [], currentIdx: 0, baseOffset: 0, maxScroll: 0 };
        const baseOffset = cards[0].offsetLeft;
        const scrollLeft = explorerGrid.scrollLeft;
        const maxScroll = Math.max(0, explorerGrid.scrollWidth - explorerGrid.clientWidth);
        let currentIdx = 0;
        let minDist = Infinity;
        cards.forEach((card, idx) => {
            const snapPos = Math.min(card.offsetLeft - baseOffset, maxScroll);
            const dist = Math.abs(scrollLeft - snapPos);
            if (dist < minDist) {
                minDist = dist;
                currentIdx = idx;
            }
        });
        return { cards, currentIdx, baseOffset, maxScroll };
    };

    const syncExplorerRailState = (announce = false) => {
        if (!explorerRailPrev || !explorerRailNext || !explorerGrid) return;
        const { cards, currentIdx, maxScroll } = getExplorerRailMetrics();
        if (cards.length <= 1) {
            explorerRailPrev.disabled = true;
            explorerRailNext.disabled = true;
            return;
        }

        const wasPrevFocused = document.activeElement === explorerRailPrev;
        const wasNextFocused = document.activeElement === explorerRailNext;
        const prevDisabled = currentIdx <= 0 && explorerGrid.scrollLeft <= 2;
        const nextDisabled = currentIdx >= cards.length - 1 || explorerGrid.scrollLeft >= maxScroll - 2;

        explorerRailPrev.disabled = prevDisabled;
        explorerRailNext.disabled = nextDisabled;

        if (prevDisabled && wasPrevFocused && !nextDisabled) {
            explorerRailNext.focus();
        } else if (nextDisabled && wasNextFocused && !prevDisabled) {
            explorerRailPrev.focus();
        }

        if (announce && explorerRailStatus && explorerUserNavigated && currentIdx !== explorerLastSettledIdx) {
            explorerRailStatus.textContent = `Experiencia ${currentIdx + 1} de ${cards.length}`;
        }
        explorerLastSettledIdx = currentIdx;
    };

    const scrollExplorerRailBy = (delta) => {
        if (!explorerGrid) return;
        const { cards, currentIdx, baseOffset, maxScroll } = getExplorerRailMetrics();
        if (!cards.length) return;
        const anchorIdx = explorerPendingIdx !== null ? explorerPendingIdx : currentIdx;
        const targetIdx = Math.max(0, Math.min(cards.length - 1, anchorIdx + delta));
        explorerPendingIdx = targetIdx;
        explorerUserNavigated = true;
        const targetLeft = Math.min(cards[targetIdx].offsetLeft - baseOffset, maxScroll);
        explorerGrid.scrollTo({
            left: targetLeft,
            behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
    };

    const syncActiveCategoryTab = () => {
        document.querySelectorAll('.category-tab-btn').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.category === currentCategoryFilter);
            const isActive = btn.dataset.category === currentCategoryFilter;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    };

    const scrollToExplorer = () => {
        const explorerSection = document.getElementById('explorar');
        if (explorerSection) {
            explorerSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const applyCategoryFilter = (categoryKey) => {
        currentCategoryFilter = categoryKey;
        const searchCategorySelect = document.getElementById('search-category');
        if (searchCategorySelect && window.BookingData.CATEGORIES[categoryKey]) {
            searchCategorySelect.value = categoryKey;
        }
        syncActiveCategoryTab();
        renderCatalog();
    };

    // Inicializar catálogo y pestañas de categorías
    const initExplorer = () => {
        const searchCategorySelect = document.getElementById('search-category');

        // 1. Renderizar pestañas
        if (categoryTabsContainer) {
            categoryTabsContainer.innerHTML = '';
            const tabsWrapper = categoryTabsContainer.closest('.category-tabs-wrapper');
            Object.entries(window.BookingData.CATEGORIES).forEach(([key, value]) => {
                const btn = document.createElement('button');
                btn.className = `category-tab-btn ${key === currentCategoryFilter ? 'active' : ''}`;
                btn.type = 'button';
                const isActive = key === currentCategoryFilter;
                btn.className = `category-tab-btn ${isActive ? 'active' : ''}`;
                btn.dataset.category = key;
                btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
                btn.innerHTML = `<span>${value.icon}</span> ${value.label}`;

                btn.addEventListener('click', () => {
                    applyCategoryFilter(key);
                    if (tabsWrapper && tabsWrapper.scrollWidth > tabsWrapper.clientWidth) {
                        const targetScroll = btn.offsetLeft - (tabsWrapper.clientWidth - btn.offsetWidth) / 2;
                        tabsWrapper.scrollTo({
                            left: Math.max(0, targetScroll),
                            behavior: prefersReducedMotion() ? 'auto' : 'smooth'
                        });
                    }
                });

                categoryTabsContainer.appendChild(btn);
            });
        }

        if (explorerRailPrev && explorerRailNext && explorerGrid) {
            explorerRailPrev.addEventListener('click', () => scrollExplorerRailBy(-1));
            explorerRailNext.addEventListener('click', () => scrollExplorerRailBy(1));

            const handleRailSettle = () => {
                explorerPendingIdx = null;
                syncExplorerRailState(true);
            };

            if ('onscrollend' in window) {
                explorerGrid.addEventListener('scrollend', handleRailSettle);
            } else {
                let scrollSettleTimer = null;
                explorerGrid.addEventListener('scroll', () => {
                    explorerUserNavigated = true;
                    clearTimeout(scrollSettleTimer);
                    scrollSettleTimer = setTimeout(handleRailSettle, 120);
                }, { passive: true });
            }

            explorerGrid.addEventListener('pointerdown', () => {
                explorerUserNavigated = true;
            }, { passive: true });
            explorerGrid.addEventListener('keydown', () => {
                explorerUserNavigated = true;
            });
        }

        if (searchCategorySelect && window.BookingData.CATEGORIES[currentCategoryFilter]) {
            searchCategorySelect.value = currentCategoryFilter;
        }

        // 2. Renderizar grilla inicial
        renderCatalog();

        // 3. Listener del formulario de búsqueda con búsqueda instantánea en vivo
        const searchInputEl = document.getElementById('search-input');
        const searchGuestsSelect = document.getElementById('search-guests');

        if (searchInputEl) {
            searchInputEl.addEventListener('input', () => {
                searchQuery = searchInputEl.value.trim().toLowerCase();
                renderCatalog();
            });
        }

        if (searchCategorySelect) {
            searchCategorySelect.addEventListener('change', () => {
                currentCategoryFilter = searchCategorySelect.value;
                syncActiveCategoryTab();
                renderCatalog();
            });
        }

        if (searchGuestsSelect) {
            searchGuestsSelect.addEventListener('change', () => {
                searchGuestsFilter = parseInt(searchGuestsSelect.value, 10) || 0;
                renderCatalog();
            });
        }

        if (searchForm) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                searchQuery = searchInputEl ? searchInputEl.value.trim().toLowerCase() : '';
                currentCategoryFilter = searchCategorySelect ? searchCategorySelect.value : initialCatalogCategory;
                searchGuestsFilter = searchGuestsSelect ? parseInt(searchGuestsSelect.value, 10) || 0 : 0;
                searchDateFilter = searchDateInput ? searchDateInput.value : '';
                searchCheckinFilter = searchCheckinInput ? searchCheckinInput.value : '';
                searchCheckoutFilter = searchCheckoutInput ? searchCheckoutInput.value : '';

                // Sincronizar estado visual de las pestañas
                syncActiveCategoryTab();
                renderCatalog();
                scrollToExplorer();
            });
        }

        document.querySelectorAll('[data-service-filter]').forEach((link) => {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                const categoryKey = link.getAttribute('data-service-filter');
                if (!categoryKey) return;

                applyCategoryFilter(categoryKey);
                scrollToExplorer();
            });
        });
    };

    const getPackageNights = (product) => {
        if (!product) return 1;
        if (typeof product.packageNights === 'number' && product.packageNights > 0) return product.packageNights;
        if (typeof product.nights === 'number' && product.nights > 0) return product.nights;

        // Parse from features (e.g. "Alojamiento 1 Noche", "2 Noches en Cabaña")
        if (Array.isArray(product.features)) {
            for (const f of product.features) {
                const matchNoche = f.match(/(\d+)\s*Noche/i);
                if (matchNoche) return parseInt(matchNoche[1], 10);
            }
        }

        // Parse from title, subtitle or duration
        const textToSearch = `${product.title || ''} ${product.subtitle || ''} ${product.duration || ''}`;
        const matchNoche = textToSearch.match(/(\d+)\s*Noche/i);
        if (matchNoche) return parseInt(matchNoche[1], 10);

        const matchDias = textToSearch.match(/(\d+)\s*D[íi]as?/i);
        if (matchDias) {
            const dias = parseInt(matchDias[1], 10);
            return Math.max(1, dias - 1);
        }

        return 1;
    };

    const getProductMinGuests = (product) => {
        if (!product) return 1;
        const cfg = product.pricingConfig;
        if (cfg) {
            if (cfg.model === 'only_couples' || cfg.onlyCouples) return 2;
            if (cfg.model === 'min_guests_group' || cfg.minGuests === 3) return cfg.minGuests || 3;
            if (cfg.model === 'package_couple_or_group') return 2;
            if (cfg.model === 'tiered' && Array.isArray(cfg.tiers) && cfg.tiers[0]) return cfg.tiers[0].min || 2;
            if (cfg.model === 'per_person') return 1;
            if (typeof cfg.minGuests === 'number') return cfg.minGuests;
        }
        if (product.category === 'paquetes') return 2;
        return 1;
    };

    const calculateDynamicProductPrice = (product, guestsCount, childrenCount = 0) => {
        const totalGuests = Math.max(1, (guestsCount || 1) + (childrenCount || 0));
        const cfg = product?.pricingConfig;
        let baseTotal = 0;
        let unitPrice = product?.price || 0;
        let priceLabel = 'persona';
        let calcNote = '';
        let isCouplePlan = false;
        let activeTier = null;
        let adultTotal = 0;
        let childTotal = 0;
        const isLodging = product?.category === 'alojamiento' || product?.category === 'glamping' || product?.category === 'hoteles' || (product?.priceType === 'night' && product?.category !== 'pasadia' && product?.category !== 'deportes');

        if (isLodging) {
            unitPrice = product?.price || 0;
            priceLabel = 'noche';
            return {
                baseTotal: unitPrice,
                unitPrice,
                priceLabel,
                calcNote: '',
                isCouplePlan: false,
                activeTier: null,
                adultTotal: unitPrice,
                childTotal: 0
            };
        }

        if (cfg) {
            if (cfg.model === 'only_couples' || cfg.onlyCouples) {
                unitPrice = cfg.couplePrice || product.price || 689000;
                const couplesCount = Math.max(1, Math.ceil(totalGuests / 2));
                baseTotal = unitPrice * couplesCount;
                priceLabel = couplesCount > 1 ? `${couplesCount} parejas` : 'pareja';
                calcNote = couplesCount > 1
                    ? `Tarifa Parejas (${couplesCount} parejas / ${couplesCount * 2} pers): $${baseTotal.toLocaleString('es-CO')} COP`
                    : `Tarifa Pareja (2 pers): $${unitPrice.toLocaleString('es-CO')} COP`;
                isCouplePlan = true;
                adultTotal = baseTotal;
                childTotal = 0;
            } else if (cfg.model === 'min_guests_group' || (cfg.minGuests === 3 && !cfg.couplePrice)) {
                unitPrice = cfg.personPrice || product.price || 0;
                const discount = product.childDiscountRate || 0;
                adultTotal = unitPrice * (guestsCount || 1);
                childTotal = (unitPrice * (1 - discount)) * (childrenCount || 0);
                baseTotal = adultTotal + childTotal;
                priceLabel = 'persona';
                calcNote = `$${unitPrice.toLocaleString('es-CO')} COP x ${totalGuests} pers (De 3 personas en adelante)`;
                isCouplePlan = false;
            } else if (cfg.model === 'package_couple_or_group' || (cfg.couplePrice && cfg.personPrice)) {
                if (totalGuests <= 2) {
                    baseTotal = cfg.couplePrice;
                    unitPrice = cfg.couplePrice;
                    priceLabel = 'pareja';
                    calcNote = `Tarifa Pareja (2 pers): $${cfg.couplePrice.toLocaleString('es-CO')} COP`;
                    isCouplePlan = true;
                    adultTotal = cfg.couplePrice;
                    childTotal = 0;
                } else {
                    unitPrice = cfg.personPrice;
                    const discount = product.childDiscountRate || 0;
                    adultTotal = cfg.personPrice * (guestsCount || 1);
                    childTotal = (cfg.personPrice * (1 - discount)) * (childrenCount || 0);
                    baseTotal = adultTotal + childTotal;
                    priceLabel = 'persona';
                    calcNote = `$${cfg.personPrice.toLocaleString('es-CO')} COP x ${totalGuests} pers (Tarifa grupal 3+ pers)`;
                    isCouplePlan = false;
                }
            } else if (cfg.model === 'tiered' && Array.isArray(cfg.tiers) && cfg.tiers.length > 0) {
                const matchingTier = cfg.tiers.find(t => totalGuests >= t.min && totalGuests <= t.max);
                if (matchingTier) {
                    activeTier = matchingTier;
                    unitPrice = matchingTier.price;
                    calcNote = `Tarifa grupo (${matchingTier.label}): $${matchingTier.price.toLocaleString('es-CO')} COP / pers`;
                } else if (totalGuests < cfg.tiers[0].min) {
                    activeTier = cfg.tiers[0];
                    unitPrice = cfg.tiers[0].price;
                    calcNote = `Mínimo ${cfg.tiers[0].min} pers (${cfg.tiers[0].label}): $${unitPrice.toLocaleString('es-CO')} COP / pers`;
                } else {
                    const lastTier = cfg.tiers[cfg.tiers.length - 1];
                    activeTier = lastTier;
                    unitPrice = lastTier.price;
                    calcNote = `Tarifa grupo (${lastTier.label}): $${unitPrice.toLocaleString('es-CO')} COP / pers`;
                }
                const discount = product.childDiscountRate || 0;
                adultTotal = unitPrice * (guestsCount || 1);
                childTotal = (unitPrice * (1 - discount)) * (childrenCount || 0);
                baseTotal = adultTotal + childTotal;
                priceLabel = 'persona';
            } else {
                unitPrice = cfg.personPrice || product.price || 0;
                const discount = product.childDiscountRate || 0;
                adultTotal = unitPrice * (guestsCount || 1);
                childTotal = (unitPrice * (1 - discount)) * (childrenCount || 0);
                baseTotal = adultTotal + childTotal;
                priceLabel = 'persona';
                calcNote = `$${unitPrice.toLocaleString('es-CO')} COP x ${totalGuests} ${totalGuests === 1 ? 'persona' : 'personas'}`;
            }
        } else {
            unitPrice = product?.price || 0;
            const discount = product?.childDiscountRate || 0;
            adultTotal = unitPrice * (guestsCount || 1);
            childTotal = (unitPrice * (1 - discount)) * (childrenCount || 0);
            baseTotal = adultTotal + childTotal;
            priceLabel = 'persona';
            calcNote = `$${unitPrice.toLocaleString('es-CO')} COP x ${totalGuests} ${totalGuests === 1 ? 'persona' : 'personas'}`;
        }

        return {
            baseTotal,
            unitPrice,
            priceLabel,
            calcNote,
            isCouplePlan,
            activeTier,
            adultTotal,
            childTotal
        };
    };

    const renderOfficialPricingWidget = (product, totalGuests = 2) => {
        const container = document.getElementById('booking-page-pricing-table-container');
        if (container) {
            container.innerHTML = '';
        }
    };

    const buildBookingPageUrl = (productId) => {
        const params = new URLSearchParams({ product: productId });

        if (searchGuestsFilter) {
            params.set('guests', String(searchGuestsFilter));
        }

        if (searchDateFilter) {
            params.set('date', searchDateFilter);
        }

        if (searchCheckinFilter) {
            params.set('checkin', searchCheckinFilter);
        }

        if (searchCheckoutFilter) {
            params.set('checkout', searchCheckoutFilter);
        }

        return `booking.html?${params.toString()}`;
    };

    const getBookingWizardMarkup = (product, today, tomorrow, formatDate) => {
        const hasAddons = Boolean(product.addons && product.addons.length > 0);
        const isPackage = product.category === 'paquetes';
        const isLodging = product.priceType === 'night';
        const isRangeDate = isLodging || isPackage;
        const pkgNights = getPackageNights(product);

        // Pre-calcular fecha de checkout para paquetes si aplica
        if (isPackage && checkoutState.checkin) {
            const cin = new Date(checkoutState.checkin + 'T00:00:00');
            cin.setDate(cin.getDate() + pkgNights);
            checkoutState.checkout = formatDate(cin);
        }

        return `
            <div class="booking-engine-wizard">
                ${bookingRenderMode === 'modal' ? `
                <div class="booking-wizard-header">
                    <div>
                        <div class="booking-wizard-kicker">Reserva guiada</div>
                        <h2 class="booking-wizard-title">Reservar <span>${product.title}</span></h2>
                        <p class="booking-wizard-subtitle">Completa tu solicitud en pocos pasos. Ajusta fechas, servicios y datos de contacto antes de confirmar.</p>
                    </div>
                    <div class="booking-wizard-chip">
                        <strong>Capacidad máxima</strong>
                        <span>${product.maxGuests} personas por reserva</span>
                    </div>
                </div>
                ` : ''}
                
                <div class="wizard-steps-header">
                    <div class="wizard-step active" id="w-step-ind-1">
                        <div class="step-num">1</div>
                        <span>Fechas</span>
                    </div>
                    ${hasAddons ? `
                    <div class="wizard-step-line" id="w-step-line-2"></div>
                    <div class="wizard-step" id="w-step-ind-2">
                        <div class="step-num">2</div>
                        <span>Servicios</span>
                    </div>` : ''}
                    <div class="wizard-step-line" id="w-step-line-3"></div>
                    <div class="wizard-step" id="w-step-ind-3">
                        <div class="step-num">${hasAddons ? '3' : '2'}</div>
                        <span>Contacto</span>
                    </div>
                    <div class="wizard-step-line" id="w-step-line-4"></div>
                    <div class="wizard-step" id="w-step-ind-4">
                        <div class="step-num">${hasAddons ? '4' : '3'}</div>
                        <span>Resumen</span>
                    </div>
                </div>
                
                <div class="wizard-step-content active" id="w-step-1">
                    <h3>Selecciona tus fechas y acompañantes</h3>
                    <p class="wizard-step-lead">Define cuándo viajas y cuántas personas asistirán para calcular la disponibilidad y el valor de tu reserva.</p>
                    
                    <!-- Resumen de Precios Móvil (Solo visible en móvil) -->
                    <div class="wizard-mobile-price-summary">
                        <div class="w-mps-item">
                            <span class="w-mps-label">${isLodging ? 'Precio por noche' : 'Precio por persona'}</span>
                            <strong class="w-mps-value" id="w-mobile-unit-val">$${product.price.toLocaleString('es-CO')} COP</strong>
                        </div>
                        <div class="w-mps-divider"></div>
                        <div class="w-mps-item w-mps-highlight">
                            <span class="w-mps-label">Valor Total</span>
                            <strong class="w-mps-value w-mps-total" id="w-mobile-total-val">$${product.price.toLocaleString('es-CO')} COP</strong>
                        </div>
                    </div>

                    <div class="wizard-card">
                    <div class="wizard-fields-grid">
                        <div class="wizard-field-card ${isRangeDate ? '' : 'hidden'}" id="checkin-group" style="display: ${isRangeDate ? 'flex' : 'none'};">
                            <label>${isPackage ? 'Fecha de Llegada (Check-in)' : 'Fecha de Entrada (Check-in)'}</label>
                            <input type="date" id="w-checkin" value="${checkoutState.checkin}" min="${formatDate(today)}">
                            <span class="wizard-field-note">${isPackage ? `Inicio del paquete (${pkgNights} ${pkgNights === 1 ? 'noche' : 'noches'} / ${pkgNights + 1} días).` : 'Selecciona el día en que llegarás al alojamiento.'}</span>
                        </div>
                        <div class="wizard-field-card ${isRangeDate ? '' : 'hidden'}" id="checkout-group" style="display: ${isRangeDate ? 'flex' : 'none'};">
                            <label>${isPackage ? `Fecha de Salida (${pkgNights} ${pkgNights === 1 ? 'Noche' : 'Noches'})` : 'Fecha de Salida (Check-out)'}</label>
                            <input type="date" id="w-checkout" value="${checkoutState.checkout}" min="${formatDate(tomorrow)}" ${isPackage ? 'readonly style="opacity: 0.9; cursor: default;"' : ''}>
                            <span class="wizard-field-note">${isPackage ? `Calculada automáticamente: ${pkgNights} ${pkgNights === 1 ? 'noche incluida' : 'noches incluidas'}.` : 'La salida debe ser posterior a la fecha de entrada.'}</span>
                        </div>
                        <div class="wizard-field-card full ${!isRangeDate ? '' : 'hidden'}" id="singledate-group" style="display: ${!isRangeDate ? 'flex' : 'none'};">
                            <label>Fecha de la Experiencia</label>
                            <input type="date" id="w-singledate" value="${checkoutState.singleDate}" min="${formatDate(today)}">
                            <span class="wizard-field-note">Ideal para pasadías, tours o deportes con fecha única.</span>
                        </div>
                        <div class="wizard-field-card">
                            <div class="wizard-counter-head">
                                <label>Adultos</label>
                                <span class="wizard-counter-badge">Requerido</span>
                            </div>
                            <div class="number-picker">
                                <button type="button" class="np-btn" id="btn-adults-dec">-</button>
                                <span class="np-value" id="lbl-adults">${checkoutState.guests}</span>
                                <button type="button" class="np-btn" id="btn-adults-inc">+</button>
                            </div>
                            <span class="wizard-field-note">${(isPackage || (product.pricingConfig && product.pricingConfig.model === 'package_couple_or_group')) ? 'Mínimo 2 adultos (Tarifa Pareja). De 3+ personas aplica tarifa individual.' : ((product.pricingConfig && (product.pricingConfig.model === 'only_couples' || product.pricingConfig.onlyCouples)) ? 'Reserva en parejas (2, 4, 6, 8, 10... personas).' : 'Mínimo 1 adulto por reserva.')}</span>
                        </div>
                        <div class="wizard-field-card">
                            <div class="wizard-counter-head">
                                <label>Niños</label>
                                <span class="wizard-counter-badge" style="background: rgba(102, 187, 106, 0.1); border-color: rgba(102, 187, 106, 0.25); color: var(--primary-green-light);">4 a 10 años</span>
                            </div>
                            <div class="number-picker">
                                <button type="button" class="np-btn" id="btn-child-dec">-</button>
                                <span class="np-value" id="lbl-child">${checkoutState.children}</span>
                                <button type="button" class="np-btn" id="btn-child-inc">+</button>
                            </div>
                            <span class="wizard-field-note">0 a 3 años gratis.</span>
                        </div>
                    </div>
                    <div id="wizard-pricing-notice-box" style="margin-top: 14px; transition: all 0.3s ease;"></div>
                    </div>
                    <div class="wizard-footer">
                        ${bookingRenderMode === 'inline' ? '<button type="button" class="btn btn-outline wizard-btn w-prev-btn" id="w-btn-cancel-inline"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg><span>Volver a detalles</span></button>' : ''}
                        <button type="button" class="btn btn-gold wizard-btn w-next-btn" id="w-btn-goto-2"><span>Siguiente paso</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></button>
                    </div>
                </div>

                ${hasAddons ? `
                <div class="wizard-step-content" id="w-step-2" style="display: none;">
                    <div class="vacation-step-badge-wrap">
                        <span class="vacation-pill-tag">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                            Servicios Complementarios
                        </span>
                        <h3 style="font-size: 1.45rem; margin: 4px 0 8px; color: #fff;">Personaliza tu experiencia</h3>
                        <p class="wizard-step-lead" style="margin-bottom: 0;">Haz tu viaje a Calima aún más especial y cómodo. Elige los servicios adicionales ideales para tu grupo y disfruta de una estadía sin complicaciones.</p>
                        
                        <div class="vacation-trust-bar">
                            <span class="trust-item">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                                <span>Garantía de servicio</span>
                            </span>
                            <span class="trust-item">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                                <span>Sin cargos ocultos</span>
                            </span>
                            <span class="trust-item">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
                                <span>Cancelación o cambio flexible</span>
                            </span>
                        </div>
                    </div>

                    <div class="addons-list-container" id="w-addons-list"></div>

                    <div class="vacation-tip-card">
                        <div class="tip-icon">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
                        </div>
                        <div class="tip-body">
                            <strong>Recomendación para tu reserva:</strong>
                            <p>La mayoría de los visitantes incluyen el <em>Almuerzo de la Casa</em> y el <em>Transporte</em> para disfrutar desde su llegada sin preocupaciones de logística.</p>
                        </div>
                    </div>

                    <div class="wizard-footer" style="display: flex; justify-content: space-between; align-items: center;">
                        <button class="btn btn-outline wizard-btn w-prev-btn" id="w-btn-back-1"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg><span>Atrás</span></button>
                        <button class="btn btn-gold wizard-btn w-next-btn" id="w-btn-goto-3"><span>Siguiente paso</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></button>
                    </div>
                </div>` : ''}

                <div class="wizard-step-content" id="w-step-3" style="display: none;">
                    <h3>Datos del titular de la reserva</h3>
                    <p class="wizard-step-lead">Completa tus datos personales para confirmar la reserva. Toda la información es segura y confidencial.</p>
                    
                    <div class="personal-data-form">
                        <!-- Sección: Datos de Identidad -->
                        <div class="form-section-label">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                            Información Personal
                        </div>
                        <div class="personal-fields-grid">
                            <div class="personal-field-item">
                                <label class="pf-label" for="w-cust-firstname">
                                    <span class="pf-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                                    </span>
                                    Nombres <span class="pf-required">*</span>
                                </label>
                                <input class="pf-input" type="text" id="w-cust-firstname" required placeholder="Ej: Juan Camilo" autocomplete="given-name">
                            </div>
                            <div class="personal-field-item">
                                <label class="pf-label" for="w-cust-lastname">
                                    <span class="pf-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                                    </span>
                                    Apellidos <span class="pf-required">*</span>
                                </label>
                                <input class="pf-input" type="text" id="w-cust-lastname" required placeholder="Ej: Pérez García" autocomplete="family-name">
                            </div>
                            <div class="personal-field-item">
                                <label class="pf-label" for="w-cust-dob">
                                    <span class="pf-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                                    </span>
                                    Fecha de Nacimiento <span class="pf-required">*</span>
                                </label>
                                <input class="pf-input pf-date" type="date" id="w-cust-dob" required>
                            </div>
                        </div>

                        <!-- Sección: Documento de Identidad -->
                        <div class="form-section-label">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
                            Documento de Identidad
                        </div>
                        <div class="personal-fields-grid">
                            <div class="personal-field-item">
                                <label class="pf-label" for="w-cust-doctype">
                                    <span class="pf-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                                    </span>
                                    Tipo de Documento <span class="pf-required">*</span>
                                </label>
                                <select class="pf-input pf-select" id="w-cust-doctype" required>
                                    <option value="CC" selected>Cédula de Ciudadanía (CC)</option>
                                    <option value="CE">Cédula de Extranjería (CE)</option>
                                    <option value="Pasaporte">Pasaporte</option>
                                    <option value="TI">Tarjeta de Identidad (TI)</option>
                                    <option value="NIT">NIT (Persona Jurídica)</option>
                                </select>
                            </div>
                            <div class="personal-field-item">
                                <label class="pf-label" for="w-cust-docnum">
                                    <span class="pf-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h4"/><path d="M7 12h10"/><path d="M7 16h6"/></svg>
                                    </span>
                                    Número de Documento <span class="pf-required">*</span>
                                </label>
                                <input class="pf-input" type="text" id="w-cust-docnum" required placeholder="Ej: 1012345678" inputmode="numeric">
                            </div>
                        </div>

                        <!-- Sección: Contacto -->
                        <div class="form-section-label">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.5a16 16 0 0 0 6.29 6.29l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                            Información de Contacto
                        </div>
                        <div class="personal-fields-grid">
                            <div class="personal-field-item">
                                <label class="pf-label" for="w-cust-phone">
                                    <span class="pf-icon pf-icon-green">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.95 2C6.448 2 2 6.448 2 11.95c0 1.862.518 3.6 1.421 5.082L2 22l5.104-1.397A9.9 9.9 0 0 0 11.95 22C17.452 22 22 17.552 22 11.95 22 6.448 17.452 2 11.95 2zm0 18.087a8.04 8.04 0 0 1-4.09-1.118l-.294-.174-3.028.828.844-3.003-.192-.31A8.07 8.07 0 0 1 3.913 11.95c0-4.43 3.607-8.037 8.037-8.037 4.43 0 8.037 3.607 8.037 8.037 0 4.43-3.607 8.037-8.037 8.037z"/></svg>
                                    </span>
                                    WhatsApp / Celular <span class="pf-required">*</span>
                                </label>
                                <input class="pf-input" type="tel" id="w-cust-phone" required placeholder="Ej: 312 345 6789" autocomplete="tel" inputmode="tel">
                            </div>
                            <div class="personal-field-item pf-full">
                                <label class="pf-label" for="w-cust-email">
                                    <span class="pf-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                                    </span>
                                    Correo Electrónico <span class="pf-required">*</span>
                                </label>
                                <input class="pf-input" type="email" id="w-cust-email" required placeholder="Ej: juan@correo.com" autocomplete="email" inputmode="email">
                            </div>

                            <!-- Sección: Ubicación de Residencia -->
                            <div class="personal-field-item pf-full" style="grid-column: 1 / -1; margin-top: 10px;">
                                <div class="form-section-label" style="margin-top: 5px; margin-bottom: 12px;">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                                    Ubicación de Residencia
                                </div>
                            </div>
                            
                            <div class="personal-field-item pf-full">
                                <label class="pf-label" for="w-cust-country">
                                    <span class="pf-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                                    </span>
                                    País de Residencia <span class="pf-required">*</span>
                                </label>
                                <select class="pf-input pf-select" id="w-cust-country" required>
                                    <option value="Colombia" selected>Colombia</option>
                                    <option value="" disabled>--- Otros Países ---</option>
                                </select>
                            </div>
                            
                            <div class="personal-field-item" id="w-dept-wrapper">
                                <label class="pf-label" for="w-cust-dept">
                                    <span class="pf-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 20 10.2M22 22L16 16"/></svg>
                                    </span>
                                    Departamento <span class="pf-required">*</span>
                                </label>
                                <select class="pf-input pf-select" id="w-cust-dept">
                                    <option value="" disabled selected>Selecciona departamento</option>
                                </select>
                            </div>
                            
                            <div class="personal-field-item" id="w-city-wrapper">
                                <label class="pf-label" for="w-cust-city">
                                    <span class="pf-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M19 21v-8a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v8M9 21v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4M14 2h-4L6 6h12z"/></svg>
                                    </span>
                                    Ciudad / Municipio <span class="pf-required">*</span>
                                </label>
                                <select class="pf-input pf-select" id="w-cust-city">
                                    <option value="" disabled selected>Selecciona municipio</option>
                                </select>
                            </div>
                            
                            <div class="personal-field-item pf-full" id="w-foreign-city-wrapper" style="display: none;">
                                <label class="pf-label" for="w-cust-foreign-city">
                                    <span class="pf-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M19 21v-8a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v8M9 21v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4M14 2h-4L6 6h12z"/></svg>
                                    </span>
                                    Ciudad Extranjera <span class="pf-required">*</span>
                                </label>
                                <input class="pf-input" type="text" id="w-cust-foreign-city" placeholder="Ej: Miami, Florida">
                            </div>

                            <div class="personal-field-item pf-full">
                                <label class="pf-label" for="w-cust-notes">
                                    <span class="pf-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                                    </span>
                                    Notas adicionales <span class="pf-optional">(Opcional)</span>
                                </label>
                                <textarea class="pf-input pf-textarea" id="w-cust-notes" rows="3" placeholder="Ej: Alergias, llegamos al mediodía, decoración sorpresa, petición especial..."></textarea>
                            </div>
                        </div>

                        <div class="pf-privacy-note">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                            Tus datos están protegidos y solo se usan para gestionar tu reserva.
                        </div>
                    </div>

                    <div class="wizard-footer" style="display: flex; justify-content: space-between;">
                        <button class="btn btn-outline wizard-btn w-prev-btn" id="w-btn-back-2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg><span>Atrás</span></button>
                        <button class="btn btn-gold wizard-btn w-next-btn" id="w-btn-goto-4">
                            <span>Ver resumen</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                        </button>
                    </div>
                </div>

                <div class="wizard-step-content" id="w-step-4" style="display: none;">
                    <p class="wizard-step-lead">Revisa el valor estimado, confirma los datos del viaje y elige cómo quieres continuar con tu reserva.</p>
                    <div class="booking-summary-receipt" id="w-receipt-container"></div>
                    <div class="payment-actions-grid">
                        <button type="button" class="btn-checkout-action btn-checkout-whatsapp" id="w-btn-whatsapp">
                            <div class="checkout-action-icon whatsapp-icon-wrap">
                                <svg width="22" height="22" fill="currentColor" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
                            </div>
                            <div class="checkout-action-text">
                                <span class="action-main-title">Reservar por WhatsApp</span>
                                <span class="action-sub-text">Asistencia directa con un asesor</span>
                            </div>
                        </button>
                        <button type="button" class="btn-checkout-action btn-checkout-gateway" id="w-btn-gateway">
                            <div class="checkout-action-icon gateway-icon-wrap">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
                            </div>
                            <div class="checkout-action-text">
                                <span class="action-main-title">Pago seguro en línea</span>
                                <span class="action-sub-text">PSE · Tarjetas · Wompi · Nequi</span>
                            </div>
                        </button>
                    </div>

                    <div class="checkout-trust-badge-row">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                        <span>Garantía de reserva oficial y confirmación inmediata</span>
                    </div>

                    <div class="wizard-footer" style="display: flex; justify-content: flex-start;">
                        <button class="btn btn-outline wizard-btn w-prev-btn" id="w-btn-back-3"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg><span>Atrás</span></button>
                    </div>
                </div>
            </div>
        `;
    };

    const normalizeSearchStr = (str) => {
        if (!str) return '';
        return String(str)
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
    };

    // Renderizar grilla de tarjetas
    const renderCatalog = () => {
        if (!explorerGrid) return;

        let products = window.BookingData.getProducts();

        // Aplicar filtro de categoría si no es 'todos'
        if (currentCategoryFilter && currentCategoryFilter !== 'todos') {
            if (currentCategoryFilter === 'alojamiento') {
                products = products.filter(p => p.category === 'alojamiento' || p.category === 'glamping' || p.category === 'hoteles');
            } else {
                products = products.filter(p => p.category === currentCategoryFilter);
            }
        }

        // Aplicar filtro de búsqueda de texto inteligente (título, subtítulo, descripción, comodidades, itinerario)
        if (searchQuery) {
            const cleanQuery = normalizeSearchStr(searchQuery);
            const queryWords = cleanQuery.split(/\s+/).filter(Boolean);

            products = products.filter(p => {
                const combinedText = normalizeSearchStr([
                    p.title || '',
                    p.subtitle || '',
                    p.description || '',
                    p.category || '',
                    Array.isArray(p.features) ? p.features.join(' ') : '',
                    Array.isArray(p.itinerary) ? p.itinerary.map(it => `${it.title || ''} ${it.description || ''}`).join(' ') : ''
                ].join(' '));

                return queryWords.every(w => combinedText.includes(w));
            });
        }

        // Aplicar filtro de huéspedes solo si el usuario seleccionó un grupo específico (> 0)
        if (searchGuestsFilter > 0) {
            products = products.filter(p => {
                const minReq = getProductMinGuests(p);
                const maxCap = p.maxGuests || 20;
                return searchGuestsFilter >= minReq && searchGuestsFilter <= maxCap;
            });
        }

        // En modo 'featured' solo limitamos si no hay búsqueda activa ni filtro de categoría
        if (catalogMode === 'featured' && !searchQuery && (!currentCategoryFilter || currentCategoryFilter === 'todos')) {
            products = products
                .sort((a, b) => {
                    if (b.rating !== a.rating) return b.rating - a.rating;
                    return b.reviewsCount - a.reviewsCount;
                })
                .slice(0, 8);
        }

        // Limpiar grilla
        explorerGrid.innerHTML = '';
        explorerGrid.scrollLeft = 0;
        explorerPendingIdx = null;
        explorerLastSettledIdx = 0;
        explorerUserNavigated = false;
        if (explorerRailStatus) explorerRailStatus.textContent = '';

        if (explorerMobileCount) {
            explorerMobileCount.textContent = products.length === 1
                ? '1 experiencia'
                : `${products.length} experiencias`;
        }

        if (products.length === 0) {
            noResultsMsg.classList.remove('hidden');
            syncExplorerRailState(false);
            return;
        }

        noResultsMsg.classList.add('hidden');

        products.forEach(p => {
            const card = document.createElement('div');
            const card = document.createElement('article');
            card.className = 'explorer-card';
            card.style.setProperty('--card-bg-img', `url('${p.image}')`);
            card.style.cursor = 'pointer';

            // Extraer noches del paquete
            const getPackNights = (prod) => {
                if (prod.packageNights) return prod.packageNights;
                const durMatch = (prod.duration || '').match(/(\d+)\s*Noche/i);
                if (durMatch) return parseInt(durMatch[1], 10);
                const titleMatch = (prod.title || '').match(/(\d+)\s*Noche/i);
                if (titleMatch) return parseInt(titleMatch[1], 10);
                const descMatch = (prod.description || '').match(/(\d+)\s*Noche/i);
                if (descMatch) return parseInt(descMatch[1], 10);
                return 2;
            };

            const isPkg = (p.category === 'paquetes');
            const pkgNights = isPkg ? getPackNights(p) : 0;
            let categoryLabel = p.category;
            if (p.category === 'pasadia') categoryLabel = 'Pasadía';
            else if (p.category === 'glamping') categoryLabel = 'Glamping Luxe';
            else if (p.category === 'hoteles') categoryLabel = 'Hotel Boutique';
            else if (p.category === 'alojamiento') categoryLabel = 'Alojamiento';
            else if (p.category === 'deportes') categoryLabel = 'Deportes Náuticos';
            else if (isPkg) categoryLabel = `Paquete · ${pkgNights} ${pkgNights === 1 ? 'Noche' : 'Noches'}`;
            else if (isPkg) categoryLabel = 'Paquete';
            const locationLabel = (p.partner_id === 'la-huerta-hotel' || (p.title && p.title.includes('La Huerta'))) ? 'Yotoco, Lago Calima' : ((p.id.includes('caminata') || p.id.includes('encanto')) ? 'Alto Calima, Darién' : 'Lago Calima, Darién');
            const isLodging = (p.category === 'alojamiento' || p.category === 'glamping' || p.category === 'hoteles' || (p.priceType === 'night' && p.category !== 'pasadia' && p.category !== 'paquetes' && p.category !== 'deportes'));
            const priceLabel = isLodging ? 'noche' : 'persona';
            const reviewsCount = p.reviewsCount || p.reviews_count || 1;
            const ratingVal = ((p.rating !== undefined && p.rating !== null) ? Number(p.rating) : 5.0).toFixed(1);

            // Preparar metadata y duraciones al estilo Airbnb Luxe
            let durationClean = '';
            if (isPkg) {
                durationClean = `${pkgNights} ${pkgNights === 1 ? 'Noche' : 'Noches'}`;
            } else if (p.features) {
                const durationFeature = p.features.find(f => f.toLowerCase().includes('hora'));
                if (durationFeature) {
                    const match = durationFeature.match(/(\d+(?:\.\d+)?)\s*Hora/i);
                    if (match) durationClean = `${match[1]} h`;
                }
            }
            if (!durationClean && p.category === 'pasadia') {
                durationClean = '1 día';
            }

            // Cálculo limpio de precios
            let priceVal = (p.price || 0).toLocaleString('es-CO');
            let priceSuffix = priceLabel;
            let priceNote = '';

            const pCfg = p.pricingConfig;
            if (pCfg) {
                if (pCfg.model === 'only_couples' || pCfg.onlyCouples) {
                    priceVal = (pCfg.couplePrice || p.price).toLocaleString('es-CO');
                    priceSuffix = '2 pers';
                    priceNote = 'Solo Parejas';
                } else if (pCfg.model === 'min_guests_group' || pCfg.minGuests === 3) {
                    priceVal = (pCfg.personPrice || p.price).toLocaleString('es-CO');
                    priceSuffix = 'pers';
                    priceNote = 'Mín. 3 personas';
                } else if (pCfg.model === 'package_couple_or_group' || (pCfg.couplePrice && pCfg.personPrice)) {
                    priceVal = pCfg.couplePrice.toLocaleString('es-CO');
                    priceSuffix = 'pareja';
                    priceNote = `Desde $${pCfg.personPrice.toLocaleString('es-CO')}/pers`;
                } else if (pCfg.model === 'tiered' && Array.isArray(pCfg.tiers) && pCfg.tiers.length > 0) {
                    const minPrice = Math.min(...pCfg.tiers.map(t => t.price));
                    priceVal = minPrice.toLocaleString('es-CO');
                    priceSuffix = 'pers';
                    priceNote = 'Tarifa grupal';
                } else if (pCfg.model === 'per_person') {
                    priceVal = (pCfg.personPrice || p.price).toLocaleString('es-CO');
                    priceSuffix = 'persona';
                    if (pCfg.observation) priceNote = pCfg.observation;
                }
            }

            const formattedTitle = p.title && p.title === p.title.toUpperCase() && p.title.length > 3
                ? p.title.toLowerCase().replace(/(?:^|\s|\/|-)\S/g, (m) => m.toUpperCase())
                : p.title;

            const bookingUrl = buildBookingPageUrl(p.id);

            card.innerHTML = `
                <div class="card-img-wrapper">
                    <img src="${p.image}" alt="${p.title}" loading="lazy">
                    <img src="${p.image}" alt="${formattedTitle}" loading="lazy">
                    <div class="card-image-overlays">
                        <div class="card-badges-left">
                            ${(p.rating || 5.0) >= 4.9 ? `<span class="card-featured-badge">★ Favorito</span>` : ''}
                        </div>
                        <button class="wishlist-btn" aria-label="Guardar en favoritos">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="heart-icon">
                        <button type="button" class="wishlist-btn" aria-pressed="false" aria-label="Guardar ${formattedTitle} en favoritos">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="heart-icon" aria-hidden="true">
                                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="card-footer-details">
                    <div class="card-header-line">
                        <h3 class="card-title-footer" title="${formattedTitle}">${formattedTitle}</h3>
                        <div class="card-rating-pill">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="#dfa135"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <h3 class="card-title-footer" title="${formattedTitle}"><a href="${bookingUrl}" class="card-link">${formattedTitle}</a></h3>
                        <div class="card-rating-pill" aria-label="Calificación ${ratingVal} de 5">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="#dfa135" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                            <span>${ratingVal}</span>
                        </div>
                    </div>
                    <div class="card-sub-line">
                        <span class="card-location-text">${locationLabel}</span>
                        ${durationClean ? `<span class="card-dot-sep">•</span><span class="card-duration-text">${durationClean}</span>` : ''}
                        ${durationClean ? `<span class="card-dot-sep" aria-hidden="true">·</span><span class="card-duration-text">${durationClean}</span>` : ''}
                    </div>
                    <div class="card-type-line">
                        <span class="card-category-sub">${categoryLabel}</span>
                    </div>
                    <div class="card-price-bottom">
                        <div class="card-price-row-clean">
                            <span class="price-clean-val">$${priceVal} <small>COP</small></span>
                            <span class="price-clean-suffix">/ ${priceSuffix}</span>
                        </div>
                        ${priceNote ? `<span class="price-clean-note">${priceNote}</span>` : ''}
                    </div>
                </div>
            `;

            // Detectar si la imagen es vertical para aplicar estilos de afiche
            const imgElement = card.querySelector('.card-img-wrapper img');
            if (imgElement) {
                imgElement.addEventListener('load', () => {
                    if (imgElement.naturalHeight > imgElement.naturalWidth) {
                        card.classList.add('has-vertical-image');
                    }
                });
                if (imgElement.complete) {
                    if (imgElement.naturalHeight > imgElement.naturalWidth) {
                        card.classList.add('has-vertical-image');
                    }
                }
            }

            // Click listener en toda la tarjeta
            card.addEventListener('click', (e) => {
                if (e.target.closest('.wishlist-btn')) {
                    const wishlistBtn = card.querySelector('.wishlist-btn');
                    if (wishlistBtn) {
                        wishlistBtn.addEventListener('click', (e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            e.target.closest('.wishlist-btn').classList.toggle('active');
                            return;
                        }
                window.location.href = buildBookingPageUrl(p.id);
                    });
            const isSaved = wishlistBtn.classList.toggle('active');
            wishlistBtn.setAttribute('aria-pressed', isSaved ? 'true' : 'false');
        });
    }

    explorerGrid.appendChild(card);
});

requestAnimationFrame(() => syncExplorerRailState(false));
    };

// ==========================================================================
// MULTI-STEP CHECKOUT WIZARD (PROCESADOR DE RESERVAS)
// ==========================================================================
const modalBase = document.getElementById('modal-base');
const modalBody = document.getElementById('modal-body');
const closeBtn = modalBase ? modalBase.querySelector('.close-modal') : null;
let bookingRenderMode = 'modal';

// Variables de estado del checkout actual
let checkoutState = {
    product: null,
    guests: 2,
    children: 0,
    checkin: '',
    checkout: '',
    singleDate: '',
    addons: [],
    customer: { name: '', email: '', phone: '', notes: '' }
};

// Variables de estado del calendario interactivo
let currentCalendarMonth = new Date();
let renderInteractiveCalendar = () => { };

const renderBookingWizard = (productId, mountNode, mode = 'modal') => {
    const product = window.BookingData.getProductById(productId);
    if (!product || !mountNode) return;

    bookingRenderMode = mode;

    checkoutState.product = product;
    checkoutState.guests = checkoutState.guests || searchGuestsFilter || 2;
    checkoutState.children = checkoutState.children || 0;
    checkoutState.addons = checkoutState.addons || [];

    // Establecer fechas sugeridas basadas en la búsqueda
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formatDate = (d) => d.toISOString().split('T')[0];

    checkoutState.singleDate = checkoutState.singleDate || searchDateFilter || formatDate(today);
    checkoutState.checkin = checkoutState.checkin || searchCheckinFilter || searchDateFilter || formatDate(today);
    checkoutState.checkout = checkoutState.checkout || searchCheckoutFilter || formatDate(tomorrow);

    mountNode.innerHTML = getBookingWizardMarkup(product, today, tomorrow, formatDate);

    if (mode === 'modal' && modalBase) {
        modalBase.classList.add('booking-modal-open');
        modalBase.style.display = 'block';
        setTimeout(() => modalBase.classList.add('show'), 10);
        document.body.style.overflow = 'hidden';
    }

    setupWizardListeners();
};

const openBookingWizard = (productId) => {
    renderBookingWizard(productId, modalBody, 'modal');
};

// Configurar controladores de eventos internos del Wizard
const setupWizardListeners = () => {
    const product = checkoutState.product;
    if (!product) return;

    // Paises para el selector
    const countriesList = ["Afganistán", "Albania", "Alemania", "Andorra", "Angola", "Antigua y Barbuda", "Arabia Saudita", "Argelia", "Argentina", "Armenia", "Australia", "Austria", "Azerbaiyán", "Bahamas", "Bangladés", "Barbados", "Baréin", "Bélgica", "Belice", "Benín", "Bielorrusia", "Birmania", "Bolivia", "Bosnia y Herzegovina", "Botsuana", "Brasil", "Brunéi", "Bulgaria", "Burkina Faso", "Burundi", "Bután", "Cabo Verde", "Camboya", "Camerún", "Canadá", "Catar", "Chad", "Chile", "China", "Chipre", "Ciudad del Vaticano", "Comoras", "Corea del Norte", "Corea del Sur", "Costa de Marfil", "Costa Rica", "Croacia", "Cuba", "Dinamarca", "Dominica", "Ecuador", "Egipto", "El Salvador", "Emiratos Árabes Unidos", "Eritrea", "Eslovaquia", "Eslovenia", "España", "Estados Unidos", "Estonia", "Etiopía", "Filipinas", "Finlandia", "Fiyi", "Francia", "Gabón", "Gambia", "Georgia", "Ghana", "Granada", "Grecia", "Guatemala", "Guyana", "Guinea", "Guinea ecuatorial", "Guinea-Bisáu", "Haití", "Honduras", "Hungría", "India", "Indonesia", "Irak", "Irán", "Irlanda", "Islandia", "Israel", "Italia", "Jamaica", "Japón", "Jordania", "Kazajistán", "Kenia", "Kirguistán", "Kiribati", "Kuwait", "Laos", "Lesoto", "Letonia", "Líbano", "Liberia", "Libia", "Liechtenstein", "Lituania", "Luxemburgo", "Macedonia del Norte", "Madagascar", "Malasia", "Malaui", "Maldivas", "Malí", "Malta", "Marruecos", "Mauricio", "Mauritania", "México", "Micronesia", "Moldavia", "Mónaco", "Mongolia", "Montenegro", "Mozambique", "Namibia", "Nauru", "Nepal", "Nicaragua", "Níger", "Nigeria", "Noruega", "Nueva Zelanda", "Omán", "Países Bajos", "Pakistán", "Palaos", "Palestina", "Panamá", "Papúa Nueva Guinea", "Paraguay", "Perú", "Polonia", "Portugal", "Reino Unido", "República Centroafricana", "República Checa", "República del Congo", "República Democrática del Congo", "República Dominicana", "Ruanda", "Rumania", "Rusia", "Samoa", "San Cristóbal y Nieves", "San Marino", "San Vicente y las Granadinas", "Santa Lucía", "Santo Tomé y Príncipe", "Senegal", "Serbia", "Seychelles", "Sierra Leona", "Singapur", "Siria", "Somalia", "Sri Lanka", "Suazilandia", "Sudáfrica", "Sudán", "Sudán del Sur", "Suecia", "Suiza", "Surinam", "Tailandia", "Taiwán", "Tanzania", "Tayikistán", "Timor Oriental", "Togo", "Tonga", "Trinidad y Tobago", "Túnez", "Turkmenistán", "Turquía", "Tuvalu", "Ucrania", "Uganda", "Uruguay", "Uzbekistán", "Vanuatu", "Venezuela", "Vietnam", "Yemen", "Yibuti", "Zambia", "Zimbabue"];

    // Elementos de Ubicación
    const countrySelect = document.getElementById('w-cust-country');
    const deptSelect = document.getElementById('w-cust-dept');
    const citySelect = document.getElementById('w-cust-city');
    const deptWrapper = document.getElementById('w-dept-wrapper');
    const cityWrapper = document.getElementById('w-city-wrapper');
    const foreignCityWrapper = document.getElementById('w-foreign-city-wrapper');
    const foreignCityInput = document.getElementById('w-cust-foreign-city');

    if (countrySelect) {
        // Limpiar países anteriores si existieran
        while (countrySelect.options.length > 2) {
            countrySelect.remove(2);
        }
        countriesList.forEach(c => {
            const opt = document.createElement('option');
            opt.value = c;
            opt.textContent = c;
            countrySelect.appendChild(opt);
        });

        // Lógica de cambio de país
        countrySelect.addEventListener('change', () => {
            if (countrySelect.value === 'Colombia') {
                if (deptWrapper) deptWrapper.style.display = 'block';
                if (cityWrapper) cityWrapper.style.display = 'block';
                if (foreignCityWrapper) foreignCityWrapper.style.display = 'none';
                if (foreignCityInput) foreignCityInput.value = '';
            } else {
                if (deptWrapper) deptWrapper.style.display = 'none';
                if (cityWrapper) cityWrapper.style.display = 'none';
                if (foreignCityWrapper) foreignCityWrapper.style.display = 'block';
                if (deptSelect) deptSelect.value = '';
                if (citySelect) citySelect.innerHTML = '<option value="" disabled selected>Selecciona municipio</option>';
            }
        });
    }

    const populateDepts = () => {
        if (!deptSelect || !window.colombiaData) return;
        deptSelect.innerHTML = '<option value="" disabled selected>Selecciona departamento</option>';
        window.colombiaData.forEach(d => {
            const opt = document.createElement('option');
            opt.value = d.departamento;
            opt.textContent = d.departamento;
            deptSelect.appendChild(opt);
        });
    };

    if (deptSelect) {
        deptSelect.addEventListener('change', () => {
            const selectedDeptName = deptSelect.value;
            if (!citySelect || !window.colombiaData) return;

            citySelect.innerHTML = '<option value="" disabled selected>Selecciona municipio</option>';
            const deptObj = window.colombiaData.find(d => d.departamento === selectedDeptName);
            if (deptObj && deptObj.ciudades) {
                deptObj.ciudades.forEach(c => {
                    const opt = document.createElement('option');
                    opt.value = c;
                    opt.textContent = c;
                    citySelect.appendChild(opt);
                });
            }
        });
    }

    // Cargar departamentos e intentar restaurar estado previo
    populateDepts();

    if (checkoutState.customer) {
        if (checkoutState.customer.country) {
            if (countrySelect) {
                countrySelect.value = checkoutState.customer.country;
                countrySelect.dispatchEvent(new Event('change'));
            }
        }
        if (checkoutState.customer.department) {
            if (deptSelect) {
                deptSelect.value = checkoutState.customer.department;
                deptSelect.dispatchEvent(new Event('change'));
            }
        }
        if (checkoutState.customer.city) {
            if (checkoutState.customer.country === 'Colombia') {
                if (citySelect) citySelect.value = checkoutState.customer.city;
            } else {
                if (foreignCityInput) foreignCityInput.value = checkoutState.customer.city;
            }
        }
    }

    // Elementos interactivos del Paso 1
    const lblAdults = document.getElementById('lbl-adults');
    const lblChild = document.getElementById('lbl-child');

    const btnAdultsInc = document.getElementById('btn-adults-inc');
    const btnAdultsDec = document.getElementById('btn-adults-dec');
    const btnChildInc = document.getElementById('btn-child-inc');
    const btnChildDec = document.getElementById('btn-child-dec');

    if (btnAdultsInc) {
        btnAdultsInc.addEventListener('click', () => {
            const cfg = product.pricingConfig;
            const isOnlyCouples = cfg && (cfg.model === 'only_couples' || cfg.onlyCouples);
            const step = isOnlyCouples ? 2 : 1;
            const maxAllowed = product.maxGuests || 20;

            if (checkoutState.guests + step <= maxAllowed) {
                checkoutState.guests += step;
                const lbl = document.getElementById('lbl-adults');
                if (lbl) lbl.textContent = checkoutState.guests;
                const cardGuestsSelect = document.getElementById('w-card-guests');
                if (cardGuestsSelect) cardGuestsSelect.value = String(checkoutState.guests);
                updateStickyCalculator();
            }
        });
    }

    if (btnAdultsDec) {
        btnAdultsDec.addEventListener('click', () => {
            const cfg = product.pricingConfig;
            const isOnlyCouples = cfg && (cfg.model === 'only_couples' || cfg.onlyCouples);
            const step = isOnlyCouples ? 2 : 1;
            let minAllowed = 1;

            if (cfg && (cfg.model === 'min_guests_group' || cfg.minGuests === 3)) {
                minAllowed = 3;
            } else if (isOnlyCouples || product.category === 'paquetes' || (cfg && cfg.model === 'package_couple_or_group')) {
                minAllowed = 2;
            } else if (cfg && cfg.model === 'tiered' && cfg.tiers && cfg.tiers[0]) {
                minAllowed = cfg.tiers[0].min || 2;
            }

            if (checkoutState.guests - step >= minAllowed) {
                checkoutState.guests -= step;
                const lbl = document.getElementById('lbl-adults');
                if (lbl) lbl.textContent = checkoutState.guests;
                const cardGuestsSelect = document.getElementById('w-card-guests');
                if (cardGuestsSelect) cardGuestsSelect.value = String(checkoutState.guests);
                updateStickyCalculator();
            } else {
                const notice = document.getElementById('wizard-pricing-notice-box');
                if (notice) {
                    notice.style.transform = 'scale(1.02)';
                    setTimeout(() => { notice.style.transform = 'scale(1)'; }, 200);
                }
            }
        });
    }

    if (btnChildInc) {
        btnChildInc.addEventListener('click', () => {
            const cfg = product.pricingConfig;
            if (cfg && (cfg.model === 'only_couples' || cfg.onlyCouples)) {
                return;
            }
            if (checkoutState.guests + checkoutState.children < (product.maxGuests || 20)) {
                checkoutState.children++;
                const lbl = document.getElementById('lbl-child');
                if (lbl) lbl.textContent = checkoutState.children;
                updateStickyCalculator();
            }
        });
    }

    if (btnChildDec) {
        btnChildDec.addEventListener('click', () => {
            if (checkoutState.children > 0) {
                checkoutState.children--;
                const lbl = document.getElementById('lbl-child');
                if (lbl) lbl.textContent = checkoutState.children;
                updateStickyCalculator();
            }
        });
    }

    // Fechas de Alojamiento y Experiencia - Sincronización y validaciones cruzadas
    const inDate = document.getElementById('w-checkin');
    const outDate = document.getElementById('w-checkout');
    const singleDateInput = document.getElementById('w-singledate');

    if (inDate) {
        const syncCheckin = () => {
            checkoutState.checkin = inDate.value;
            const cardCheckin = document.getElementById('w-card-checkin');
            if (cardCheckin) cardCheckin.value = inDate.value;

            if (outDate) {
                const checkinVal = new Date(inDate.value);
                const minCheckout = new Date(checkinVal);
                minCheckout.setDate(minCheckout.getDate() + 1);
                const minCheckoutStr = minCheckout.toISOString().split('T')[0];
                outDate.min = minCheckoutStr;
                const cardCheckout = document.getElementById('w-card-checkout');
                if (cardCheckout) cardCheckout.min = minCheckoutStr;

                if (new Date(outDate.value) <= checkinVal) {
                    outDate.value = minCheckoutStr;
                    if (cardCheckout) cardCheckout.value = minCheckoutStr;
                    checkoutState.checkout = minCheckoutStr;
                }
            }
            updateStickyCalculator();
        };
        inDate.addEventListener('change', syncCheckin);
        inDate.addEventListener('input', syncCheckin);
    }

    if (outDate) {
        const syncCheckout = () => {
            checkoutState.checkout = outDate.value;
            const cardCheckout = document.getElementById('w-card-checkout');
            if (cardCheckout) cardCheckout.value = outDate.value;
            updateStickyCalculator();
        };
        outDate.addEventListener('change', syncCheckout);
        outDate.addEventListener('input', syncCheckout);
    }

    if (singleDateInput) {
        const syncSingleDate = () => {
            checkoutState.singleDate = singleDateInput.value;
            const cardSingleDate = document.getElementById('w-card-singledate');
            if (cardSingleDate) cardSingleDate.value = singleDateInput.value;
            updateStickyCalculator();
        };
        singleDateInput.addEventListener('change', syncSingleDate);
        singleDateInput.addEventListener('input', syncSingleDate);
    }

    // Navegación entre pasos
    const steps = ['1', '2', '3', '4'];
    const hasAddons = Boolean(product.addons && product.addons.length > 0);

    const showStep = (stepNumber) => {
        steps.forEach(s => {
            const content = document.getElementById(`w-step-${s}`);
            const indicator = document.getElementById(`w-step-ind-${s}`);

            if (s === stepNumber) {
                if (content) content.style.display = 'block';
                if (indicator) indicator.classList.add('active');
            } else {
                if (content) content.style.display = 'none';
                if (indicator) {
                    if (parseInt(s) < parseInt(stepNumber)) {
                        indicator.classList.remove('active');
                        indicator.classList.add('completed');
                    } else {
                        indicator.classList.remove('active', 'completed');
                    }
                }
            }
        });

        // Auto-scroll al inicio del wizard para mantener el contenido siempre en vista completa
        setTimeout(() => {
            if (bookingRenderMode === 'inline') {
                const wizardTarget = document.getElementById('inline-wizard-container') ||
                    document.querySelector('.booking-wizard') ||
                    document.querySelector('.airbnb-left-col');
                if (wizardTarget) {
                    const headerEl = document.getElementById('main-header');
                    const headerOffset = headerEl ? (headerEl.offsetHeight + 24) : 90;
                    const elementPosition = wizardTarget.getBoundingClientRect().top + window.pageYOffset;
                    const targetScrollY = Math.max(0, elementPosition - headerOffset);

                    window.scrollTo({
                        top: targetScrollY,
                        behavior: 'smooth'
                    });
                }
            } else if (bookingRenderMode === 'modal') {
                const modalBodyEl = document.getElementById('modal-body') ||
                    document.querySelector('.modal-dialog-scrollable') ||
                    document.getElementById('modal-base');
                if (modalBodyEl) {
                    modalBodyEl.scrollTo({ top: 0, behavior: 'smooth' });
                }
            }
        }, 30);
    };

    if (bookingRenderMode === 'inline') {
        const cancelBtn = document.getElementById('w-btn-cancel-inline');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                const inlineContainer = document.getElementById('inline-wizard-container');
                const detailsContent = document.getElementById('details-content');
                if (inlineContainer && detailsContent) {
                    inlineContainer.style.opacity = '0';
                    setTimeout(() => {
                        inlineContainer.style.display = 'none';
                        detailsContent.style.display = 'block';

                        // Volver a mostrar barra inferior móvil si existe
                        const mobileBottomBar = document.getElementById('mobile-bottom-bar');
                        if (mobileBottomBar) {
                            mobileBottomBar.style.removeProperty('display');
                        }

                        setTimeout(() => {
                            detailsContent.style.opacity = '1';
                        }, 10);
                    }, 300);
                }
            });
        }
    }

    // Paso 1 -> Siguiente paso
    const btnGoto2 = document.getElementById('w-btn-goto-2');
    if (btnGoto2) {
        btnGoto2.addEventListener('click', () => {
            const cfg = product.pricingConfig;
            const totalG = (checkoutState.guests || 1) + (checkoutState.children || 0);

            if (cfg && (cfg.model === 'only_couples' || cfg.onlyCouples)) {
                if (totalG < 2 || totalG % 2 !== 0) {
                    alert('Este paquete exclusivo se reserva en múltiplos de pareja (2, 4, 6, 8, 10... personas).');
                    return;
                }
            }

            if (cfg && (cfg.model === 'min_guests_group' || cfg.minGuests === 3) && totalG < 3) {
                alert('Este paquete requiere un grupo mínimo de 3 personas en adelante.');
                return;
            }

            if (cfg && cfg.model === 'tiered' && Array.isArray(cfg.tiers) && cfg.tiers.length > 0) {
                const minT = cfg.tiers[0].min;
                if (totalG < minT) {
                    alert(`Este pasadía requiere un grupo mínimo de ${minT} personas.`);
                    return;
                }
            }

            // Guardar fechas
            const isPackage = product.category === 'paquetes';
            const isLodging = product.priceType === 'night';
            const isRangeDate = isLodging || isPackage;
            const pkgNights = getPackageNights(product);

            if (isRangeDate) {
                const inEl = document.getElementById('w-checkin');
                const outEl = document.getElementById('w-checkout');
                if (inEl) checkoutState.checkin = inEl.value;
                if (isPackage && inEl && inEl.value) {
                    const cin = new Date(inEl.value + 'T00:00:00');
                    cin.setDate(cin.getDate() + pkgNights);
                    checkoutState.checkout = cin.toISOString().split('T')[0];
                    if (outEl) outEl.value = checkoutState.checkout;
                } else if (outEl) {
                    checkoutState.checkout = outEl.value;
                }
            } else {
                const sEl = document.getElementById('w-singledate');
                if (sEl) checkoutState.singleDate = sEl.value;
            }

            if (hasAddons) {
                // Cargar y pintar adicionales
                renderAddonsStep();
                showStep('2');
            } else {
                // Si no hay complementarios, saltar directo al paso de Contacto
                showStep('3');
            }
        });
    }

    // Paso 2 -> Paso 1
    const btnBack1 = document.getElementById('w-btn-back-1');
    if (btnBack1) {
        btnBack1.addEventListener('click', () => {
            showStep('1');
        });
    }

    // Paso 2 -> Paso 3
    const btnGoto3 = document.getElementById('w-btn-goto-3');
    if (btnGoto3) {
        btnGoto3.addEventListener('click', () => {
            showStep('3');
        });
    }

    // Paso 3 -> Paso Anterior (Paso 2 si hay adicionales, o Paso 1 si no hay)
    const btnBack2 = document.getElementById('w-btn-back-2');
    if (btnBack2) {
        btnBack2.addEventListener('click', () => {
            if (hasAddons) {
                showStep('2');
            } else {
                showStep('1');
            }
        });
    }

    // Paso 3 -> Paso 4
    document.getElementById('w-btn-goto-4').addEventListener('click', () => {
        const firstNameInput = document.getElementById('w-cust-firstname');
        const lastNameInput = document.getElementById('w-cust-lastname');
        const emailInput = document.getElementById('w-cust-email');
        const phoneInput = document.getElementById('w-cust-phone');
        const docNumInput = document.getElementById('w-cust-docnum');
        const dobInput = document.getElementById('w-cust-dob');

        const countrySelect = document.getElementById('w-cust-country');
        const deptSelect = document.getElementById('w-cust-dept');
        const citySelect = document.getElementById('w-cust-city');
        const foreignCityInput = document.getElementById('w-cust-foreign-city');

        let selectedCountry = countrySelect ? countrySelect.value : 'Colombia';
        let selectedDept = '';
        let selectedCity = '';

        if (selectedCountry === 'Colombia') {
            selectedDept = deptSelect ? deptSelect.value : '';
            selectedCity = citySelect ? citySelect.value : '';
        } else {
            selectedCity = foreignCityInput ? foreignCityInput.value.trim() : '';
        }

        let requiredFields = [firstNameInput, lastNameInput, emailInput, phoneInput, docNumInput, dobInput];
        if (selectedCountry === 'Colombia') {
            if (deptSelect) requiredFields.push(deptSelect);
            if (citySelect) requiredFields.push(citySelect);
        } else {
            if (foreignCityInput) requiredFields.push(foreignCityInput);
        }

        let valid = true;
        requiredFields.forEach(input => {
            if (input && !input.value) {
                valid = false;
                input.style.borderColor = '#e57373';
                input.style.boxShadow = '0 0 0 2px rgba(229, 115, 115, 0.25)';
                const onFix = () => {
                    input.style.borderColor = '';
                    input.style.boxShadow = '';
                    input.removeEventListener('change', onFix);
                    input.removeEventListener('input', onFix);
                };
                input.addEventListener('change', onFix);
                input.addEventListener('input', onFix);
            }
        });

        if (!valid) {
            alert('Por favor completa todos los campos obligatorios (*) antes de continuar.');
            return;
        }

        const docTypeEl = document.getElementById('w-cust-doctype');

        // Guardar todos los datos personales del titular
        checkoutState.customer = {
            firstName: firstNameInput.value.trim(),
            lastName: lastNameInput.value.trim(),
            name: `${firstNameInput.value.trim()} ${lastNameInput.value.trim()}`,
            docType: docTypeEl ? docTypeEl.value : 'CC',
            docNum: docNumInput.value.trim(),
            email: emailInput.value.trim(),
            phone: phoneInput.value.trim(),
            dob: dobInput.value,
            notes: document.getElementById('w-cust-notes').value.trim(),
            country: selectedCountry,
            department: selectedDept,
            city: selectedCity
        };

        // Renderizar resumen/recibo final
        renderReceiptStep();
        showStep('4');
    });

    // Paso 4 -> Paso 3
    document.getElementById('w-btn-back-3').addEventListener('click', () => {
        showStep('3');
    });

    // Inicializar cálculos y resumen móvil
    updateStickyCalculator();
};

// Cargar adicionales dinámicos para el Paso 2 con diseño visual enriquecido de vacaciones
const renderAddonsStep = () => {
    const addonsList = document.getElementById('w-addons-list');
    if (!addonsList) return;

    const product = checkoutState.product;
    addonsList.innerHTML = '';

    if (!product.addons || product.addons.length === 0) {
        addonsList.innerHTML = `
                <div style="background: rgba(255,255,255,0.02); border: 1px dashed rgba(255,255,255,0.1); border-radius: 16px; padding: 30px 20px; text-align: center;">
                    <div style="margin-bottom: 8px; color: var(--primary-green-light);">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                    </div>
                    <h4 style="color: #fff; margin-bottom: 4px;">Tu plan incluye todo lo necesario</h4>
                    <p style="color: var(--text-light); font-size: 0.88rem; margin: 0;">Esta experiencia no requiere servicios adicionales para disfrutarla al máximo.</p>
                </div>
            `;
        return;
    }

    const totalGuests = (checkoutState.guests || 1) + (checkoutState.children || 0);

    const ADDON_META = {
        'almuerzo-premium': {
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>`,
            badge: 'El más elegido',
            tagClass: 'badge-gold',
            tags: ['Entrada y Plato Fuerte', 'Bebida Natural', 'Sabor Típico'],
            highlightNote: 'Menú gourmet servido caliente con los mejores ingredientes y sazón típica de la región.'
        },
        'transporte-cali': {
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path><circle cx="7" cy="17" r="2"></circle><path d="M9 17h6"></path><circle cx="17" cy="17" r="2"></circle></svg>`,
            badge: 'Transporte Seguro',
            tagClass: 'badge-emerald',
            tags: ['Van Climatizada', 'Ida y Vuelta', 'Recogida Coordinada'],
            highlightNote: 'Despreocúpate de manejar: traslado cómodo y seguro con conductor profesional.'
        },
        'guia-ingles': {
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>`,
            badge: '100% Bilingüe',
            tagClass: 'badge-blue',
            tags: ['Fluent English', 'Guía Certificado RNT', 'Experiencia Personalizada'],
            highlightNote: 'Guianza privada y cercana para conectar con cada detalle histórico y natural.'
        },
        'decoracion-romantica': {
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f472b6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>`,
            badge: 'Momento Especial',
            tagClass: 'badge-pink',
            tags: ['Botella de Champaña', 'Pétalos de Rosa', 'Velas Aromáticas'],
            highlightNote: 'Sorprende a tu pareja con un ambiente acogedor listo a su llegada.'
        },
        'jetski-extra': {
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2"></path><path d="M2 14c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2"></path><path d="M6 10l6-4 6 2-3 4H6z"></path></svg>`,
            badge: 'Adrenalina Náutica',
            tagClass: 'badge-cyan',
            tags: ['Chaleco Incluido', '20 Minutos en Agua', 'Instrucción Previa'],
            highlightNote: 'Siente la velocidad y el viento recorriendo las aguas abiertas del Lago Calima.'
        }
    };

    product.addons.forEach(addonId => {
        const addon = window.BookingData.getAddonDetails(addonId);
        if (!addon) return;

        const isSelected = checkoutState.addons.includes(addonId);
        const meta = ADDON_META[addonId] || {
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
            badge: 'Servicio Recomendado',
            tagClass: 'badge-emerald',
            tags: ['Servicio Verificado', 'Calidad Garantizada'],
            highlightNote: addon.description || 'Servicio complementario para enriquecer tu estancia.'
        };

        const addonTotalCost = addon.type === 'person' ? (addon.price * totalGuests) : addon.price;

        const addonCard = document.createElement('div');
        addonCard.className = `addon-card ${isSelected ? 'selected' : ''}`;
        addonCard.dataset.id = addonId;

        addonCard.innerHTML = `
                <div class="addon-card-top">
                    <div class="addon-icon-wrap">
                        ${meta.icon}
                    </div>
                    <div class="addon-header-info">
                        <div class="addon-title-row">
                            <h4 class="addon-title">${addon.name}</h4>
                            ${meta.badge ? `<span class="addon-badge-tag ${meta.tagClass}">${meta.badge}</span>` : ''}
                        </div>
                        <p class="addon-desc">${meta.highlightNote}</p>
                        <div class="addon-tags-pills">
                            ${meta.tags.map(t => `<span class="addon-tag-pill">${t}</span>`).join('')}
                        </div>
                    </div>
                </div>

                <div class="addon-card-bottom">
                    <div class="addon-pricing-info">
                        <div class="addon-price-main">+$${addon.price.toLocaleString('es-CO')} COP <span class="addon-price-unit">/ ${addon.type === 'person' ? 'persona' : 'reserva'}</span></div>
                        ${addon.type === 'person' && totalGuests > 1 ? `<div class="addon-price-calc">Total: $${addonTotalCost.toLocaleString('es-CO')} COP (${totalGuests} personas)</div>` : ''}
                    </div>
                    
                    <button type="button" class="addon-action-btn ${isSelected ? 'is-selected' : ''}">
                        ${isSelected ? `
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                            <span class="btn-txt-desktop">Añadido al plan</span>
                            <span class="btn-txt-mobile">Agregado</span>
                        ` : `
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                            <span class="btn-txt-desktop">Añadir al plan</span>
                            <span class="btn-txt-mobile">Añadir</span>
                        `}
                    </button>
                </div>
            `;

        // Toggle select addon
        const toggleSelect = () => {
            const index = checkoutState.addons.indexOf(addonId);

            if (index > -1) {
                checkoutState.addons.splice(index, 1);
            } else {
                checkoutState.addons.push(addonId);
            }
            updateStickyCalculator();
            renderAddonsStep(); // Re-renderizar con el nuevo estado visual
        };

        addonCard.addEventListener('click', toggleSelect);

        addonsList.appendChild(addonCard);
    });
};

const CATEGORY_GALLERY_FALLBACKS = {
    alojamiento: [
        "uploads/img_1788312738_3459.webp",
        "uploads/img_1788312750_8222.webp",
        "uploads/img_1788312774_5649.webp",
        "uploads/img_1787589352_6284.webp",
        "uploads/img_1788312729_9390.webp"
    ],
    pasadia: [
        "uploads/img_1788529641_6406.webp",
        "uploads/img_1788529532_1749.webp",
        "uploads/img_1788530579_7563.webp",
        "uploads/img_1788282695_9363.webp",
        "uploads/img_1788282508_4500.webp"
    ],
    deportes: [
        "uploads/img_1788528783_7003.webp",
        "uploads/img_1787589302_4799.webp",
        "uploads/img_1787589242_4321.webp",
        "uploads/img_1787589250_9607.webp",
        "uploads/img_1788528787_3758.webp"
    ],
    paquetes: [
        "uploads/img_1787589328_7092.webp",
        "uploads/img_1787589242_4321.webp",
        "uploads/img_1788279248_1858.webp",
        "uploads/img_1788312770_4326.webp",
        "uploads/img_1788279225_2567.webp"
    ]
};

const updateStickyCalculator = () => {
    const product = checkoutState.product;
    if (!product) return;

    // Si el usuario cambió el dropdown w-card-guests directamente
    const cardGuestsEl = document.getElementById('w-card-guests');
    if (cardGuestsEl && document.activeElement === cardGuestsEl) {
        const parsedGuests = parseInt(cardGuestsEl.value, 10);
        if (!isNaN(parsedGuests) && parsedGuests > 0) {
            checkoutState.guests = parsedGuests;
        }
    }

    const guestsCount = checkoutState.guests || 1;
    const childrenCount = checkoutState.children || 0;
    const totalGuests = guestsCount + childrenCount;

    // Sincronizar selector de huéspedes de la tarjeta lateral con el total si no tiene el foco
    if (cardGuestsEl && document.activeElement !== cardGuestsEl) {
        cardGuestsEl.value = String(totalGuests);
    }

    // Sincronizar contador de adultos y niños en el wizard si está visible
    const lblAdults = document.getElementById('lbl-adults');
    if (lblAdults) lblAdults.textContent = guestsCount;
    const lblChild = document.getElementById('lbl-child');
    if (lblChild) lblChild.textContent = childrenCount;

    let nights = 1;
    let baseTotal = 0;
    let adultTotal = 0;
    let childTotal = 0;

    const isPackage = product.category === 'paquetes';
    const isLodging = product.category === 'alojamiento' || (product.priceType === 'night' && product.category !== 'pasadia' && product.category !== 'deportes');
    const isRangeDate = isLodging || isPackage;
    const pkgNights = getPackageNights(product);

    if (isRangeDate) {
        const cardCheckinEl = document.getElementById('w-card-checkin');
        const cardCheckoutEl = document.getElementById('w-card-checkout');
        const wCheckinEl = document.getElementById('w-checkin');
        const wCheckoutEl = document.getElementById('w-checkout');

        let checkinVal = (cardCheckinEl && cardCheckinEl.value) || (wCheckinEl && wCheckinEl.value) || checkoutState.checkin;
        if (!checkinVal) {
            checkinVal = new Date().toISOString().split('T')[0];
        }
        checkoutState.checkin = checkinVal;

        let checkoutVal = (cardCheckoutEl && cardCheckoutEl.value) || (wCheckoutEl && wCheckoutEl.value) || checkoutState.checkout;

        if (isPackage) {
            const cin = new Date(checkinVal + 'T00:00:00');
            cin.setDate(cin.getDate() + pkgNights);
            checkoutVal = cin.toISOString().split('T')[0];
            checkoutState.checkout = checkoutVal;
            nights = pkgNights;
        } else {
            checkoutState.checkout = checkoutVal;
            if (checkinVal && checkoutVal) {
                const date1 = new Date(checkinVal + 'T00:00:00');
                const date2 = new Date(checkoutVal + 'T00:00:00');
                const diffTime = date2 - date1;
                const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
                nights = diffDays > 0 ? diffDays : 1;
            }
        }

        if (cardCheckinEl && cardCheckinEl.value !== checkinVal) cardCheckinEl.value = checkinVal;
        if (cardCheckoutEl && cardCheckoutEl.value !== checkoutVal) cardCheckoutEl.value = checkoutVal;

        const pkgNoteEl = document.getElementById('card-package-checkout-note');
        if (pkgNoteEl) {
            if (isPackage && checkoutVal) {
                const coutDate = new Date(checkoutVal + 'T12:00:00');
                const formattedOut = isNaN(coutDate.getTime())
                    ? checkoutVal
                    : coutDate.toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' });
                pkgNoteEl.textContent = `Regreso incluido: ${formattedOut} (${pkgNights} ${pkgNights === 1 ? 'noche' : 'noches'})`;
                pkgNoteEl.style.display = 'block';
            } else {
                pkgNoteEl.style.display = 'none';
            }
        }
        if (wCheckinEl && wCheckinEl.value !== checkinVal) wCheckinEl.value = checkinVal;
        if (wCheckoutEl && wCheckoutEl.value !== checkoutVal) wCheckoutEl.value = checkoutVal;

        if (isLodging) {
            baseTotal = product.price * nights;
            adultTotal = baseTotal;
            childTotal = 0;
        } else {
            const dynamicPricing = calculateDynamicProductPrice(product, guestsCount, childrenCount);
            baseTotal = dynamicPricing.baseTotal;
            adultTotal = dynamicPricing.adultTotal;
            childTotal = dynamicPricing.childTotal;
        }
    } else {
        const cardSingleDateEl = document.getElementById('w-card-singledate');
        const wSingleDateEl = document.getElementById('w-singledate');
        const singleDateVal = (cardSingleDateEl && cardSingleDateEl.value) || (wSingleDateEl && wSingleDateEl.value) || checkoutState.singleDate;
        checkoutState.singleDate = singleDateVal;

        const pkgNoteEl = document.getElementById('card-package-checkout-note');
        if (pkgNoteEl) pkgNoteEl.style.display = 'none';
        if (cardSingleDateEl && cardSingleDateEl.value !== singleDateVal) cardSingleDateEl.value = singleDateVal;
        if (wSingleDateEl && wSingleDateEl.value !== singleDateVal) wSingleDateEl.value = singleDateVal;

        const dynamicPricing = calculateDynamicProductPrice(product, guestsCount, childrenCount);
        baseTotal = dynamicPricing.baseTotal;
        adultTotal = dynamicPricing.adultTotal;
        childTotal = dynamicPricing.childTotal;
    }

    const dynamicInfo = calculateDynamicProductPrice(product, guestsCount, childrenCount);

    // Actualizar UI del cotizador en la tarjeta sticky
    const calcLabel = document.getElementById('breakdown-calc-label');
    const calcVal = document.getElementById('breakdown-calc-val');
    const totalVal = document.getElementById('breakdown-total-val');
    const discountRow = document.getElementById('breakdown-discount-row');
    const discountVal = document.getElementById('breakdown-discount-val');

    if (calcLabel) {
        if (isLodging) {
            calcLabel.textContent = `${nights} ${nights === 1 ? 'noche' : 'noches'} (Tarifa base)`;
        } else if (dynamicInfo.calcNote) {
            let note = dynamicInfo.calcNote;
            if (note.includes('(De 3 personas en adelante)') || note.includes('(Tarifa grupal 3+ pers)')) {
                calcLabel.textContent = `${totalGuests} personas · Tarifa grupal`;
            } else if (note.startsWith('Tarifa Pareja')) {
                calcLabel.textContent = `Plan Pareja (2 personas)`;
            } else if (note.includes('COP x')) {
                calcLabel.textContent = `${totalGuests} ${totalGuests === 1 ? 'persona' : 'personas'}`;
            } else {
                calcLabel.textContent = note.replace(/\s*COP\s*/g, ' ').trim();
            }
        } else if (isPackage) {
            const totalPeople = guestsCount + childrenCount;
            calcLabel.textContent = `${totalPeople} personas (${pkgNights} ${pkgNights === 1 ? 'noche' : 'noches'} incl.)`;
        } else {
            const totalPeople = guestsCount + childrenCount;
            if (childrenCount > 0) {
                calcLabel.textContent = `${totalPeople} pers (${guestsCount} ad. / ${childrenCount} niñ.)`;
            } else {
                calcLabel.textContent = `${guestsCount} ${guestsCount === 1 ? 'persona' : 'personas'}`;
            }
        }
    }
    if (calcVal) {
        calcVal.textContent = `$${baseTotal.toLocaleString('es-CO')} COP`;
    }

    // Fila de descuento de niños si aplica (solo si es mayor a cero)
    if (product.priceType !== 'night' && childrenCount > 0 && product.childDiscountRate && !dynamicInfo.isCouplePlan) {
        const savedAmount = (dynamicInfo.unitPrice * product.childDiscountRate) * childrenCount;
        if (savedAmount > 0 && discountRow) {
            discountRow.style.display = 'flex';
            if (discountVal) discountVal.textContent = `-$${Math.round(savedAmount).toLocaleString('es-CO')} COP`;
        } else if (discountRow) {
            discountRow.style.display = 'none';
        }
    } else {
        if (discountRow) discountRow.style.display = 'none';
    }

    // Actualizar tabla oficial de tarifas con selección activa en tiempo real
    if (typeof renderOfficialPricingWidget === 'function') {
        renderOfficialPricingWidget(product, totalGuests);
    }

    // Calcular adicionales seleccionados y reflejarlos en el desglose lateral
    let addonsTotal = 0;
    const existingAddonRows = document.querySelectorAll('.breakdown-addon-row');
    existingAddonRows.forEach(el => el.remove());

    const divider = document.querySelector('#card-price-breakdown .breakdown-divider');

    if (checkoutState.addons && checkoutState.addons.length > 0) {
        checkoutState.addons.forEach(addonId => {
            const addon = window.BookingData.getAddonDetails(addonId);
            if (!addon) return;
            const cost = addon.type === 'person' ? (addon.price * totalGuests) : addon.price;
            addonsTotal += cost;

            if (divider) {
                const row = document.createElement('div');
                row.className = 'breakdown-row breakdown-addon-row';
                row.style.cssText = 'display: flex; justify-content: space-between; font-size: 0.88rem; color: #fbbf24; animation: fadeIn 0.3s ease;';
                row.innerHTML = `
                        <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 170px;">+ ${addon.name}</span>
                        <span>+$${cost.toLocaleString('es-CO')}</span>
                    `;
                divider.parentNode.insertBefore(row, divider);
            }
        });
    }
    const grandTotal = baseTotal + addonsTotal;

    if (totalVal) {
        totalVal.textContent = `$${grandTotal.toLocaleString('es-CO')} COP`;
    }

    // Actualizar precio de cabecera en tarjeta sticky lateral
    const cardPriceAmountEl = document.getElementById('card-price-amount');
    const cardPriceUnitEl = document.getElementById('card-price-unit');
    if (cardPriceAmountEl) {
        cardPriceAmountEl.textContent = `$${dynamicInfo.unitPrice.toLocaleString('es-CO')} COP`;
    }
    if (cardPriceUnitEl) {
        cardPriceUnitEl.textContent = dynamicInfo.isCouplePlan ? '/ pareja' : (isLodging ? '/ noche' : '/ persona');
    }

    // Sincronizar aviso dinámico en Paso 1 del Wizard
    const noticeBox = document.getElementById('wizard-pricing-notice-box');
    if (noticeBox) {
        const cfg = product.pricingConfig;
        if (cfg) {
            const iconCouple = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
            const iconGroup = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
            const iconTag = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`;
            const iconVan = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`;

            if (cfg.model === 'only_couples' || cfg.onlyCouples) {
                const couplesCount = Math.max(1, Math.ceil(totalGuests / 2));
                const couplePrice = cfg.couplePrice || product.price || 689000;
                noticeBox.innerHTML = `
                        <div style="background: rgba(223, 161, 53, 0.12); border: 1px solid rgba(223, 161, 53, 0.35); border-radius: 12px; padding: 12px 16px; display: flex; align-items: center; gap: 12px;">
                            <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(223, 161, 53, 0.2); display: flex; align-items: center; justify-content: center; color: #fbbf24; flex-shrink: 0;">
                                ${iconCouple}
                            </div>
                            <div>
                                <strong style="color: #fbbf24; font-size: 0.9rem; display: block;">Plan Parejas (${couplesCount} ${couplesCount === 1 ? 'Pareja' : 'Parejas'} · ${totalGuests} personas)</strong>
                                <span style="color: var(--text-light); font-size: 0.8rem;">Tarifa de <strong>$${couplePrice.toLocaleString('es-CO')} COP por pareja</strong> (x ${couplesCount} = <strong>$${baseTotal.toLocaleString('es-CO')} COP</strong>).</span>
                            </div>
                        </div>
                    `;
            } else if (cfg.model === 'min_guests_group' || (cfg.minGuests === 3 && !cfg.couplePrice)) {
                noticeBox.innerHTML = `
                        <div style="background: rgba(74, 222, 128, 0.12); border: 1px solid rgba(74, 222, 128, 0.3); border-radius: 12px; padding: 12px 16px; display: flex; align-items: center; gap: 12px;">
                            <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(74, 222, 128, 0.18); display: flex; align-items: center; justify-content: center; color: #4ade80; flex-shrink: 0;">
                                ${iconGroup}
                            </div>
                            <div>
                                <strong style="color: #4ade80; font-size: 0.9rem; display: block;">Paquete Grupal (De 3 Personas en Adelante)</strong>
                                <span style="color: var(--text-light); font-size: 0.8rem;">Tarifa oficial de <strong>$${dynamicInfo.unitPrice.toLocaleString('es-CO')} COP por persona</strong> (x ${totalGuests} personas = <strong>$${baseTotal.toLocaleString('es-CO')} COP</strong>).</span>
                            </div>
                        </div>
                    `;
            } else if (cfg.model === 'package_couple_or_group' || (cfg.couplePrice && cfg.personPrice)) {
                if (totalGuests <= 2) {
                    noticeBox.innerHTML = `
                            <div style="background: rgba(223, 161, 53, 0.12); border: 1px solid rgba(223, 161, 53, 0.35); border-radius: 12px; padding: 12px 16px; display: flex; align-items: center; gap: 12px;">
                                <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(223, 161, 53, 0.2); display: flex; align-items: center; justify-content: center; color: #fbbf24; flex-shrink: 0;">
                                    ${iconCouple}
                                </div>
                                <div>
                                    <strong style="color: #fbbf24; font-size: 0.9rem; display: block;">Tarifa Pareja Aplicada (1 a 2 personas)</strong>
                                    <span style="color: var(--text-light); font-size: 0.8rem;">Valor de <strong>$${cfg.couplePrice.toLocaleString('es-CO')} COP</strong> por la pareja. Si viajas en grupo de 3 o más personas, la tarifa cambia automáticamente a <strong>$${cfg.personPrice.toLocaleString('es-CO')} COP por persona</strong>.</span>
                                </div>
                            </div>
                        `;
                } else {
                    noticeBox.innerHTML = `
                            <div style="background: rgba(74, 222, 128, 0.12); border: 1px solid rgba(74, 222, 128, 0.3); border-radius: 12px; padding: 12px 16px; display: flex; align-items: center; gap: 12px;">
                                <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(74, 222, 128, 0.18); display: flex; align-items: center; justify-content: center; color: #4ade80; flex-shrink: 0;">
                                    ${iconGroup}
                                </div>
                                <div>
                                    <strong style="color: #4ade80; font-size: 0.9rem; display: block;">Tarifa Grupal Activa (3 personas en adelante)</strong>
                                    <span style="color: var(--text-light); font-size: 0.8rem;">Se aplica la tarifa de <strong>$${cfg.personPrice.toLocaleString('es-CO')} COP</strong> por persona (x ${totalGuests} asistentes = <strong>$${baseTotal.toLocaleString('es-CO')} COP</strong>).</span>
                                </div>
                            </div>
                        `;
                }
            } else if (cfg.model === 'tiered' && Array.isArray(cfg.tiers)) {
                const activeT = dynamicInfo.activeTier || cfg.tiers[0];
                noticeBox.innerHTML = `
                        <div style="background: rgba(74, 222, 128, 0.12); border: 1px solid rgba(74, 222, 128, 0.3); border-radius: 12px; padding: 12px 16px; display: flex; align-items: center; gap: 12px;">
                            <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(74, 222, 128, 0.18); display: flex; align-items: center; justify-content: center; color: #4ade80; flex-shrink: 0;">
                                ${iconTag}
                            </div>
                            <div>
                                <strong style="color: #4ade80; font-size: 0.9rem; display: block;">Tarifa Escalonada Activa (${activeT.label})</strong>
                                <span style="color: var(--text-light); font-size: 0.8rem;">Valor aplicado: <strong>$${activeT.price.toLocaleString('es-CO')} COP / persona</strong> (x ${totalGuests} pers = <strong>$${baseTotal.toLocaleString('es-CO')} COP</strong>).${cfg.observation ? `<br><span style="color:#fbbf24; margin-top:3px; display:inline-flex; align-items:center; gap:5px;">${iconVan} ${cfg.observation}</span>` : ''}</span>
                            </div>
                        </div>
                    `;
            } else {
                noticeBox.innerHTML = `
                        <div style="background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 10px 14px; display: flex; align-items: center; gap: 10px;">
                            <div style="width: 28px; height: 28px; border-radius: 6px; background: rgba(255, 255, 255, 0.08); display: flex; align-items: center; justify-content: center; color: #4ade80; flex-shrink: 0;">
                                ${iconTag}
                            </div>
                            <span style="color: var(--text-light); font-size: 0.82rem;">Tarifa oficial: <strong>$${dynamicInfo.unitPrice.toLocaleString('es-CO')} COP / persona</strong> (${cfg.observation || 'De 1 Persona en Adelante'}).</span>
                        </div>
                    `;
            }
        } else {
            noticeBox.innerHTML = '';
        }
    }

    // Sincronizar tarjeta resumen de precio móvil en el wizard (solo móvil)
    const mobileUnitVal = document.getElementById('w-mobile-unit-val');
    const mobileTotalVal = document.getElementById('w-mobile-total-val');
    if (mobileUnitVal) {
        mobileUnitVal.textContent = `$${product.price.toLocaleString('es-CO')} COP`;
    }
    if (mobileTotalVal) {
        mobileTotalVal.textContent = `$${grandTotal.toLocaleString('es-CO')} COP`;
    }

    // Sincronizar también con la barra móvil
    const mBarPriceAmount = document.getElementById('m-bar-price-amount');
    if (mBarPriceAmount) {
        mBarPriceAmount.textContent = `$${grandTotal.toLocaleString('es-CO')} COP`;
    }

    // Re-renderizar el calendario interactivo para reflejar cambios
    if (typeof renderInteractiveCalendar === 'function') {
        renderInteractiveCalendar();
    }
};

const initBookingPage = () => {
    // Verificar si estamos en la página de reservas
    if (!document.body.classList.contains('booking-page')) return;

    const params = new URLSearchParams(window.location.search);
    const productId = params.get('product');
    const product = productId ? window.BookingData.getProductById(productId) : null;

    if (!product) {
        const container = document.querySelector('.airbnb-detail-container');
        if (container) {
            container.innerHTML = '<div class="booking-page-empty" style="text-align: center; padding: 100px 20px;"><h2>Servicio no encontrado</h2><p style="color: var(--text-light); margin-bottom: 25px;">No pudimos cargar la reserva solicitada. Regresa al catálogo y elige una experiencia disponible.</p><a href="index.html#explorar" class="btn btn-gold" style="padding: 12px 24px; border-radius: 8px;">Volver al catálogo</a></div>';
        }
        return;
    }

    // Cargar filtros del buscador a la reserva
    const cfg = product.pricingConfig;
    let defaultMinGuests = 2;
    if (cfg && (cfg.model === 'min_guests_group' || cfg.minGuests === 3)) {
        defaultMinGuests = 3;
    } else if (product.category === 'paquetes' || (cfg && (cfg.model === 'package_couple_or_group' || cfg.model === 'only_couples'))) {
        defaultMinGuests = 2;
    } else if (cfg && cfg.model === 'tiered' && cfg.tiers && cfg.tiers[0]) {
        defaultMinGuests = cfg.tiers[0].min || 2;
    } else if (cfg && cfg.model === 'per_person') {
        defaultMinGuests = 1;
    }

    const guestsParam = parseInt(params.get('guests') || String(defaultMinGuests), 10);
    searchGuestsFilter = Number.isNaN(guestsParam) ? defaultMinGuests : Math.max(defaultMinGuests, guestsParam);
    searchDateFilter = params.get('date') || '';
    searchCheckinFilter = params.get('checkin') || '';
    searchCheckoutFilter = params.get('checkout') || '';

    // Determinar mínimo de huéspedes según configuración de precios
    const pCfg = product.pricingConfig;
    let initialMinGuests = 2;
    if (pCfg && (pCfg.model === 'min_guests_group' || pCfg.minGuests === 3)) {
        initialMinGuests = 3;
    } else if (pCfg && (pCfg.model === 'only_couples' || pCfg.onlyCouples)) {
        initialMinGuests = 2;
    } else if (pCfg && pCfg.model === 'tiered' && Array.isArray(pCfg.tiers) && pCfg.tiers[0]) {
        initialMinGuests = pCfg.tiers[0].min || 2;
    } else if (pCfg && pCfg.model === 'per_person') {
        initialMinGuests = 1;
    }

    // Copiar producto a estado global respetando los mínimos
    checkoutState.product = product;
    checkoutState.guests = Math.max(initialMinGuests, searchGuestsFilter || initialMinGuests);

    // Formateador de fecha
    const formatDate = (d) => d.toISOString().split('T')[0];
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    checkoutState.singleDate = searchDateFilter || formatDate(today);
    checkoutState.checkin = searchCheckinFilter || searchDateFilter || formatDate(today);
    checkoutState.checkout = searchCheckoutFilter || formatDate(tomorrow);

    // Inicializar mes de vista del calendario
    currentCalendarMonth = new Date();
    const isInitialLodging = product.category === 'alojamiento' || (product.priceType === 'night' && product.category !== 'pasadia' && product.category !== 'deportes');
    if ((isInitialLodging || product.category === 'paquetes') && checkoutState.checkin) {
        currentCalendarMonth = new Date(checkoutState.checkin + 'T12:00:00');
    } else if (checkoutState.singleDate) {
        currentCalendarMonth = new Date(checkoutState.singleDate + 'T12:00:00');
    }
    currentCalendarMonth.setDate(1); // Ir al inicio del mes

    // Helper para poblar selector de huéspedes con opciones válidas
    const populateGuestsDropdown = (cardGuestsSelect, prod, selectedGuests) => {
        if (!cardGuestsSelect || !prod) return;
        const cfg = prod.pricingConfig;
        cardGuestsSelect.innerHTML = '';

        if (cfg && (cfg.model === 'only_couples' || cfg.onlyCouples)) {
            const p = cfg.couplePrice || prod.price || 689000;
            const maxG = prod.maxGuests || 20;
            let opts = '';
            for (let i = 2; i <= maxG; i += 2) {
                const couples = i / 2;
                const totalP = p * couples;
                const label = couples === 1
                    ? `2 personas (1 Pareja · $${p.toLocaleString('es-CO')} COP)`
                    : `${i} personas (${couples} Parejas · $${totalP.toLocaleString('es-CO')} COP)`;
                const isSel = selectedGuests ? selectedGuests === i : i === 2;
                opts += `<option value="${i}" ${isSel ? 'selected' : ''} style="background-color: #12351d; color: white;">${label}</option>`;
            }
            cardGuestsSelect.innerHTML = opts;
        } else if (cfg && (cfg.model === 'min_guests_group' || (cfg.minGuests === 3 && !cfg.couplePrice))) {
            const p = cfg.personPrice || prod.price;
            const minG = cfg.minGuests || 3;
            const maxG = prod.maxGuests || 20;
            let opts = '';
            for (let i = minG; i <= maxG; i++) {
                const isSel = (selectedGuests ? selectedGuests === i : i === minG);
                opts += `<option value="${i}" ${isSel ? 'selected' : ''} style="background-color: #12351d; color: white;">${i} ${i === 1 ? 'huésped' : 'huéspedes'} ($${p.toLocaleString('es-CO')} COP / pers)</option>`;
            }
            cardGuestsSelect.innerHTML = opts;
        } else if (cfg && (cfg.model === 'package_couple_or_group' || (cfg.couplePrice && cfg.personPrice))) {
            const maxG = prod.maxGuests || 20;
            let opts = `<option value="2" ${(selectedGuests === 2 || !selectedGuests) ? 'selected' : ''} style="background-color: #12351d; color: white;">2 personas (Tarifa Pareja · $${cfg.couplePrice.toLocaleString('es-CO')} COP)</option>`;
            for (let i = 3; i <= maxG; i++) {
                opts += `<option value="${i}" ${selectedGuests === i ? 'selected' : ''} style="background-color: #12351d; color: white;">${i} huéspedes ($${cfg.personPrice.toLocaleString('es-CO')} COP / pers)</option>`;
            }
            cardGuestsSelect.innerHTML = opts;
        } else if (cfg && cfg.model === 'tiered' && Array.isArray(cfg.tiers)) {
            cardGuestsSelect.innerHTML = cfg.tiers.map(t => `
                    <option value="${t.min}" ${(selectedGuests >= t.min && selectedGuests <= t.max) ? 'selected' : ''} style="background-color: #12351d; color: white;">${t.label} ($${t.price.toLocaleString('es-CO')} COP / pers)</option>
                `).join('');
        } else if (cfg && cfg.model === 'per_person') {
            const p = cfg.personPrice || prod.price;
            const maxG = prod.maxGuests || 20;
            let opts = '';
            for (let i = 1; i <= maxG; i++) {
                opts += `<option value="${i}" ${selectedGuests === i ? 'selected' : ''} style="background-color: #12351d; color: white;">${i} ${i === 1 ? 'huésped' : 'huéspedes'} ($${p.toLocaleString('es-CO')} COP / pers)</option>`;
            }
            cardGuestsSelect.innerHTML = opts;
        } else {
            const maxG = prod.maxGuests || 20;
            let opts = '';
            for (let i = 1; i <= maxG; i++) {
                opts += `<option value="${i}" ${selectedGuests === i ? 'selected' : ''} style="background-color: #12351d; color: white;">${i} ${i === 1 ? 'huésped' : 'huéspedes'}</option>`;
            }
            cardGuestsSelect.innerHTML = opts;
        }
    };

    // Actualizar título, subtítulo, metadata
    const pageTitle = document.getElementById('booking-page-product-name');
    const pageSubtitle = document.getElementById('booking-page-product-subtitle');
    const pageRating = document.getElementById('booking-page-rating');
    const pageReviewsCount = document.getElementById('booking-page-reviews-count');
    const pageReviewsSummary = document.getElementById('booking-page-reviews-summary');
    const pageMetaGuests = document.getElementById('booking-page-meta-guests');
    const pageSubtitleCopies = document.querySelectorAll('.booking-page-product-subtitle-copy');
    const pageMetaGuestsCopies = document.querySelectorAll('.booking-page-meta-guests-copy');

    const cardPriceAmount = document.getElementById('card-price-amount');
    const cardOldPrice = document.getElementById('card-old-price');
    const cardPriceUnit = document.getElementById('card-price-unit');
    const cardRatingText = document.getElementById('card-rating-text');

    const mBarPriceAmount = document.getElementById('m-bar-price-amount');
    const mBarPriceUnit = document.getElementById('m-bar-price-unit');
    const mBarRatingVal = document.getElementById('m-bar-rating-val');

    const categoryMap = {
        alojamiento: 'Alojamiento',
        pasadia: 'Pasadía',
        deportes: 'Aventura',
        paquetes: 'Paquete'
    };

    const rawSubtitle = (product.subtitle || '').trim();
    const getConciseHeroSubtitle = (text) => {
        if (!text) return '';
        if (text.length <= 160) return text;
        const firstSentenceMatch = text.match(/^[^.!?]+[.!?]/);
        if (firstSentenceMatch && firstSentenceMatch[0].trim().length <= 180) {
            return firstSentenceMatch[0].trim();
        }
        const clipped = text.slice(0, 155).replace(/\s+\S*$/, '').trim();
        return (clipped || text.slice(0, 155).trim()) + '…';
    };
    const heroSubtitle = getConciseHeroSubtitle(rawSubtitle);
    const hasLongSubtitle = rawSubtitle.length > 160;

    if (pageTitle) pageTitle.textContent = product.title;
    if (pageSubtitle) {
        if (heroSubtitle) {
            pageSubtitle.textContent = heroSubtitle;
            pageSubtitle.style.display = '';
        } else {
            pageSubtitle.textContent = '';
            pageSubtitle.style.display = product.partnerName ? '' : 'none';
        }
    }
    const breadcrumbCat = document.getElementById('booking-breadcrumb-category');
    if (breadcrumbCat) {
        breadcrumbCat.textContent = categoryMap[product.category] || 'Experiencias';
    }

    // Botón Compartir
    const btnShareDetail = document.getElementById('btn-share-detail');
    if (btnShareDetail && !btnShareDetail.dataset.bound) {
        btnShareDetail.dataset.bound = '1';
        btnShareDetail.addEventListener('click', async () => {
            const shareData = { title: product.title, url: window.location.href };
            const lbl = btnShareDetail.querySelector('span');
            try {
                if (navigator.share) {
                    await navigator.share(shareData);
                } else if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(window.location.href);
                    if (lbl) {
                        lbl.textContent = 'Enlace copiado';
                        setTimeout(() => { lbl.textContent = 'Compartir'; }, 2000);
                    }
                }
            } catch (e) { }
        });
    }

    // Botón Guardar favorito
    const btnSaveDetail = document.getElementById('btn-save-detail');
    if (btnSaveDetail && !btnSaveDetail.dataset.bound) {
        btnSaveDetail.dataset.bound = '1';
        const savedKey = 'ecocalima_saved_products';
        const getSaved = () => {
            try { return JSON.parse(localStorage.getItem(savedKey) || '[]'); } catch (e) { return []; }
        };
        const syncSaveUi = (isSaved) => {
            btnSaveDetail.classList.toggle('is-saved', isSaved);
            btnSaveDetail.setAttribute('aria-pressed', isSaved ? 'true' : 'false');
            const lbl = btnSaveDetail.querySelector('span');
            if (lbl) lbl.textContent = isSaved ? 'Guardado' : 'Guardar';
        };
        syncSaveUi(getSaved().includes(product.id));
        btnSaveDetail.addEventListener('click', () => {
            const list = getSaved();
            const idx = list.indexOf(product.id);
            if (idx >= 0) {
                list.splice(idx, 1);
                syncSaveUi(false);
            } else {
                list.push(product.id);
                syncSaveUi(true);
            }
            try { localStorage.setItem(savedKey, JSON.stringify(list)); } catch (e) { }
        });
    }

    // Índice rápido de secciones
    const secNavLinks = document.querySelectorAll('.booking-section-nav-link');
    secNavLinks.forEach(link => {
        if (!link.dataset.bound) {
            link.dataset.bound = '1';
            link.addEventListener('click', () => {
                secNavLinks.forEach(l => l.classList.remove('is-active'));
                link.classList.add('is-active');
            });
        }
    });

    // SEO Dinámico y Datos Estructurados para Google Rich Snippets
    const cleanTitle = product.title || 'Experiencia Lago Calima';
    const canonicalUrl = `https://conexioneco.com/booking.html?product=${encodeURIComponent(product.id)}`;
    document.title = `${cleanTitle} | Conexión Eco Calima`;

    const canonicalEl = document.getElementById('page-canonical');
    if (canonicalEl) canonicalEl.href = canonicalUrl;

    const ogUrlEl = document.getElementById('og-url');
    if (ogUrlEl) ogUrlEl.content = canonicalUrl;

    const metaDescEl = document.getElementById('page-meta-desc');
    if (metaDescEl && heroSubtitle) {
        metaDescEl.content = heroSubtitle;
    }

    const ogTitleEl = document.getElementById('og-title');
    if (ogTitleEl) ogTitleEl.content = `${cleanTitle} | Lago Calima`;

    const ogDescEl = document.getElementById('og-desc');
    if (ogDescEl && heroSubtitle) ogDescEl.content = heroSubtitle;

    const ogImageEl = document.getElementById('og-image');
    if (ogImageEl && product.image) {
        ogImageEl.content = product.image.startsWith('http') ? product.image : (window.location.origin + '/' + product.image);
    }

    const twTitleEl = document.getElementById('tw-title');
    if (twTitleEl) twTitleEl.content = `${cleanTitle} | Conexión Eco Calima`;

    const twDescEl = document.getElementById('tw-desc');
    if (twDescEl && heroSubtitle) twDescEl.content = heroSubtitle;

    const twImageEl = document.getElementById('tw-image');
    if (twImageEl && product.image) {
        twImageEl.content = product.image.startsWith('http') ? product.image : (window.location.origin + '/' + product.image);
    }

    // Inyectar Schema.org JSON-LD para estrellas doradas en Google y migas de pan
    const schemaEl = document.getElementById('product-schema-jsonld');
    if (schemaEl) {
        const catMap = {
            'pasadia': { name: 'Pasadías', url: 'https://conexioneco.com/pasadias.html' },
            'paquetes': { name: 'Paquetes', url: 'https://conexioneco.com/paquetes.html' },
            'alojamiento': { name: 'Alojamientos', url: 'https://conexioneco.com/alojamientos.html' },
            'deportes': { name: 'Aventura y Deportes', url: 'https://conexioneco.com/aventura.html' }
        };
        const catInfo = catMap[product.category] || { name: 'Catálogo', url: 'https://conexioneco.com/index.html#explorar' };
        const prodImg = product.image ? (product.image.startsWith('http') ? product.image : (window.location.origin + '/' + product.image)) : "https://conexioneco.com/assets/LOGO.webp";

        const schemaData = {
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "Product",
                    "name": product.title,
                    "description": heroSubtitle || product.description || "Experiencia turística en el Lago Calima",
                    "image": [prodImg],
                    "offers": {
                        "@type": "Offer",
                        "priceCurrency": "COP",
                        "price": product.price,
                        "availability": "https://schema.org/InStock",
                        "url": canonicalUrl,
                        "validFrom": new Date().toISOString().split('T')[0]
                    },
                    "aggregateRating": {
                        "@type": "AggregateRating",
                        "ratingValue": product.rating ? product.rating.toFixed(1) : "5.0",
                        "reviewCount": product.reviewsCount ? String(product.reviewsCount) : "1",
                        "bestRating": "5",
                        "worstRating": "1"
                    }
                },
                {
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                        {
                            "@type": "ListItem",
                            "position": 1,
                            "name": "Inicio",
                            "item": "https://conexioneco.com/"
                        },
                        {
                            "@type": "ListItem",
                            "position": 2,
                            "name": catInfo.name,
                            "item": catInfo.url
                        },
                        {
                            "@type": "ListItem",
                            "position": 3,
                            "name": product.title,
                            "item": window.location.href
                        }
                    ]
                }
            ]
        };
        schemaEl.textContent = JSON.stringify(schemaData);
    }

    const formatDescriptionParagraphs = (rawText) => {
        if (!rawText) return '';
        // Si ya contiene saltos de línea explícitos
        if (rawText.includes('\n')) {
            return rawText.split(/\r?\n+/).filter(Boolean).map(p => `<p>${p.trim()}</p>`).join('');
        }
        // Si es un texto largo continuo sin saltos, estructurarlo en párrafos naturales
        if (rawText.length > 200) {
            const sentences = rawText.match(/[^.!?]+[.!?]+/g);
            if (sentences && sentences.length >= 3) {
                const mid = Math.ceil(sentences.length / 2);
                const p1 = sentences.slice(0, mid).join(' ').trim();
                const p2 = sentences.slice(mid).join(' ').trim();
                return `<p>${p1}</p><p>${p2}</p>`;
            }
        }
        return `<p>${rawText}</p>`;
    };

    pageSubtitleCopies.forEach((node) => {
        if (node.tagName === 'P') {
            node.textContent = product.subtitle;
        } else {
            node.innerHTML = formatDescriptionParagraphs(product.subtitle);
        }
    });

    // Mostrar centro turístico aliado
    if (product.partnerName) {
        const partnerBadge = `
                <div style="display: inline-flex; align-items: center; gap: 8px; margin-top: 6px;">
                    <span style="font-size: 0.86rem; color: var(--bk-text-muted, #98a69d);">Operado por</span>
                    ${product.partnerLogo ? `<img src="${product.partnerLogo}" alt="${product.partnerName}" style="width: 20px; height: 20px; border-radius: 4px; object-fit: cover;">` : ''}
                    <strong style="color: var(--bk-emerald, #34d399); font-size: 0.9rem;">${product.partnerName}</strong>
                </div>`;
        if (pageSubtitle && pageSubtitle.parentElement) {
            const existingBadge = document.getElementById('partner-badge-container');
            if (existingBadge) existingBadge.remove();
            const container = document.createElement('div');
            container.id = 'partner-badge-container';
            container.innerHTML = partnerBadge;
            pageSubtitle.parentElement.appendChild(container);
        }
    }
    // Sincronizar Ficha Rápida (Badges)
    const specDuration = document.getElementById('spec-duration-val');
    if (specDuration) {
        if (product.duration) {
            specDuration.textContent = product.duration;
        } else if (product.category === 'paquetes') {
            const n = product.packageNights || 2;
            specDuration.textContent = `${n + 1} Días / ${n} ${n === 1 ? 'Noche' : 'Noches'}`;
        } else if (product.category === 'alojamiento') {
            specDuration.textContent = 'Por Noche';
        } else {
            specDuration.textContent = 'Día Completo';
        }
    }
    const specGroup = document.getElementById('spec-group-val');
    if (specGroup) {
        specGroup.textContent = product.capacity ? `Hasta ${product.capacity} pers` : '1 - 10 pers';
    }

    // Configurar selector de fechas de la tarjeta sticky según el tipo de experiencia
    const cardCheckinWrap = document.getElementById('card-checkin-wrapper');
    const cardCheckoutWrap = document.getElementById('card-checkout-wrapper');
    const cardSingleDateWrap = document.getElementById('card-single-date-wrapper');
    const isLodging = product.category === 'alojamiento' || (product.priceType === 'night' && product.category !== 'pasadia' && product.category !== 'deportes');
    const isPackage = product.category === 'paquetes';
    const isRangeDate = isLodging || isPackage;
    const pkgNights = getPackageNights(product);

    if (isRangeDate) {
        if (cardCheckinWrap) cardCheckinWrap.style.display = 'flex';
        if (cardCheckoutWrap) cardCheckoutWrap.style.display = isPackage ? 'none' : 'flex';
        if (cardSingleDateWrap) cardSingleDateWrap.style.display = 'none';
        const checkinInput = document.getElementById('w-card-checkin');
        const checkoutInput = document.getElementById('w-card-checkout');
        if (checkinInput) checkinInput.value = checkoutState.checkin;
        if (isPackage && checkinInput && checkinInput.value) {
            const cin = new Date(checkinInput.value + 'T00:00:00');
            cin.setDate(cin.getDate() + pkgNights);
            checkoutState.checkout = formatDate(cin);
        }
        if (checkoutInput) checkoutInput.value = checkoutState.checkout;
        if (isPackage && checkoutInput) {
            checkoutInput.readOnly = true;
            checkoutInput.tabIndex = -1;
            checkoutInput.style.pointerEvents = 'none';
        }
    } else {
        if (cardCheckinWrap) cardCheckinWrap.style.display = 'none';
        if (cardCheckoutWrap) cardCheckoutWrap.style.display = 'none';
        if (cardSingleDateWrap) cardSingleDateWrap.style.display = 'flex';
        const singleDateInput = document.getElementById('w-card-singledate');
        if (singleDateInput) singleDateInput.value = checkoutState.singleDate;
    }

    // Listener de cambios en selector de fecha / huéspedes
    const cardGuestsSelect = document.getElementById('w-card-guests');
    if (cardGuestsSelect) {
        populateGuestsDropdown(cardGuestsSelect, product, checkoutState.guests);

        cardGuestsSelect.addEventListener('change', (e) => {
            const val = parseInt(e.target.value, 10);
            if (!isNaN(val) && val > 0) {
                checkoutState.guests = val;
                checkoutState.children = 0;
                const lbl = document.getElementById('lbl-adults');
                if (lbl) lbl.textContent = val;
                const lblC = document.getElementById('lbl-child');
                if (lblC) lblC.textContent = 0;
                updateStickyCalculator();
            }
        });
    }

    const cardCheckinInput = document.getElementById('w-card-checkin');
    if (cardCheckinInput) {
        cardCheckinInput.addEventListener('change', (e) => {
            checkoutState.checkin = e.target.value;
            const cout = document.getElementById('w-card-checkout');
            if (isPackage) {
                const cin = new Date(e.target.value + 'T00:00:00');
                cin.setDate(cin.getDate() + pkgNights);
                const yyyy = cin.getFullYear();
                const mm = String(cin.getMonth() + 1).padStart(2, '0');
                const dd = String(cin.getDate()).padStart(2, '0');
                if (cout) cout.value = `${yyyy}-${mm}-${dd}`;
                checkoutState.checkout = `${yyyy}-${mm}-${dd}`;
            } else if (cout && (!cout.value || cout.value <= e.target.value)) {
                const nextDay = new Date(e.target.value + 'T00:00:00');
                nextDay.setDate(nextDay.getDate() + 1);
                const yyyy = nextDay.getFullYear();
                const mm = String(nextDay.getMonth() + 1).padStart(2, '0');
                const dd = String(nextDay.getDate()).padStart(2, '0');
                cout.value = `${yyyy}-${mm}-${dd}`;
                checkoutState.checkout = cout.value;
            }
            updateStickyCalculator();
        });
    }

    const cardCheckoutInput = document.getElementById('w-card-checkout');
    if (cardCheckoutInput && !isPackage) {
        cardCheckoutInput.addEventListener('change', (e) => {
            checkoutState.checkout = e.target.value;
            updateStickyCalculator();
        });
    }

    const cardSingleDateInput = document.getElementById('w-card-singledate');
    if (cardSingleDateInput) {
        cardSingleDateInput.addEventListener('change', (e) => {
            checkoutState.singleDate = e.target.value;
            updateStickyCalculator();
        });
    }

    // Actualizar cotizador de inmediato
    updateStickyCalculator();

    // Inicializar interactividad de Acordeones Modulares
    if (!window._accordionInitialized) {
        window._accordionInitialized = true;
        document.addEventListener('click', (e) => {
            const header = e.target.closest('.accordion-header');
            if (!header) return;
            e.preventDefault();
            const item = header.closest('.accordion-item');
            if (!item) return;
            const isOpen = item.classList.contains('is-open');
            item.classList.toggle('is-open', !isOpen);
            header.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
        });
    }

    // Renderizar descripción detallada del servicio con diseño enriquecido
    const descriptionContainer = document.getElementById('booking-page-description');
    if (descriptionContainer) {
        const defaultDescription = "Disfruta de una estadía espectacular en el Lago Calima. Este lugar ha sido especialmente diseñado para conectarte con la biodiversidad local, ofreciendo vistas inigualables y la comodidad necesaria para un descanso reparador o una aventura deportiva inolvidable.\n\nUbicado en una zona privileged de Calima Darién, tendrás acceso directo a actividades ecoturísticas, deportes acuáticos, zonas de avistamiento y senderos naturales guiados por operadores calificados de la región.";
        let descriptionText = product.description || defaultDescription;

        const normalizeText = (str) => (str || '').toLowerCase().replace(/\s+/g, ' ').replace(/[.,;:!\-]/g, '').trim();
        if (hasLongSubtitle) {
            const descNorm = normalizeText(descriptionText);
            const fullSubNorm = normalizeText(rawSubtitle);
            if (!descNorm.includes(fullSubNorm.slice(0, 80))) {
                descriptionText = `${rawSubtitle}\n\n${descriptionText}`;
            }
        }
        const cleanSubNorm = hasLongSubtitle ? '' : normalizeText(heroSubtitle);

        // Parser Inteligente de Secciones (Ficha Técnica, Incluye, No incluye, Recomendaciones) - Estilo Minimalista Elegante de Lujo (5 Estrellas)
        const getItemIcon = (text) => {
            const t = (text || '').toLowerCase();
            if (t.includes('alojamiento') || t.includes('noche') || t.includes('hotel') || t.includes('habitación') || t.includes('cabaña') || t.includes('glamping')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`;
            }
            if (t.includes('desayuno') || t.includes('café')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`;
            }
            if (t.includes('almuerzo') || t.includes('cena') || t.includes('comida') || t.includes('refrigerio') || t.includes('gastronom')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`;
            }
            if (t.includes('pontón') || t.includes('ponton') || t.includes('lancha') || t.includes('embarcacion') || t.includes('bote') || t.includes('náutic')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h20c-.5 2-2 3-5 3H7c-3 0-4.5-1-5-3z"/><path d="M4 18 6 8h12l2 10"/><line x1="7" y1="5" x2="17" y2="5"/><line x1="12" y1="5" x2="12" y2="8"/></svg>`;
            }
            if (t.includes('kayak') || t.includes('paddle') || t.includes('acuátic') || t.includes('kitesurf') || t.includes('windsurf')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20"/><path d="M20 12l-2-5H6L4 12"/><path d="M4 12c2 4 6 4 8 0 2 4 6 4 8 0"/><circle cx="12" cy="7" r="1.5"/></svg>`;
            }
            if (t.includes('museo') || t.includes('arqueol') || t.includes('cultura') || t.includes('patrimonio') || t.includes('historia')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M4 18h16"/><path d="M4 10h16"/><path d="M12 2 2 7h20L12 2z"/><line x1="6" y1="10" x2="6" y2="18"/><line x1="10" y1="10" x2="10" y2="18"/><line x1="14" y1="10" x2="14" y2="18"/><line x1="18" y1="10" x2="18" y2="18"/></svg>`;
            }
            if (t.includes('shinrin') || t.includes('bosque')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 7 9h3l-4 7h6v4h2v-4h6l-4-7h3z"/></svg>`;
            }
            if (t.includes('cascada') || t.includes('caimo') || t.includes('encanto') || t.includes('río') || t.includes('rio') || t.includes('poza') || t.includes('charco')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/><path d="M8 14a4 4 0 0 0 8 0"/></svg>`;
            }
            if (t.includes('caminata') || t.includes('sendero') || t.includes('trekking') || t.includes('ecológica')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>`;
            }
            if (t.includes('mirador') || t.includes('castillo') || t.includes('panorámic')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
            }
            if (t.includes('pueblo') || t.includes('darién') || t.includes('ciudad')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`;
            }
            if (t.includes('transporte') || t.includes('traslado') || t.includes('campero') || t.includes('willys')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C2.1 10.9 2 11.2 2 11.5V16c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`;
            }
            if (t.includes('seguro') || t.includes('póliza') || t.includes('asistencia') || t.includes('médic')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="14"/><line x1="9" y1="11" x2="15" y2="11"/></svg>`;
            }
            if (t.includes('guía') || t.includes('instructor') || t.includes('orientador') || t.includes('acompañamiento') || t.includes('intérprete')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`;
            }
            if (t.includes('souvenir') || t.includes('gorra') || t.includes('regalo') || t.includes('obsequio')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect width="20" height="5" x="2" y="7"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`;
            }
            if (t.includes('jacuzzi') || t.includes('piscina') || t.includes('spa') || t.includes('masaje') || t.includes('wellness')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-2.12 0l-.88.88a1.5 1.5 0 0 0 0 2.12L6 9"/><path d="M12 12a4 4 0 0 0 4-4v-1a4 4 0 0 0-8 0v1a4 4 0 0 0 4 4Z"/><path d="M12 16c-3.3 0-6 1.8-6 4v1h12v-1c0-2.2-2.7-4-6-4Z"/></svg>`;
            }
            return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
        };

        const getPackIcon = (text) => {
            const t = (text || '').toLowerCase();
            if (t.includes('solar') || t.includes('bloqueador') || t.includes('protector')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
            }
            if (t.includes('repelente') || t.includes('mosquito') || t.includes('insect')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 2 4 4-4 4"/><circle cx="12" cy="14" r="7"/><path d="M12 17v4"/><path d="M9 13v2"/><path d="M15 13v2"/></svg>`;
            }
            if (t.includes('ropa') || t.includes('secado') || t.includes('vestir') || t.includes('cambio') || t.includes('muda')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>`;
            }
            if (t.includes('gafas') || t.includes('lentes')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M14 15a2 2 0 0 0-4 0"/><path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2"/><path d="M21.5 13 19 7c-.7-1.3-1.4-2-3-2"/></svg>`;
            }
            if (t.includes('cámara') || t.includes('camara') || t.includes('foto')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`;
            }
            if (t.includes('zapato') || t.includes('calzado') || t.includes('tenis') || t.includes('sandalia')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 19 18 0"/><path d="M5 19V9a2 2 0 0 1 2-2h4l4 5h6v7"/></svg>`;
            }
            if (t.includes('agua') || t.includes('hidratación') || t.includes('termo')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`;
            }
            return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
        };

        // Iconos inteligentes para waypoints de la ruta
        const getRouteWaypointIcon = (name, index, isLast) => {
            const n = (name || '').toLowerCase();
            if (index === 0 || n.includes('calima darién') || n.includes('punto de partida') || n.includes('inicio')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`;
            }
            if (n.includes('cascada') || n.includes('río') || n.includes('rio') || n.includes('caimo') || n.includes('encanto') || n.includes('poceta') || n.includes('agua')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`;
            }
            if (n.includes('mirador') || n.includes('castillo') || n.includes('tribuna') || n.includes('cima') || n.includes('montaña')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#dfa135" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>`;
            }
            if (n.includes('vereda') || n.includes('cristalina') || n.includes('bosque') || n.includes('sendero') || n.includes('vergel') || n.includes('santa elena')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.2A7 7 0 0 1 11 20z"/><path d="m5 19 6-6"/></svg>`;
            }
            if (isLast) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#dfa135" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`;
            }
            return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>`;
        };

        // Iconos inteligentes para ficha técnica de sendero
        const getTechSpecIcon = (text) => {
            const t = (text || '').toLowerCase();
            if (t.includes('altitud') || t.includes('msnm') || t.includes('s. n. m')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>`;
            }
            if (t.includes('desnivel')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#dfa135" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`;
            }
            if (t.includes('distancia') || t.includes('km')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>`;
            }
            if (t.includes('duración') || t.includes('duracion') || t.includes('horas') || t.includes('tiempo')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
            }
            if (t.includes('dificultad') || t.includes('nivel') || t.includes('exigencia')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f87171" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>`;
            }
            if (t.includes('cupo') || t.includes('salidas') || t.includes('personas') || t.includes('ubicación') || t.includes('ubicacion')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
            }
            return `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
        };

        const parseRichDescription = (rawText) => {
            const lines = rawText.split('\n').map(l => l.trim()).filter(l => l.length > 0);

            let timeGeneral = '';
            let perfil = '';
            let exigencia = '';
            let incluyeList = [];
            let noIncluyeList = [];
            let recomendacionesList = [];
            let techSpecsList = [];
            let routeRawLines = [];
            let generalParagraphs = [];

            let currentSec = 'general';

            lines.forEach(line => {
                const lower = line.toLowerCase();
                const lineNorm = normalizeText(line);

                if (cleanSubNorm && (lineNorm === cleanSubNorm || lineNorm.startsWith(cleanSubNorm) || cleanSubNorm.startsWith(lineNorm))) {
                    return;
                }

                // Detección de Sección Ruta
                if (lower.startsWith('ruta:') || lower === 'ruta' || lower.startsWith('ruta del recorrido') || lower.startsWith('📍 ruta')) {
                    currentSec = 'ruta';
                    const afterRuta = line.replace(/^[📍\s]*ruta(\s*del\s*recorrido)?[:\-]?\s*/i, '').trim();
                    if (afterRuta) {
                        routeRawLines.push(afterRuta);
                    }
                    return;
                }

                // Detección de Ficha Técnica / Detalles Técnicos
                if (lower.includes('detalles técnicos') || lower.includes('detalles tecnicos') || lower.includes('información del recorrido') || lower.includes('informacion del recorrido') || lower.includes('ficha técnica') || lower.includes('ficha tecnica')) {
                    currentSec = 'tech_specs';
                    return;
                }

                if (lower.includes('horario general') || lower.startsWith('⏱')) {
                    timeGeneral = line.replace(/^[⏱\s]*horario\s*general[:\-]?\s*/i, '').trim();
                    return;
                }
                if (lower.includes('perfil del viajero') || lower.startsWith('👤')) {
                    perfil = line.replace(/^[👤\s]*perfil\s*del\s*viajero[:\-]?\s*/i, '').trim();
                    return;
                }
                if (lower.includes('exigencia física') || lower.startsWith('💪')) {
                    exigencia = line.replace(/^[💪\s]*exigencia\s*física[:\-]?\s*/i, '').trim();
                    return;
                }

                if (lower.includes('no incluye') || lower.includes('no-incluye') || lower.startsWith('❌') || lower.includes('exclusiones')) {
                    currentSec = 'no_incluye';
                    return;
                }
                if (lower.includes('incluye') || lower.startsWith('✅') || lower.includes('experiencias incluidas') || lower.includes('servicios incluidos')) {
                    currentSec = 'incluye';
                    return;
                }
                if (lower.includes('recomendacion') || lower.startsWith('💡') || lower.includes('qué llevar') || lower.includes('que llevar')) {
                    currentSec = 'recomendaciones';
                    return;
                }

                if (currentSec === 'ruta') {
                    routeRawLines.push(line);
                } else if (currentSec === 'tech_specs') {
                    const clean = line.replace(/^[\-•●\s]+/, '').trim();
                    if (clean) techSpecsList.push(clean);
                } else if (currentSec === 'incluye') {
                    const clean = line.replace(/^[\-•✅✓\s]+/, '').trim();
                    if (clean) incluyeList.push(clean);
                } else if (currentSec === 'no_incluye') {
                    const clean = line.replace(/^[\-•❌✕\s]+/, '').trim();
                    if (clean) noIncluyeList.push(clean);
                } else if (currentSec === 'recomendaciones') {
                    const clean = line.replace(/^[\-•💡\s]+/, '').trim();
                    if (clean) recomendacionesList.push(clean);
                } else {
                    // Si una línea en general contiene flechas de ruta directas
                    if (line.includes('→') || line.includes('➔') || line.includes('->')) {
                        routeRawLines.push(line);
                        return;
                    }

                    const cleanLine = line.trim();
                    // Ignorar subtítulos redundantes como "Descripción del recorrido" o "La experiencia"
                    const lowerC = cleanLine.toLowerCase();
                    if (lowerC === 'descripción del recorrido' || lowerC === 'descripcion del recorrido' || lowerC === 'la experiencia') {
                        return;
                    }
                    if (!((lowerC.includes('noche') || lowerC.includes('día')) && cleanLine.length < 30 && !cleanLine.includes('.'))) {
                        generalParagraphs.push(cleanLine);
                    }
                }
            });

            // Procesar waypoints de la ruta limpia
            let routeWaypoints = [];
            if (routeRawLines.length > 0) {
                const joinedRoute = routeRawLines.join(' ');
                routeWaypoints = joinedRoute
                    .split(/[→➔\->–]+/)
                    .map(s => s.replace(/^[\-•●\.\s]+|[\-•●\.\s]+$/g, '').trim())
                    .filter(s => s.length > 1);
            }

            let html = '';

            // 1. Párrafos descriptivos editoriales (si existen)
            if (generalParagraphs.length > 0) {
                html += `
                    <div style="margin-bottom: 20px;">
                        ${generalParagraphs.map(p => `<p class="description-body" style="font-size: 0.96rem; color: #d6ded8; line-height: 1.65; margin: 0 0 12px; max-width: 65ch; font-weight: 400;">${p}</p>`).join('')}
                    </div>`;
            }

            // 2. PROTAGONISMO DE LA RUTA (Card de Alto Impacto Visual y Travesía)
            if (routeWaypoints.length > 0) {
                const startWaypoint = routeWaypoints[0];
                const endWaypoint = routeWaypoints[routeWaypoints.length - 1];

                const getStationDetails = (name, index, total) => {
                    const n = (name || '').toLowerCase();
                    const isFirst = index === 0;
                    const isLast = index === total - 1;

                    let role = isFirst ? 'Punto de Encuentro y Salida' : (isLast ? 'Destino Principal' : `Estación ${index + 1}`);
                    let desc = 'Parada estratégica y guiada dentro del recorrido de naturaleza.';

                    if (isFirst || n.includes('calima darién') || n.includes('partida')) {
                        role = 'Punto de Encuentro y Salida';
                        desc = 'Recepción del grupo en Calima Darién, registro, charla técnica de seguridad y abordaje del transporte hacia el sendero.';
                    } else if (n.includes('cristalina') || n.includes('santa elena') || n.includes('vereda') || n.includes('vergel')) {
                        role = 'Sendero Rural & Bosque Nativo';
                        desc = 'Caminata guiada por caminos de montaña, rodeados de vegetación nativa, aire puro y paisajes campesinos tradicionales.';
                    } else if (n.includes('castillo') || n.includes('tribuna') || n.includes('mirador')) {
                        role = 'Mirador Panorámico';
                        desc = 'Punto de contemplación con visual panorámica a la cordillera y valles circundantes. Momento ideal para fotografía.';
                    } else if (n.includes('caimo') || n.includes('poza') || (n.includes('cascada') && !isLast)) {
                        role = 'Cascada & Piscina Natural';
                        desc = 'Inmersión en caída de agua natural y pozos cristalinos. Tiempo para refrescarse y disfrutar de la hidrografía del bosque.';
                    } else if (isLast || n.includes('encanto')) {
                        role = 'Destino Principal de la Travesía';
                        desc = 'Llegada al punto culminante de la expedición: experiencia sensorial, baño de bosque (Shinrin-Yoku) y conexión total.';
                    }

                    return { role, desc };
                };

                html += `
                    <div class="exp-route-card">
                        <div class="exp-route-card-header">
                            <div class="exp-route-title-wrap">
                                <span class="exp-route-pin-glow">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/><circle cx="12" cy="10" r="3"/></svg>
                                </span>
                                <div>
                                    <h4 class="exp-route-main-title">Ruta y Travesía del Recorrido</h4>
                                    <span class="exp-route-sub-badge">Itinerario Guiado por Estaciones Naturales</span>
                                </div>
                            </div>
                            <span class="exp-route-count-pill">${routeWaypoints.length} Estaciones Clave</span>
                        </div>

                        <div class="exp-route-summary-banner">
                            <div class="exp-route-summary-point">
                                <span class="exp-route-dot start"></span>
                                <span class="exp-route-summary-label">Salida:</span>
                                <strong class="exp-route-summary-val">${startWaypoint}</strong>
                            </div>
                            <div class="exp-route-summary-arrow">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                            </div>
                            <div class="exp-route-summary-point">
                                <span class="exp-route-dot end"></span>
                                <span class="exp-route-summary-label">Destino:</span>
                                <strong class="exp-route-summary-val gold">${endWaypoint}</strong>
                            </div>
                        </div>

                        <div class="exp-route-timeline-track">
                            ${routeWaypoints.map((wp, idx) => {
                    const isFirst = idx === 0;
                    const isLast = idx === routeWaypoints.length - 1;
                    const stationClass = isFirst ? 'is-start' : (isLast ? 'is-end' : 'is-waypoint');
                    const iconHtml = getRouteWaypointIcon(wp, idx, isLast);
                    const { role, desc } = getStationDetails(wp, idx, routeWaypoints.length);

                    return `
                                <div class="exp-route-station ${stationClass}">
                                    <div class="exp-station-marker-col">
                                        <div class="exp-station-node">
                                            <span>${String(idx + 1).padStart(2, '0')}</span>
                                        </div>
                                        ${!isLast ? `<div class="exp-station-connector-line"></div>` : ''}
                                    </div>
                                    <div class="exp-station-card">
                                        <div class="exp-station-card-top">
                                            <span class="exp-station-role-badge">${role}</span>
                                            <span class="exp-station-icon-wrap">${iconHtml}</span>
                                        </div>
                                        <h5 class="exp-station-title">${wp}</h5>
                                        <p class="exp-station-desc">${desc}</p>
                                    </div>
                                </div>`;
                }).join('')}
                        </div>
                    </div>`;
            }

            // 3. Ficha Técnica del Sendero / Información del Recorrido (si existe)
            if (techSpecsList.length > 0) {
                html += `
                    <div class="exp-tech-specs-card">
                        <div class="exp-tech-specs-header">
                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m12 8 4 4-4 4M8 12h8"/></svg>
                            Ficha Técnica de la Travesía
                        </div>
                        <div class="exp-tech-specs-grid">
                            ${techSpecsList.map(spec => {
                    let label = 'Detalle';
                    let val = spec;
                    if (spec.includes(':')) {
                        const parts = spec.split(':');
                        label = parts[0].trim();
                        val = parts.slice(1).join(':').trim();
                    }
                    return `
                                <div class="exp-tech-spec-item">
                                    <div class="exp-tech-spec-icon">
                                        ${getTechSpecIcon(label + ' ' + val)}
                                    </div>
                                    <div class="exp-tech-spec-content">
                                        <span class="exp-tech-spec-label">${label}</span>
                                        <span class="exp-tech-spec-value">${val}</span>
                                    </div>
                                </div>`;
                }).join('')}
                        </div>
                    </div>`;
            }

            // 4. Ficha de Metadata (Actividad y Perfil del Viajero)
            if (exigencia || perfil) {
                html += `
                    <div class="exp-meta-list">
                        ${exigencia ? `
                            <div class="exp-meta-row">
                                <span class="exp-meta-tag emerald">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                                    Actividad:
                                </span>
                                <span class="exp-meta-val">${exigencia}</span>
                            </div>` : ''}
                        ${perfil ? `
                            <div class="exp-meta-row">
                                <span class="exp-meta-tag gold">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                                    Perfil:
                                </span>
                                <span class="exp-meta-val">${perfil.replace(/^viajeros\s+interesados\s+en\s+/i, '')}</span>
                            </div>` : ''}
                    </div>`;
            }

            // 5. Experiencias & Servicios Incluidos - Agrupación Inteligente por Clusters
            if (incluyeList.length > 0) {
                // Deduplicación estricta
                const seenInclusions = new Set();
                const cleanIncluyeList = [];
                incluyeList.forEach(item => {
                    const norm = item.trim().toLowerCase().replace(/\s+/g, ' ');
                    if (!seenInclusions.has(norm) && norm.length > 0) {
                        seenInclusions.add(norm);
                        cleanIncluyeList.push(item.trim());
                    }
                });

                // Agrupación en 2 columnas balanceadas sin cuadros ni doble icono
                const clusters = [
                    {
                        id: 'stay_food',
                        title: 'Estancia y gastronomía',
                        match: t => t.includes('alojamiento') || t.includes('hotel') || t.includes('noche') || t.includes('cabaña') || t.includes('glamping') || t.includes('habitación') || t.includes('jacuzzi') || t.includes('desayuno') || t.includes('almuerzo') || t.includes('refrigerio') || t.includes('cena') || t.includes('comida') || t.includes('café') || t.includes('gastronom'),
                        items: []
                    },
                    {
                        id: 'logistics_support',
                        title: 'Logística y acompañamiento',
                        match: t => t.includes('guía') || t.includes('guia') || t.includes('intérprete') || t.includes('interprete') || t.includes('acompañamiento') || t.includes('instructor') || t.includes('orientador') || t.includes('transporte') || t.includes('traslado') || t.includes('campero') || t.includes('willys') || t.includes('póliza') || t.includes('poliza') || t.includes('seguro') || t.includes('asistencia') || t.includes('souvenir') || t.includes('gorra') || t.includes('regalo') || t.includes('obsequio') || t.includes('hidratación') || t.includes('hidratacion'),
                        items: []
                    },
                    {
                        id: 'adventure_logistics',
                        title: 'Experiencias y recorridos',
                        match: t => true,
                        items: []
                    }
                ];

                cleanIncluyeList.forEach(item => {
                    const t = item.toLowerCase();
                    if (clusters[0].match(t)) {
                        clusters[0].items.push(item);
                    } else if (clusters[1].match(t)) {
                        clusters[1].items.push(item);
                    } else {
                        clusters[2].items.push(item);
                    }
                });

                const activeClusters = clusters.filter(c => c.items.length > 0);

                html += `
                    <div class="exp-inclusions-section">
                        <div class="exp-inclusions-header">
                            <h3 class="exp-inclusions-title">Qué incluye</h3>
                            <span class="exp-inclusions-badge">${cleanIncluyeList.length} servicios incluidos</span>
                        </div>
                        <div class="exp-clusters-wrapper">
                            ${activeClusters.map(cl => `
                                <div class="exp-cluster-card">
                                    <div class="exp-cluster-header">
                                        <h4 class="exp-cluster-title">${cl.title}</h4>
                                    </div>
                                    <div class="exp-cluster-items-grid">
                                        ${cl.items.map(item => {
                    const displayItem = item.replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').replace(/\s{2,}/g, ' ');
                    return `
                                            <div class="exp-clean-item">
                                                <span class="exp-item-check-indicator" aria-hidden="true">
                                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                                </span>
                                                <span class="exp-item-text">${displayItem}</span>
                                            </div>`;
                }).join('')}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>`;
            }

            // 6. Qué empacar en tu maleta (checklist abierta, sin cápsulas)
            if (recomendacionesList.length > 0) {
                html += `
                    <div class="exp-tips-section">
                        <div class="exp-tips-header">
                            <h3 class="exp-sub-title">Qué llevar en tu equipaje</h3>
                            <p class="exp-sub-desc">Artículos recomendados para disfrutar tu recorrido con comodidad</p>
                        </div>
                        <div class="exp-tips-checklist">
                            ${recomendacionesList.map(rec => `
                                <div class="exp-tip-row">
                                    <span class="exp-tip-icon" aria-hidden="true">${getPackIcon(rec)}</span>
                                    <span>${rec}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>`;
            }

            // 7. No Incluye (lista limpia sin círculos rojos)
            if (noIncluyeList.length > 0) {
                html += `
                    <div class="exp-no-include-section">
                        <div class="exp-no-include-header">
                            <h3 class="exp-sub-title muted">No incluye</h3>
                            <p class="exp-sub-desc muted">Gastos opcionales o adicionales por cuenta del viajero</p>
                        </div>
                        <div class="exp-no-include-grid">
                            ${noIncluyeList.map(item => `
                                <div class="exp-no-item">
                                    <span class="exp-cross" aria-hidden="true">✕</span>
                                    <span class="exp-no-text">${item}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>`;
            }

            return html;
        };

        const formattedHtml = parseRichDescription(descriptionText);

        if (formattedHtml) {
            descriptionContainer.innerHTML = formattedHtml;
        } else {
            descriptionContainer.innerHTML = '';
        }
    }

    if (pageRating) pageRating.textContent = product.rating.toFixed(1);
    if (pageReviewsCount) pageReviewsCount.textContent = `${product.reviewsCount} ${Number(product.reviewsCount) === 1 ? 'reseña' : 'reseñas'}`;
    if (pageReviewsSummary) pageReviewsSummary.textContent = `${product.rating.toFixed(1)} · ${product.reviewsCount} ${Number(product.reviewsCount) === 1 ? 'reseña' : 'reseñas'}`;

    const guestText = `${product.maxGuests} huéspedes max · ${categoryMap[product.category] || product.category}`;
    if (pageMetaGuests) pageMetaGuests.textContent = guestText;
    pageMetaGuestsCopies.forEach((node) => {
        node.textContent = guestText;
    });

    // Precios sticky card y barra móvil iniciales según modelo de precios
    let initialDisplayPrice = product.price;
    let initialUnitText = (product.category === 'alojamiento' || (product.priceType === 'night' && product.category !== 'pasadia' && product.category !== 'deportes')) ? '/ noche' : '/ persona';

    if (pCfg) {
        if (pCfg.model === 'only_couples' || pCfg.onlyCouples) {
            initialDisplayPrice = pCfg.couplePrice || product.price;
            initialUnitText = '/ pareja';
        } else if (pCfg.model === 'package_couple_or_group' || (pCfg.couplePrice && pCfg.personPrice)) {
            initialDisplayPrice = pCfg.couplePrice;
            initialUnitText = '/ pareja';
        } else if (pCfg.model === 'tiered' && Array.isArray(pCfg.tiers) && pCfg.tiers.length > 0) {
            initialDisplayPrice = pCfg.tiers[0].price;
            initialUnitText = '/ persona';
        } else if (pCfg.model === 'per_person') {
            initialDisplayPrice = pCfg.personPrice || product.price;
            initialUnitText = '/ persona';
        }
    }

    if (cardPriceAmount) cardPriceAmount.textContent = `$${initialDisplayPrice.toLocaleString('es-CO')} COP`;
    if (cardOldPrice) {
        cardOldPrice.textContent = `$${Math.round(initialDisplayPrice * 1.25).toLocaleString('es-CO')} COP`;
        cardOldPrice.style.display = 'inline';
    }
    if (cardPriceUnit) cardPriceUnit.textContent = initialUnitText;
    if (cardRatingText) cardRatingText.textContent = `${product.rating.toFixed(1)} (${product.reviewsCount})`;

    // Renderizar tabla oficial de tarifas en el contenido del producto
    renderOfficialPricingWidget(product, checkoutState.guests || 2);

    // Mobile bar
    if (mBarPriceAmount) mBarPriceAmount.textContent = `$${initialDisplayPrice.toLocaleString('es-CO')} COP`;
    if (mBarPriceUnit) mBarPriceUnit.textContent = initialUnitText;
    if (mBarRatingVal) mBarRatingVal.textContent = product.rating.toFixed(1);

    // Renderizar fotos del grid / galería
    const photoGrid = document.getElementById('booking-photo-grid');
    if (photoGrid) {
        let images = [];
        if (product.gallery && Array.isArray(product.gallery) && product.gallery.length > 0) {
            images = [...product.gallery];
        } else if (product.images) {
            if (Array.isArray(product.images) && product.images.length > 0) {
                images = [...product.images];
            } else if (typeof product.images === 'string') {
                try {
                    const parsed = JSON.parse(product.images);
                    if (Array.isArray(parsed) && parsed.length > 0) images = parsed;
                } catch (e) { }
            }
        }
        if (images.length === 0 && product.image) {
            images.push(product.image);
        }

        // Asegurar que toda experiencia cuente con al menos 5 imágenes para galería completa y slider
        const fallbacks = CATEGORY_GALLERY_FALLBACKS[product.category] || CATEGORY_GALLERY_FALLBACKS.alojamiento;
        let fbIndex = 0;
        while (images.length < 5) {
            const nextFb = fallbacks[fbIndex % fallbacks.length];
            if (!images.includes(nextFb)) {
                images.push(nextFb);
            } else {
                images.push(fallbacks[(fbIndex + 1) % fallbacks.length]);
            }
            fbIndex++;
        }

        // Inyectar las fotos en la grilla
        photoGrid.innerHTML = `
                <div class="photo-item-main" style="border-top-left-radius: 12px; border-bottom-left-radius: 12px;" onclick="if(window.openGalleryAtImage) window.openGalleryAtImage('${images[0]}')">
                    <img src="${images[0]}" alt="${product.title} - Principal">
                </div>
                <div class="photo-item-sub" onclick="if(window.openGalleryAtImage) window.openGalleryAtImage('${images[1]}')">
                    <img src="${images[1]}" alt="${product.title} - 1">
                </div>
                <div class="photo-item-sub" style="border-top-right-radius: 12px;" onclick="if(window.openGalleryAtImage) window.openGalleryAtImage('${images[2]}')">
                    <img src="${images[2]}" alt="${product.title} - 2">
                </div>
                <div class="photo-item-sub" onclick="if(window.openGalleryAtImage) window.openGalleryAtImage('${images[3]}')">
                    <img src="${images[3]}" alt="${product.title} - 3">
                </div>
                <div class="photo-item-sub" style="border-bottom-right-radius: 12px;" onclick="if(window.openGalleryAtImage) window.openGalleryAtImage('${images[4]}')">
                    <img src="${images[4]}" alt="${product.title} - 4">
                </div>
                <button type="button" class="btn-show-all-photos" id="btn-show-photos-lightbox" style="position: absolute; bottom: 20px; right: 20px; background: rgba(0,0,0,0.78); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.25); color: white; border-radius: 10px; padding: 8px 16px; font-size: 0.85rem; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 7px; z-index: 5; box-shadow: 0 4px 15px rgba(0,0,0,0.4);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                    Mostrar todas las fotos
                </button>
            `;

        // Configurar controles móviles interactivos
        const dotsContainer = document.getElementById('gallery-pagination-dots');
        const counterBadge = document.getElementById('gallery-mobile-counter');
        const btnPrev = document.getElementById('gallery-mobile-prev');
        const btnNext = document.getElementById('gallery-mobile-next');

        if (dotsContainer) {
            dotsContainer.innerHTML = images.map((_, i) =>
                `<span class="g-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></span>`
            ).join('');

            const dots = dotsContainer.querySelectorAll('.g-dot');
            dots.forEach(dot => {
                dot.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const idx = parseInt(dot.dataset.index, 10);
                    const scrollW = photoGrid.offsetWidth;
                    photoGrid.scrollTo({
                        left: idx * scrollW,
                        behavior: 'smooth'
                    });
                });
            });
        }

        if (counterBadge) {
            counterBadge.textContent = `1 / ${images.length}`;
        }

        const updateMobileGalleryState = () => {
            const scrollW = photoGrid.offsetWidth;
            if (scrollW > 0) {
                const scrollIndex = Math.min(images.length - 1, Math.max(0, Math.round(photoGrid.scrollLeft / scrollW)));
                if (counterBadge) counterBadge.textContent = `${scrollIndex + 1} / ${images.length}`;

                if (dotsContainer) {
                    const dots = dotsContainer.querySelectorAll('.g-dot');
                    dots.forEach((dot, i) => {
                        dot.classList.toggle('active', i === scrollIndex);
                    });
                }
            }
        };

        photoGrid.addEventListener('scroll', updateMobileGalleryState, { passive: true });

        if (btnPrev) {
            btnPrev.addEventListener('click', (e) => {
                e.stopPropagation();
                const scrollW = photoGrid.offsetWidth;
                const nextLeft = Math.max(0, photoGrid.scrollLeft - scrollW);
                photoGrid.scrollTo({ left: nextLeft, behavior: 'smooth' });
            });
        }

        if (btnNext) {
            btnNext.addEventListener('click', (e) => {
                e.stopPropagation();
                const scrollW = photoGrid.offsetWidth;
                const maxScroll = photoGrid.scrollWidth - scrollW;
                const nextLeft = photoGrid.scrollLeft + scrollW > maxScroll + 5 ? 0 : photoGrid.scrollLeft + scrollW;
                photoGrid.scrollTo({ left: nextLeft, behavior: 'smooth' });
            });
        }

        // Exponer helper para abrir imagen específica (galería o itinerario)
        window.openGalleryAtImage = (imgSrc) => {
            const lightbox = document.getElementById('modal-gallery-lightbox');
            const lightboxImg = document.getElementById('lightbox-img');
            if (!lightbox || !lightboxImg) return;
            const fIdx = images.indexOf(imgSrc);
            if (fIdx >= 0) {
                const btnShow = document.getElementById('btn-show-photos-lightbox');
                if (btnShow) {
                    btnShow.click();
                    setTimeout(() => {
                        const thumbs = document.querySelectorAll('.lightbox-thumb-item');
                        if (thumbs && thumbs[fIdx]) thumbs[fIdx].click();
                    }, 50);
                    return;
                }
            }
            lightboxImg.src = imgSrc;
            const titleEl = document.getElementById('lightbox-header-title');
            const counterEl = document.getElementById('lightbox-header-counter');
            if (titleEl) titleEl.textContent = product.title;
            if (counterEl) counterEl.textContent = 'Vista ampliada';
            lightbox.style.display = 'flex';
            setTimeout(() => lightbox.classList.add('show'), 10);
            document.body.style.overflow = 'hidden';
        };

        // Setup Gallery Lightbox Modal
        const setupGalleryLightbox = () => {
            const btnShowAll = document.getElementById('btn-show-photos-lightbox');
            const lightbox = document.getElementById('modal-gallery-lightbox');
            const lightboxImg = document.getElementById('lightbox-img');
            const lightboxCaption = document.getElementById('lightbox-caption');
            const closeBtn = document.getElementById('close-gallery-lightbox');
            const prevBtn = document.getElementById('lightbox-prev');
            const nextBtn = document.getElementById('lightbox-next');
            const thumbsContainer = document.getElementById('lightbox-thumbs');

            if (!lightbox || !lightboxImg || !btnShowAll) return;

            let currentIdx = 0;

            // Dynamically populate thumbnails
            if (thumbsContainer) {
                thumbsContainer.innerHTML = '';
                images.forEach((src, idx) => {
                    const thumbItem = document.createElement('div');
                    thumbItem.className = 'lightbox-thumb-item';
                    thumbItem.dataset.index = idx;
                    thumbItem.innerHTML = `<img src="${src}" alt="Thumbnail ${idx + 1}">`;
                    thumbItem.addEventListener('click', (e) => {
                        e.stopPropagation();
                        updateLightboxImage(idx);
                    });
                    thumbsContainer.appendChild(thumbItem);
                });
            }

            const updateLightboxImage = (index) => {
                currentIdx = index;
                lightboxImg.style.transform = 'scale(0.97)';
                lightboxImg.style.opacity = '0.4';

                setTimeout(() => {
                    lightboxImg.src = images[currentIdx];

                    // Update Header Text & Counter
                    const titleEl = document.getElementById('lightbox-header-title');
                    const counterEl = document.getElementById('lightbox-header-counter');
                    if (titleEl) titleEl.textContent = product.title;
                    if (counterEl) counterEl.textContent = `${currentIdx + 1} / ${images.length}`;

                    // Update active thumbnail
                    if (thumbsContainer) {
                        const thumbs = thumbsContainer.querySelectorAll('.lightbox-thumb-item');
                        thumbs.forEach((thumb, tIdx) => {
                            if (tIdx === currentIdx) {
                                thumb.classList.add('active');
                                thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                            } else {
                                thumb.classList.remove('active');
                            }
                        });
                    }

                    lightboxImg.style.transform = 'translate3d(0, 0, 0) scale(1)';
                    lightboxImg.style.opacity = '1';
                }, 150);
            };

            const openLightbox = (index) => {
                lightbox.style.display = 'flex';
                setTimeout(() => {
                    lightbox.classList.add('show');
                }, 10);
                updateLightboxImage(index);
                document.body.style.overflow = 'hidden';
            };

            const closeLightbox = () => {
                lightbox.classList.remove('show');
                setTimeout(() => {
                    lightbox.style.display = 'none';
                    document.body.style.overflow = '';
                }, 350);
            };

            const showPrev = (e) => {
                if (e) e.stopPropagation();
                const newIdx = (currentIdx - 1 + images.length) % images.length;
                updateLightboxImage(newIdx);
            };

            const showNext = (e) => {
                if (e) e.stopPropagation();
                const newIdx = (currentIdx + 1) % images.length;
                updateLightboxImage(newIdx);
            };

            // Drag/Swipe Logic inside Lightbox
            const imgContainer = lightbox.querySelector('.lightbox-image-container');
            let swipeStartX = 0;
            let swipeStartY = 0;
            let swipeThreshold = 60;
            let isSwiping = false;

            // Touch support (mobile)
            imgContainer.addEventListener('touchstart', (e) => {
                swipeStartX = e.touches[0].clientX;
                swipeStartY = e.touches[0].clientY;
                isSwiping = true;
                lightboxImg.style.transition = 'none';
            }, { passive: true });

            imgContainer.addEventListener('touchmove', (e) => {
                if (!isSwiping) return;
                const currentX = e.touches[0].clientX;
                const currentY = e.touches[0].clientY;
                const diffX = currentX - swipeStartX;
                const diffY = currentY - swipeStartY;

                if (Math.abs(diffX) > Math.abs(diffY)) {
                    lightboxImg.style.transform = `translate3d(${diffX}px, 0, 0) scale(0.98)`;
                }
            }, { passive: true });

            imgContainer.addEventListener('touchend', (e) => {
                if (!isSwiping) return;
                isSwiping = false;
                const endX = e.changedTouches[0].clientX;
                const diffX = endX - swipeStartX;

                lightboxImg.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';

                if (Math.abs(diffX) > swipeThreshold) {
                    if (diffX > 0) {
                        showPrev();
                    } else {
                        showNext();
                    }
                } else {
                    lightboxImg.style.transform = 'translate3d(0, 0, 0) scale(1)';
                    lightboxImg.style.opacity = '1';
                }
            });

            // Mouse support (desktop drag)
            let isDraggingMouse = false;
            let mouseStartX = 0;

            imgContainer.addEventListener('mousedown', (e) => {
                e.preventDefault();
                isDraggingMouse = true;
                mouseStartX = e.clientX;
                lightboxImg.style.transition = 'none';
            });

            imgContainer.addEventListener('mousemove', (e) => {
                if (!isDraggingMouse) return;
                const diffX = e.clientX - mouseStartX;
                lightboxImg.style.transform = `translate3d(${diffX}px, 0, 0) scale(0.98)`;
            });

            const handleMouseUp = (e) => {
                if (!isDraggingMouse) return;
                isDraggingMouse = false;
                const diffX = e.clientX - mouseStartX;
                lightboxImg.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';

                if (Math.abs(diffX) > swipeThreshold) {
                    if (diffX > 0) {
                        showPrev();
                    } else {
                        showNext();
                    }
                } else {
                    lightboxImg.style.transform = 'translate3d(0, 0, 0) scale(1)';
                    lightboxImg.style.opacity = '1';
                }
            };

            imgContainer.addEventListener('mouseup', handleMouseUp);
            imgContainer.addEventListener('mouseleave', handleMouseUp);

            // Bind click to the "Show all photos" button
            btnShowAll.addEventListener('click', () => openLightbox(0));

            // Bind click to each image in the grid
            const gridImages = photoGrid.querySelectorAll('img');
            gridImages.forEach((img, idx) => {
                let isDraggingGrid = false;
                let startX = 0;
                img.addEventListener('touchstart', (e) => {
                    startX = e.touches[0].clientX;
                    isDraggingGrid = false;
                }, { passive: true });
                img.addEventListener('touchmove', (e) => {
                    if (Math.abs(e.touches[0].clientX - startX) > 10) {
                        isDraggingGrid = true;
                    }
                }, { passive: true });
                img.addEventListener('touchend', (e) => {
                    if (!isDraggingGrid) {
                        openLightbox(idx);
                    }
                });
                img.addEventListener('click', () => {
                    if (window.innerWidth > 900) {
                        openLightbox(idx);
                    }
                });
            });

            // Navigation and close events
            if (closeBtn) closeBtn.addEventListener('click', (e) => { e.stopPropagation(); closeLightbox(); });
            if (prevBtn) prevBtn.addEventListener('click', showPrev);
            if (nextBtn) nextBtn.addEventListener('click', showNext);
            lightbox.addEventListener('click', closeLightbox);
            imgContainer.addEventListener('click', (e) => e.stopPropagation());

            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (lightbox.classList.contains('show')) {
                    if (e.key === 'Escape') closeLightbox();
                    if (e.key === 'ArrowLeft') showPrev(e);
                    if (e.key === 'ArrowRight') showNext(e);
                }
            });
        };
        setupGalleryLightbox();
    }

    // Renderizar Itinerario
    const itineraryContainer = document.getElementById('booking-page-timeline-grid') || document.getElementById('journey-stories-container');
    if (itineraryContainer) {
        const getTagIconSvg = (tagName) => {
            const clean = (tagName || '').toLowerCase();
            if (clean.includes('transporte') || clean.includes('traslado')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C2.1 10.9 2 11.4 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>`;
            }
            if (clean.includes('shinrin') || clean.includes('bosque') || clean.includes('naturaleza') || clean.includes('conexión')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.4 19 2c1 2 2 4.1 2 7 0 6-4.5 11-10 11z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`;
            }
            if (clean.includes('cascada') || clean.includes('río') || clean.includes('baño') || clean.includes('agua')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`;
            }
            if (clean.includes('gastronomía') || clean.includes('sabor') || clean.includes('almuerzo') || clean.includes('refrigerio') || clean.includes('desayuno')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/></svg>`;
            }
            if (clean.includes('cultura') || clean.includes('historia') || clean.includes('museo')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="21" x2="21" y2="21"/><line x1="3" y1="10" x2="21" y2="10"/><polyline points="12 3 2 10 22 10 12 3"/><line x1="6" y1="10" x2="6" y2="21"/><line x1="10" y1="10" x2="10" y2="21"/><line x1="14" y1="10" x2="14" y2="21"/><line x1="18" y1="10" x2="18" y2="21"/></svg>`;
            }
            if (clean.includes('lago') || clean.includes('pontón') || clean.includes('navegación')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 6"/><path d="M12 10V4.5"/><path d="M12 4.5 15.5 7"/></svg>`;
            }
            if (clean.includes('inicio') || clean.includes('recepción') || clean.includes('welcome') || clean.includes('briefing')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
            }
            if (clean.includes('yoga') || clean.includes('meditación') || clean.includes('bienestar')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
            }
            if (clean.includes('atardecer') || clean.includes('sol') || clean.includes('vista')) {
                return `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M2 12h2"/><path d="M20 12h2"/></svg>`;
            }
            return `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
        };

        const PRODUCT_ITINERARIES = {
            'pasadia-paraiso-lago-calima': [
                {
                    step: "01",
                    time: "09:00 AM • 3.0 Horas",
                    tag: "Registro & Arqueología",
                    title: "01 • Registro y Recorrido Museo Arqueológico Calima y Jardines",
                    description: "Llegada y registro oficial entre 9:00 AM y 12:00 M. Recorrido guiado por las salas prehispánicas del Museo Arqueológico Calima para conocer el legado histórico de la región y paseo por los jardines botánicos.",
                    highlights: ["Registro Oficial", "Entrada Museo Arqueológico", "Jardines Botánicos"],
                    image: "https://conexioneco.com/wp-content/uploads/2026/06/PONTON.webp",
                    subImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop",
                    badge: "Cultura & Arqueología"
                },
                {
                    step: "02",
                    time: "12:00 PM • 2.0 Horas",
                    tag: "Gastronomía",
                    title: "02 • Almuerzo Típico Tradicional de la Región",
                    description: "Almuerzo típico tradicional servido entre 12:00 PM y 2:00 PM, preparado con ingredientes autóctonos en un ambiente fresco y acogedor.",
                    highlights: ["Almuerzo Típico Incluido", "Bebida Natural", "Espacio de Descanso"],
                    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
                    badge: "Gastronomía Típica"
                },
                {
                    step: "03",
                    time: "02:00 PM • 2.0 Horas",
                    tag: "Navegación Náutica",
                    title: "03 • Recorrido Panorámico en Pontón por el Lago Calima (40 Min)",
                    description: "Navegación en embarcación pontón (40 min de recorrido náutico) por las aguas cristalinas del Lago Calima entre 2:00 PM y 4:00 PM con brisa constante y paisajes espectaculares.",
                    highlights: ["Pontón Náutico 40 Min", "Vistas Panorámicas", "Póliza Médica Incluida"],
                    image: "https://conexioneco.com/wp-content/uploads/2026/06/PONTON.webp",
                    subImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop",
                    badge: "Aventura Náutica"
                },
                {
                    step: "04",
                    time: "04:00 PM • 1.0 Hora",
                    tag: "Cierre & Fotografía",
                    title: "04 • Tiempo Libre para Recuerdos & Cierre de Expedición",
                    description: "Tiempo libre para fotografías panorámicas, descanso final y despedida del pasadía finalizando a las 5:00 PM.",
                    highlights: ["Fotos Panorámicas", "Cierre de Jornada", "Memorias Inolvidables"],
                    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop",
                    badge: "Final del Pasadía"
                }
            ],
            'caminata-ecologica-cascadas-el-encanto': [
                {
                    step: "01",
                    time: "08:00 AM • 45 Min",
                    tag: "Transporte Local",
                    title: "01 • Encuentro y Traslado al Bosque de Niebla",
                    description: "Nos encontramos en el punto de partida en Calima Darién. Abordamos nuestro transporte especializado rumbo al Cañón de La Cristalina rodeados de vistas panorámicas y aire puro de la cordillera.",
                    highlights: ["Transporte I/V Incluido", "Check-in & Kit Ecoturista", "Charla de Seguridad"],
                    image: product.image || "https://conexioneco.com/wp-content/uploads/2026/07/19-JULIO.webp",
                    subImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600&auto=format&fit=crop",
                    badge: "Salida Guiada"
                },
                {
                    step: "02",
                    time: "09:00 AM • 2.0 Horas",
                    tag: "Shinrin-Yoku",
                    title: "02 • Senderismo Ecológico de 7 Km & Baño de Bosque",
                    description: "Caminata guiada por el sendero nativo. Realizamos paradas de Shinrin-yoku (Baño de Bosque) con guías locales expertos para abrir los 5 sentidos y despejar la mente con los aromas de la vegetación.",
                    highlights: ["Sendero Nativo 7 Km", "Baño de Bosque Consciente", "Guía Local Experto"],
                    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1511497584788-876761011935?q=80&w=600&auto=format&fit=crop",
                    badge: "Inmersión Natural"
                },
                {
                    step: "03",
                    time: "11:30 AM • 1.5 Horas",
                    tag: "Cascadas",
                    title: "03 • Descubrimiento Cascadas El Caimo y El Encanto",
                    description: "Llegada al epicentro de la travesía: dos impresionantes cascadas naturales. Podrás tomar fotografías increíbles en el Mirador El Castillo y recibir la brisa revitalizante del salto de agua.",
                    highlights: ["2 Cascadas Místicas", "Mirador El Castillo", "Fotografía Panorámica"],
                    image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=600&auto=format&fit=crop",
                    badge: "Punto Estrella"
                },
                {
                    step: "04",
                    time: "01:00 PM • 1.5 Horas",
                    tag: "Baño & Gastronomía",
                    title: "04 • Baño en el Río Calima & Refrigerio Tradicional",
                    description: "Disfrutaremos de un rejuvenecedor baño en el agua pura del Río Calima. Posteriormente degustaremos un delicioso refrigerio artesanal de la región (bebida caliente reconfortante + galleta campestre).",
                    highlights: ["Baño de Río Cristalino", "Refrigerio Tradicional", "Póliza Médica Incluida"],
                    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
                    badge: "Gastronomía & Relax"
                },
                {
                    step: "05",
                    time: "03:00 PM • 30 Min",
                    tag: "Cierre & Memorias",
                    title: "05 • Retorno Victorioso & Despedida",
                    description: "Abordamos el transporte de regreso a Calima Darién. Te llevarás la cámara llena de recuerdos únicos, la mente relajada y la satisfacción de conquistar un lugar extraordinario.",
                    highlights: ["Retorno Seguro", "Comunidad Ecoturista", "Memorias Inolvidables"],
                    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop",
                    badge: "Final de Expedición"
                }
            ],
            'paquete-lago-rio-bravo': [
                {
                    step: "01",
                    time: "Día 1 • 09:00 AM",
                    tag: "Cultura & Historia",
                    title: "01 • Bienvenida & Visita al Museo Arqueológico Yotoco",
                    description: "Inicia la travesía explorando las raíces precolombinas de la cultura Calima. Disfruta de una guianza arqueológica interactiva antes del check-in.",
                    highlights: ["Entrada a Museo", "Guía Arqueológico", "Welcome Drink"],
                    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop",
                    badge: "Patrimonio Cultural"
                },
                {
                    step: "02",
                    time: "Día 1 • 04:30 PM",
                    tag: "Navegación en Lago",
                    title: "02 • Tour en Pontón al Atardecer por el Lago",
                    description: "Zarpamos en una moderna embarcación pontón para recorrer las aguas del Lago Calima mientras el sol se oculta en el horizonte entre brisas perfectas.",
                    highlights: ["Navegación en Pontón", "Atardecer Panorámico", "Coctel de Bienvenida"],
                    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=600&auto=format&fit=crop",
                    badge: "Experiencia Náutica"
                },
                {
                    step: "03",
                    time: "Día 2 • 08:30 AM",
                    tag: "Expedición Río Bravo",
                    title: "03 • Senderismo a la Cascada de Río Bravo & Almuerzo Típico",
                    description: "Expedición guiada por el cañón de Río Bravo, baño en pocetas naturales de cristalina belleza y un almuerzo campestre tradicional de la región.",
                    highlights: ["Senderismo de Montaña", "Baño en Pocetas", "Almuerzo Típico Incluido"],
                    image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=600&auto=format&fit=crop",
                    badge: "Aventura Salvaje"
                }
            ],
            'pasadia-duende': [
                {
                    step: "01",
                    time: "08:30 AM • 1.0 Hr",
                    tag: "Recepción & Inducción",
                    title: "01 • Recepción e Inducción a la Reserva Cascadas del Duende",
                    description: "Bienvenida en el parador ecotragos con infusión silvestre, entrega de bastones de apoyo y briefing del circuito.",
                    highlights: ["Infusión de Bienvenida", "Equipo de Caminata", "Seguro de Asistencia"],
                    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1511497584788-876761011935?q=80&w=600&auto=format&fit=crop",
                    badge: "Bienvenida"
                },
                {
                    step: "02",
                    time: "10:00 AM • 2.5 Hrs",
                    tag: "Circuito Cascadas",
                    title: "02 • Circuito de Cascadas & Hidromasaje Natural",
                    description: "Caminata entre la selva subandina descendiendo a las místicas cascadas del Duende para una sesión de hidromasaje bajo los chorros de agua de montaña.",
                    highlights: ["3 Caídas de Agua", "Hidromasaje Natural", "Avistamiento de Aves"],
                    image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=600&auto=format&fit=crop",
                    badge: "Agua Vital"
                },
                {
                    step: "03",
                    time: "01:30 PM • 1.5 Hrs",
                    tag: "Gastronomía Campestre",
                    title: "03 • Almuerzo Campestre & Descanso en Zona de Hamacas",
                    description: "Delicioso almuerzo preparado en leña por cocineras locales y espacio libre para relajarte meciéndote en hamacas rodeadas de colibríes.",
                    highlights: ["Almuerzo en Leña", "Zona de Hamacas", "Café de Origen"],
                    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
                    badge: "Sostenible & Típico"
                }
            ],
            'pasadia-shinrin-yoku': [
                {
                    step: "01",
                    time: "09:00 AM • 1.5 Hrs",
                    tag: "Conexión Natural",
                    title: "01 • Caminata Consciente & Desconexión Digital",
                    description: "Iniciamos el paseo en silencio pausado a través del bosque húmedo, invitando a la mente a soltar el estrés urbano y conectar con los aromas de la tierra.",
                    highlights: ["Terapeuta Guía", "Desconexión Digital", "Respiración Guiada"],
                    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1511497584788-876761011935?q=80&w=600&auto=format&fit=crop",
                    badge: "Bienestar"
                },
                {
                    step: "02",
                    time: "11:00 AM • 1.5 Hrs",
                    tag: "Yoga & Meditación",
                    title: "02 • Sesión de Yoga al Aire Libre & Infusión Herbal",
                    description: "Estiramiento suave sobre praderas nativas, meditación con cuencos o sonidos del agua e infusión artesanal reconfortante.",
                    highlights: ["Yoga al Aire Libre", "Infusión Herbal", "Paz Interior"],
                    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=600&auto=format&fit=crop",
                    badge: "Sanación"
                }
            ],
            'deporte-windsurf-kitesurf': [
                {
                    step: "01",
                    time: "09:30 AM • 45 Min",
                    tag: "Instrucción Técnica",
                    title: "01 • Clínica de Viento, Ventana de Vuelo & Seguridad",
                    description: "Aprende los principios del viento en Calima, armaje del equipo, uso de arnés y protocolos de seguridad con instructor certificado internacional.",
                    highlights: ["Instructor Certificado", "Equipo Completo", "Armado Teórico"],
                    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=600&auto=format&fit=crop",
                    badge: "Inducción Pro"
                },
                {
                    step: "02",
                    time: "10:30 AM • 1.5 Hrs",
                    tag: "Práctica en Agua",
                    title: "02 • Inmersión en Agua con Lancha de Apoyo & Radio-Casco",
                    description: "Despliegue al agua con lancha de soporte continuo. Recibes correcciones en tiempo real vía intercom de casco mientras sientes la propulsión del viento.",
                    highlights: ["Lancha de Apoyo 100%", "Radio-Casco Intercom", "Práctica Adaptativa"],
                    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop",
                    badge: "Adrenalina Máxima"
                }
            ],
            'glamping-altavista': [
                {
                    step: "01",
                    time: "03:00 PM",
                    tag: "Recepción VIP",
                    title: "01 • Check-in VIP & Cóctel de Bienvenida",
                    description: "Recibimiento exclusivo con bebida de la casa. Ingresa a tu domo de lujo con ambientación térmica y vista despejada de 180° al Lago Calima.",
                    highlights: ["Welcome Drink", "Vista Panorámica 180°", "Privacidad Total"],
                    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop",
                    badge: "Exclusivo"
                },
                {
                    step: "02",
                    time: "06:00 PM",
                    tag: "Puesta de Sol",
                    title: "02 • Relax en Malla Catamarán & Fogata bajo las Estrellas",
                    description: "Recuéstate en la malla suspendida para observar la puesta de sol sobre las montañas. Al caer la noche encendemos la fogata con nubes de azúcar.",
                    highlights: ["Malla Catamarán VIP", "Fogata Guiada", "Cielo Estrellado"],
                    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop",
                    badge: "Romántico & Mágico"
                },
                {
                    step: "03",
                    time: "08:00 AM",
                    tag: "Desayuno & Jacuzzi",
                    title: "03 • Jacuzzi Privado de Agua Caliente & Desayuno Artesanal",
                    description: "Despierta con la brisa matutina, disfruta del Jacuzzi privado con hidromasaje y recibe tu desayuno fresco servido en tu terraza privada.",
                    highlights: ["Jacuzzi Climatizado", "Desayuno a la Carta", "Check-out Relaxed"],
                    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
                    subImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=600&auto=format&fit=crop",
                    badge: "Lujo Natural"
                }
            ]
        };

        let steps = product.itinerary || PRODUCT_ITINERARIES[product.id];

        if (!steps || !Array.isArray(steps) || steps.length === 0) {
            const features = product.features || ["Experiencia Guiada", "Logística Incluida", "Naturaleza & Aventura"];
            const categoryImages = {
                alojamiento: [
                    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop"
                ],
                pasadia: [
                    "https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=1200&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1200&auto=format&fit=crop"
                ],
                deportes: [
                    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1200&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop"
                ],
                paquetes: [
                    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=1200&auto=format&fit=crop"
                ]
            };

            const imgs = categoryImages[product.category] || categoryImages.pasadia;

            steps = features.slice(0, 4).map((feat, idx) => {
                const stepNum = String(idx + 1).padStart(2, '0');
                return {
                    step: stepNum,
                    time: `Etapa ${idx + 1} • Tiempo Flexible`,
                    tag: "Actividad Destacada",
                    title: `Paso ${stepNum}: ${feat}`,
                    description: `Disfruta plenamente de ${feat.toLowerCase()} con la máxima seguridad, comodidad y acompañamiento que solo Conexión Eco Calima ofrece.`,
                    highlights: [feat, "Atención Personalizada", "Seguridad Garantizada"],
                    image: product.gallery && product.gallery[idx] ? product.gallery[idx] : (imgs[idx % imgs.length] || product.image),
                    subImage: product.gallery && product.gallery[(idx + 1) % product.gallery.length] ? product.gallery[(idx + 1) % product.gallery.length] : (imgs[(idx + 1) % imgs.length] || product.image),
                    badge: "Experiencia Incluida"
                };
            });
        }

        const REFERENCE_BREAKFAST_IMAGES = [
            'img_1788288691_4279.webp',
            'img_1788288747_4918.webp',
            'img_1788288763_7446.webp',
            'img_1788312641_1087.webp',
            'img_1788312855_3882.webp',
            'img_1788288686_1962.webp',
            'img_1788312810_6877.webp',
            'img_1788312958_8319.webp',
            'img_1788528644_6067.webp',
            'img_1788528971_3388.webp',
            'img_1788312921_7141.webp',
            'img_1788287751_1859.webp',
            'img_1788287751_5857.webp',
            'img_1788287751_2219.webp',
            'img_1788287751_4894.jpg',
            'img_1788528616_3400.webp',
            'img_1788528955_4023.webp',
            'img_1788529797_6760.webp',
            'img_1788530608_4840.webp',
            'img_1787589893_4303.webp',
            'img_1788279388_1705.webp',
            'img_1788279928_4863.webp'
        ];
        const isReferenceBreakfastImage = (imgUrl) => {
            if (!imgUrl) return false;
            return REFERENCE_BREAKFAST_IMAGES.some(name => String(imgUrl).includes(name));
        };

        const carouselEl = document.getElementById('stories-carousel');
        const timelineGridEl = document.getElementById('booking-page-timeline-grid');

        if (carouselEl) {
            // Renderizar Pestañas Interactivas Superiores de Pasos
            const stepTabsEl = document.getElementById('journey-step-tabs');
            if (stepTabsEl) {
                stepTabsEl.innerHTML = steps.map((s, i) => {
                    const shortTitle = s.title.replace(/^(Paso\s*\d+:|\d+\s*•)\s*/i, '').split(' ')[0] || s.tag || `Actividad ${i + 1}`;
                    return `
                            <button class="journey-tab-btn ${i === 0 ? 'active' : ''}" data-tab="${i}">
                                <span class="tab-num">${s.step}</span>
                                <span class="tab-name">${shortTitle}</span>
                            </button>
                        `;
                }).join('');
            }

            // Renderizar Barra de Progreso por Segmentos
            const progressBarEl = document.getElementById('stories-progress-bar');
            if (progressBarEl) {
                progressBarEl.innerHTML = steps.map((_, i) => `
                        <div class="story-progress-segment ${i === 0 ? 'active' : ''}" data-segment="${i}">
                            <div class="fill"></div>
                        </div>
                    `).join('');
            }

            // Renderizar Puntos (Dots)
            const dotsEl = document.getElementById('stories-dots');
            if (dotsEl) {
                dotsEl.innerHTML = steps.map((_, i) => `
                        <button class="story-dot ${i === 0 ? 'active' : ''}" data-dot="${i}" aria-label="Actividad ${i + 1}"></button>
                    `).join('');
            }

            // Renderizar Diapositivas Holográficas tipo Cyber-Lux Expedition HUD
            carouselEl.innerHTML = steps.map((s, idx) => {
                const highlightsHtml = (s.highlights || []).map(h => `
                        <span class="story-highlight">
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                            ${h}
                        </span>
                    `).join('');

                const titleText = s.title.replace(/^(Paso\s*\d+:|\d+\s*•)\s*/i, '');
                const isLast = idx === steps.length - 1;

                return `
                        <div class="story-slide ${idx === 0 ? 'active' : ''}" data-slide="${idx}">
                            <img class="story-slide-bg" src="${s.image}" alt="${s.title}" loading="lazy">
                            ${isReferenceBreakfastImage(s.image) ? '<span class="story-ref-badge">Imagen de referencia</span>' : ''}
                            <div class="story-hud-top">
                                <span class="story-badge-pulse">
                                    <span class="pulse-dot"></span>
                                    EXPEDICIÓN • ${s.step}/${String(steps.length).padStart(2, '0')}
                                </span>
                            </div>
                            <div class="story-content-card">
                                <div class="story-meta">
                                    <span class="story-time">${s.time}</span>
                                    <span class="story-tag">${getTagIconSvg(s.tag)} ${s.tag}</span>
                                </div>
                                <h4 class="story-title"><span class="story-num-chip">${s.step}</span> ${titleText}</h4>
                                <p class="story-description">${s.description}</p>
                                <div class="story-highlights">
                                    ${highlightsHtml}
                                </div>
                                <div class="story-card-footer">
                                    <button class="story-next-step-btn" data-next="${isLast ? 0 : idx + 1}">
                                        ${isLast ? 'Reiniciar Recorrido' : 'Siguiente Actividad'}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
            }).join('');

            // Control del Carousel y Autoplay
            let currentSlide = 0;
            const totalSlides = steps.length;
            let autoPlayTimer = null;
            let isPlaying = false;

            const goToSlide = (index) => {
                if (index < 0) index = 0;
                if (index >= totalSlides) index = totalSlides - 1;
                currentSlide = index;

                const slides = carouselEl.querySelectorAll('.story-slide');
                slides.forEach((slide, i) => {
                    slide.classList.toggle('active', i === currentSlide);
                });

                const targetSlide = slides[currentSlide];
                if (targetSlide) {
                    carouselEl.scrollTo({
                        left: targetSlide.offsetLeft - (carouselEl.offsetWidth - targetSlide.offsetWidth) / 2,
                        behavior: 'smooth'
                    });
                }

                const segments = progressBarEl ? progressBarEl.querySelectorAll('.story-progress-segment') : [];
                segments.forEach((seg, i) => seg.classList.toggle('active', i <= currentSlide));

                const dots = dotsEl ? dotsEl.querySelectorAll('.story-dot') : [];
                dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));

                const tabs = stepTabsEl ? stepTabsEl.querySelectorAll('.journey-tab-btn') : [];
                tabs.forEach((tab, i) => tab.classList.toggle('active', i === currentSlide));
            };

            // Click en Pestañas Superiores
            if (stepTabsEl) {
                stepTabsEl.onclick = (e) => {
                    const btn = e.target.closest('.journey-tab-btn');
                    if (btn) {
                        const idx = parseInt(btn.dataset.tab);
                        if (!isNaN(idx)) goToSlide(idx);
                    }
                };
            }

            // Click en Siguiente Paso dentro de la Card
            carouselEl.onclick = (e) => {
                const btn = e.target.closest('.story-next-step-btn');
                if (btn) {
                    const idx = parseInt(btn.dataset.next);
                    if (!isNaN(idx)) goToSlide(idx);
                }
            };

            const prevBtn = document.getElementById('story-prev');
            const nextBtn = document.getElementById('story-next');
            if (prevBtn) prevBtn.onclick = () => goToSlide(currentSlide - 1);
            if (nextBtn) nextBtn.onclick = () => goToSlide(currentSlide + 1);

            if (dotsEl) {
                dotsEl.onclick = (e) => {
                    const btn = e.target.closest('.story-dot');
                    if (btn) {
                        const idx = parseInt(btn.dataset.dot);
                        if (!isNaN(idx)) goToSlide(idx);
                    }
                };
            }

            const autoPlayBtn = document.getElementById('journey-autoplay-btn');
            if (autoPlayBtn) {
                autoPlayBtn.onclick = () => {
                    if (isPlaying) {
                        clearInterval(autoPlayTimer);
                        isPlaying = false;
                        autoPlayBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg> Ver recorrido completo`;
                    } else {
                        isPlaying = true;
                        autoPlayBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg> Pausar recorrido`;
                        autoPlayTimer = setInterval(() => {
                            if (currentSlide < totalSlides - 1) {
                                goToSlide(currentSlide + 1);
                            } else {
                                goToSlide(0);
                            }
                        }, 4500);
                    }
                };
            }

            carouselEl.onscroll = () => {
                const slideWidth = carouselEl.offsetWidth;
                if (slideWidth > 0) {
                    const newIndex = Math.round(carouselEl.scrollLeft / slideWidth);
                    if (newIndex !== currentSlide && newIndex >= 0 && newIndex < totalSlides) {
                        currentSlide = newIndex;
                        const segments = progressBarEl ? progressBarEl.querySelectorAll('.story-progress-segment') : [];
                        segments.forEach((seg, i) => seg.classList.toggle('active', i <= currentSlide));
                        const dots = dotsEl ? dotsEl.querySelectorAll('.story-dot') : [];
                        dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
                        const tabs = stepTabsEl ? stepTabsEl.querySelectorAll('.journey-tab-btn') : [];
                        tabs.forEach((tab, i) => tab.classList.toggle('active', i === currentSlide));
                    }
                }
            };
        }

        if (timelineGridEl) {
            // UI/UX PRO MAX - MOTOR INTELIGENTE DE ITINERARIO DE LUJO

            // 1. Identificar Días únicos para la barra de navegación por pestañas
            const daysMap = {};
            steps.forEach((s) => {
                const stepDay = s.day || (s.time && s.time.includes('Día') ? s.time.split('•')[0].trim() : 'Día 1');
                if (!daysMap[stepDay]) {
                    daysMap[stepDay] = {
                        id: stepDay,
                        name: stepDay,
                        theme: s.dayTheme || '',
                        sub: s.daySub || '',
                        count: 0
                    };
                }
                daysMap[stepDay].count++;
            });

            const daysList = Object.values(daysMap);
            const hasMultipleDays = daysList.length > 1;

            // 2. Helpers inteligentes de clasificación y contenido
            const isTransitStep = (title, tag) => {
                const t = ((title || '') + ' ' + (tag || '')).toLowerCase();
                // Las caminatas y senderos son actividades activas a pie, NO traslados en vehículo
                if (t.includes('camina') || t.includes('senderismo') || t.includes('trekking') || t.includes('caminata')) {
                    return false;
                }
                return t.includes('traslado hacia') ||
                    t.includes('traslado al') ||
                    t.includes('traslado a ') ||
                    t.includes('transporte terrestre') ||
                    t.includes('desplazamiento en vehículo') ||
                    t.includes('salida hacia');
            };

            const getInspiringActivityTitle = (title) => {
                const t = (title || '').toLowerCase();
                if (t.includes('registro') && (t.includes('bienvenida') || t.includes('oficial'))) {
                    return 'Recepción con Café Calimeño & Bienvenida';
                }
                if (t.includes('check in') || t.includes('check-in')) {
                    return 'Llegada a tu Refugio Campestre Privado';
                }
                if (t.includes('museo') && (t.includes('arqueol') || t.includes('calima'))) {
                    return 'Viaje en el Tiempo: Enigma & Oro de la Cultura Calima';
                }
                if (t.includes('parque de la guadua') || (t.includes('guadua') && t.includes('mirador'))) {
                    return 'Mirador Panorámico entre Guaduales Nativos';
                }
                if (t.includes('pontón') || t.includes('ponton') || (t.includes('lago') && t.includes('paseo'))) {
                    return 'Navegación Panorámica 360° por el Lago Calima';
                }
                if (t.includes('shinrin') || t.includes('baño de bosque')) {
                    return 'Shinrin-Yoku: Baño de Bosque & Conexión Sensorial';
                }
                if (t.includes('cascada') || t.includes('caimo') || t.includes('encanto')) {
                    return 'Pozas Cristalinas & Hidromasaje Natural en Cascadas';
                }
                if (t.includes('camina') && t.includes('retorno')) {
                    return 'Sendero de Retorno entre Bosque Nativo';
                }
                return title;
            };

            const getItineraryCategoryMeta = (title, tag) => {
                const t = ((title || '') + ' ' + (tag || '')).toLowerCase();
                if (t.includes('check in') || t.includes('check-in') || t.includes('refugio') || t.includes('hotel') || t.includes('habitación')) {
                    return {
                        category: 'stay',
                        label: 'Refugio & Confort',
                        color: '#dfa135',
                        bgColor: 'rgba(223, 161, 53, 0.12)',
                        borderColor: 'rgba(223, 161, 53, 0.35)',
                        icon: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`
                    };
                }
                if (t.includes('bienvenida') || t.includes('recepción') || t.includes('registro')) {
                    return {
                        category: 'welcome',
                        label: 'Acogida & Café de Origen',
                        color: '#34d399',
                        bgColor: 'rgba(52, 211, 153, 0.12)',
                        borderColor: 'rgba(52, 211, 153, 0.3)',
                        icon: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`
                    };
                }
                if (t.includes('desayuno') || t.includes('almuerzo') || t.includes('cena') || t.includes('refrigerio') || t.includes('café') || t.includes('comida') || t.includes('gastronom')) {
                    return {
                        category: 'gastro',
                        label: 'Gastronomía Tradicional',
                        color: '#fbbf24',
                        bgColor: 'rgba(251, 191, 36, 0.12)',
                        borderColor: 'rgba(251, 191, 36, 0.3)',
                        icon: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`
                    };
                }
                if (t.includes('pontón') || t.includes('ponton') || t.includes('lancha') || t.includes('lago') || t.includes('muelle') || t.includes('acuátic') || t.includes('kitesurf') || t.includes('windsurf') || t.includes('kayak') || t.includes('paddle') || t.includes('embarca')) {
                    return {
                        category: 'nautical',
                        label: 'Aventura Náutica',
                        color: '#38bdf8',
                        bgColor: 'rgba(56, 189, 248, 0.12)',
                        borderColor: 'rgba(56, 189, 248, 0.3)',
                        icon: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20"/><path d="M20 12l-2-5H6L4 12"/><path d="M4 12c2 4 6 4 8 0 2 4 6 4 8 0"/><circle cx="12" cy="7" r="1.5"/></svg>`
                    };
                }
                if (t.includes('museo') || t.includes('arqueol') || t.includes('pueblo') || t.includes('cultura') || t.includes('historia') || t.includes('ancestral') || t.includes('patrimonio') || t.includes('artesan')) {
                    return {
                        category: 'culture',
                        label: 'Cultura & Patrimonio',
                        color: '#c084fc',
                        bgColor: 'rgba(192, 132, 252, 0.12)',
                        borderColor: 'rgba(192, 132, 252, 0.3)',
                        icon: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`
                    };
                }
                if (t.includes('shinrin') || t.includes('bosque') || t.includes('wellness') || t.includes('medita') || t.includes('relaj') || t.includes('spa') || t.includes('jacuzzi') || t.includes('respir') || t.includes('conexión')) {
                    return {
                        category: 'wellness',
                        label: 'Eco-Wellness & Naturaleza',
                        color: '#34d399',
                        bgColor: 'rgba(52, 211, 153, 0.12)',
                        borderColor: 'rgba(52, 211, 153, 0.3)',
                        icon: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.2A7 7 0 0 1 11 20z"/><path d="m5 19 6-6"/></svg>`
                    };
                }
                if (t.includes('cascada') || t.includes('charco') || t.includes('río') || t.includes('rio') || t.includes('sender') || t.includes('caminata') || t.includes('trekking') || t.includes('aventura')) {
                    return {
                        category: 'adventure',
                        label: 'Ecoturismo & Cascadas',
                        color: '#10b981',
                        bgColor: 'rgba(16, 185, 129, 0.12)',
                        borderColor: 'rgba(16, 185, 129, 0.3)',
                        icon: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
                    };
                }
                if (t.includes('mirador') || t.includes('atardecer') || t.includes('foto') || t.includes('paisaje') || t.includes('vista') || t.includes('panorámic') || t.includes('castillo')) {
                    return {
                        category: 'scenic',
                        label: 'Mirador & Panorámica',
                        color: '#dfa135',
                        bgColor: 'rgba(223, 161, 53, 0.14)',
                        borderColor: 'rgba(223, 161, 53, 0.35)',
                        icon: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>`
                    };
                }
                return {
                    category: 'general',
                    label: tag || 'Experiencia Incluida',
                    color: '#34d399',
                    bgColor: 'rgba(52, 211, 153, 0.1)',
                    borderColor: 'rgba(52, 211, 153, 0.25)',
                    icon: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="12 8 8 12 12 16 16 12 12 8"/></svg>`
                };
            };

            const getEnrichedActivityCopy = (title, existingDesc) => {
                const t = (title || '').toLowerCase();

                if (t.includes('registro') || (t.includes('bienvenida') && !t.includes('cena'))) {
                    return 'Te recibimos en Calima con un café especial de la cordillera recién colado y tu kit de viajero. Desde este instante, tu única tarea es relajarte mientras nuestro equipo local se encarga de cada detalle.';
                }
                if (t.includes('check in') || t.includes('check-in') || (t.includes('hotel') && t.includes('partir'))) {
                    return 'Instálate en tu habitación o cabaña campestre privada, un espacio íntimo pensado para el descanso reparador con vistas a la naturaleza, aire puro y total privacidad antes de iniciar la expedición.';
                }
                if (t.includes('desayuno')) {
                    return 'Inicia la mañana con un tradicional desayuno campestre vallecaucano: café de altura recién colado, arepa tradicional, huevos al gusto y queso fresco para comenzar la jornada con la mejor energía.';
                }
                if (t.includes('pueblo mágico') || (t.includes('recorrido') && t.includes('pueblo'))) {
                    return 'Paseo guiado por el colorido casco urbano de Calima Darién: arquitectura colonial, parques floridos, calles emblemáticas y el ambiente acogedor de la cultura local.';
                }
                if (t.includes('museo') || t.includes('arqueol')) {
                    return 'Déjate maravillar por una de las orfebrerías prehispánicas más sofisticadas y enigmáticas de América. Recorre jardines milenarios de la mano de un guía arqueológico local.';
                }
                if (t.includes('parque de la guadua') || t.includes('guadua')) {
                    return 'Recorrido bajo la sombra de imponentes guaduales nativos con mirador ecológico. Brisa fresca, avistamiento de aves y una panorámica privilegiada del valle.';
                }
                if (t.includes('almuerzo')) {
                    return 'Deleita tu paladar con la gastronomía típica de la región (sancocho de leña o trucha fresca del lago), preparado artesanalmente con ingredientes frescos de la huerta local.';
                }
                if (t.includes('pontón') || t.includes('ponton') || t.includes('lancha') || (t.includes('paseo') && t.includes('lago'))) {
                    return 'Navegación panorámica sobre el espejo de agua del Lago Calima en pontón moderno con chaleco salvavidas. Vistas 360° de la cordillera y paradas fotográficas memorables.';
                }
                if (t.includes('libre') || t.includes('esparcimiento')) {
                    return 'Tiempo libre para desconectar a tu propio ritmo: caminar a orillas del embalse, tomar fotografías, descansar en las zonas verdes o disfrutar de la brisa calimeña.';
                }
                if (t.includes('mirador el castillo') || (t.includes('mirador') && t.includes('castillo'))) {
                    return 'Visita al icónico mirador en altura con una vista espectacular del Lago Calima y la cordillera occidental, ideal para fotografías panorámicas al atardecer.';
                }
                if (t.includes('indicaciones') || t.includes('estiramiento')) {
                    return 'Recepción con el equipo de intérpretes locales nativos: recomendaciones técnicas de seguridad, calentamiento articular biomecánico y preparación para el sendero.';
                }
                if (t.includes('caminata hacia rio') || t.includes('rio calima')) {
                    return 'Sendero natural en descenso hacia el cañón del Río Calima, rodeados de vegetación nativa, aire puro de montaña y el murmullo de aguas vivas.';
                }
                if (t.includes('shinrin') || t.includes('baño de bosque')) {
                    return 'Práctica consciente de Shinrin-Yoku entre árboles nativos. Una inmersión sensorial guiada para respirar fitoncidas, reducir el cortisol y armonizar mente y cuerpo.';
                }
                if (t.includes('cascada') || t.includes('caimo') || t.includes('encanto')) {
                    return 'Llegada a las majestuosas cascadas naturales y pozetas cristalinas. Tiempo para hidromasaje natural, baño revitalizante en aguas de vertiente y conexión plena con la naturaleza.';
                }
                if (t.includes('refrigerio')) {
                    return 'Pausa para hidratación y degustación de productos campesinos típicos y frutas de temporada para recargar energías en plena naturaleza.';
                }
                if (t.includes('hotel') || t.includes('check-in') || t.includes('check in')) {
                    return 'Instálate en tu habitación campestre privada para un descanso reparador con comodidades campestres, brisa fresca y relajación total tras la jornada.';
                }

                const isRobotic = !existingDesc ||
                    existingDesc.includes('Actividad guiada con logística y acompañamiento profesional') ||
                    existingDesc.startsWith('Disfruta de ');

                if (!isRobotic && existingDesc && existingDesc.length > 35) {
                    return existingDesc;
                }
                return 'Experiencia vivencial guiada para disfrutar de los paisajes y atractivos más destacados de la región con asistencia profesional continua.';
            };

            const getHighlightIconSvg = (label) => {
                const l = (label || '').toLowerCase();
                // Café / Bebidas
                if (l.includes('café') || l.includes('bebida') || l.includes('origen')) {
                    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`;
                }
                // Gastronomía / Almuerzo / Cena / Huerta
                if (l.includes('gastronom') || l.includes('almuerzo') || l.includes('cena') || l.includes('huerta') || l.includes('desayuno')) {
                    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`;
                }
                // Cobertura Médica / Seguro / Asistencia
                if (l.includes('médic') || l.includes('seguro') || l.includes('cobertura') || l.includes('asistencia') || l.includes('protección')) {
                    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
                }
                // Kit / Credenciales / Entradas
                if (l.includes('kit') || l.includes('credencial') || l.includes('entrada') || l.includes('ticket')) {
                    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="14" x="3" y="5" rx="2"/><path d="M7 15h4M15 15h2M7 11h2M13 11h4"/></svg>`;
                }
                // Museo / Cultura / Arqueología / Precolombino
                if (l.includes('museo') || l.includes('arqueol') || l.includes('orfebrer') || l.includes('precolombin') || l.includes('cultura')) {
                    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`;
                }
                // Fotografía / Panorámicas / Mirador
                if (l.includes('foto') || l.includes('panorámic') || l.includes('cámara') || l.includes('mirador')) {
                    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`;
                }
                // Náutico / Lago / Navegación / Chaleco / Pontón
                if (l.includes('náutic') || l.includes('chaleco') || l.includes('lago') || l.includes('navega') || l.includes('pontón') || l.includes('lancha')) {
                    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/></svg>`;
                }
                // Bosque / Naturaleza / Sendero / Guadua / Baño de Bosque
                if (l.includes('bosque') || l.includes('sendero') || l.includes('guadua') || l.includes('árbol') || l.includes('natural')) {
                    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.2A7 7 0 0 1 11 20z"/><path d="m5 19 6-6"/></svg>`;
                }
                // Aves / Fauna / Avistamiento
                if (l.includes('ave') || l.includes('avistamiento') || l.includes('fauna')) {
                    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>`;
                }
                // Pozas / Aguas / Cascadas / Vertiente
                if (l.includes('poza') || l.includes('agua') || l.includes('cascada') || l.includes('vertiente') || l.includes('hidromasaje')) {
                    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`;
                }
                // Refugio / Habitación / Cabaña
                if (l.includes('refugio') || l.includes('habitación') || l.includes('cabaña') || l.includes('alojamiento') || l.includes('cama')) {
                    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`;
                }
                // Check-in VIP / Llave
                if (l.includes('check-in') || l.includes('check in') || l.includes('llave') || l.includes('vip')) {
                    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 2-2 2m-6 6 7-7a2.8 2.8 0 0 0-4-4l-7 7m0 0a5 5 0 1 0 7 7l4-4"/></svg>`;
                }
                // Armonía / Desconexión / Respiración / Consciencia
                if (l.includes('armon') || l.includes('desconexi') || l.includes('respiraci') || l.includes('conscien')) {
                    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
                }
                // Default: Checkmark estilizado
                return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
            };

            const getExperientialHighlights = (title, tag) => {
                const t = ((title || '') + ' ' + (tag || '')).toLowerCase();
                if (t.includes('registro') || t.includes('bienvenida') || t.includes('recepción')) {
                    return ['Café Especial de Bienvenida', 'Kit de Viaje & Credenciales', 'Cobertura Médica Activada'];
                }
                if (t.includes('check in') || t.includes('check-in') || t.includes('refugio') || t.includes('hotel') || t.includes('habitación') || t.includes('alojamiento')) {
                    return ['Entorno Natural Silencioso', 'Cabaña o Habitación Privada', 'Check-in VIP Ágil'];
                }
                if (t.includes('museo') || t.includes('arqueol')) {
                    return ['Orfebrería Precolombina', 'Entrada & Guía Arqueológico', 'Jardines de Esculturas'];
                }
                if (t.includes('parque de la guadua') || (t.includes('mirador') && !t.includes('castillo'))) {
                    return ['Panorámica 360° del Valle', 'Sendero de Guaduales Nativos', 'Avistamiento de Aves'];
                }
                if (t.includes('kayak') || t.includes('pontón') || t.includes('ponton') || t.includes('lancha') || t.includes('lago')) {
                    return ['Equipo Náutico & Chaleco', 'Navegación Lago Calima', 'Fotos Panorámicas'];
                }
                if (t.includes('shinrin') || t.includes('baño de bosque')) {
                    return ['Baño de Bosque Guiado', 'Armonía & Desconexión', 'Respiración Consciente'];
                }
                if (t.includes('cascada') || t.includes('caimo') || t.includes('encanto')) {
                    return ['Hidromasaje Natural en Pozas', 'Aguas Vivas de Vertiente', 'Sendero Ecoturístico'];
                }
                if (t.includes('desayuno') || t.includes('almuerzo') || t.includes('cena')) {
                    return ['Gastronomía Tradicional', 'Ingredientes Frescos de Huerta', 'Café de Origen'];
                }
                return ['intérprete local nativo', 'Acompañamiento Calificado'];
            };

            // 3. Generar HTML del Itinerario
            let lastTimelineDay = '';
            let timelineHtml = '';

            // Barra Superior de Pestañas por Día si hay más de 1 día
            if (hasMultipleDays) {
                timelineHtml += `
                        <div class="itinerary-nav-header">
                            <div class="itinerary-nav-title-wrap">
                                <span class="itinerary-nav-badge">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                                    Cronograma Detallado
                                </span>
                                <h4 class="itinerary-nav-title">Itinerario de la Travesía (${steps.length} actividades)</h4>
                            </div>
                            <div class="itinerary-day-tabs" id="itinerary-day-filter-tabs">
                                <button type="button" class="itinerary-day-tab-btn active" data-filter="all">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="12 8 8 12 12 16 16 12 12 8"/></svg>
                                    <span>Todo el Recorrido</span>
                                    <span class="tab-count-chip">${steps.length}</span>
                                </button>
                                ${daysList.map(d => `
                                    <button type="button" class="itinerary-day-tab-btn" data-filter="${d.id}">
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.2A7 7 0 0 1 11 20z"/><path d="m5 19 6-6"/></svg>
                                        <span>${d.name}</span>
                                        <span class="tab-count-chip">${d.count}</span>
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `;
            }

            steps.forEach((s) => {
                const stepDay = s.day || (s.time && s.time.includes('Día') ? s.time.split('•')[0].trim() : 'Día 1');

                // Separador de Día
                if (stepDay && stepDay !== lastTimelineDay) {
                    lastTimelineDay = stepDay;
                    timelineHtml += `
                            <div class="timeline-day-header" data-day="${stepDay}">
                                <div class="day-header-left">
                                    <span class="day-icon-circle">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.2A7 7 0 0 1 11 20z"/><path d="m5 19 6-6"/></svg>
                                    </span>
                                    <div>
                                        <strong class="day-header-title">${stepDay} ${s.dayTheme ? '· ' + s.dayTheme : ''}</strong>
                                        ${s.daySub ? `<p class="day-header-sub">${s.daySub}</p>` : ''}
                                    </div>
                                </div>
                                <span class="day-badge-chip">Jornada ${stepDay}</span>
                            </div>
                        `;
                }

                const rawTitle = s.title.replace(/^(Paso\s*\d+:|\d+\s*•)\s*/i, '').trim();
                const cleanTitle = getInspiringActivityTitle(rawTitle);
                const isTransit = isTransitStep(cleanTitle, s.tag);
                const catMeta = getItineraryCategoryMeta(cleanTitle, s.tag);
                const enrichedDesc = getEnrichedActivityCopy(cleanTitle, s.description);

                // Limpieza de horarios anómalos y prefijos redundantes de día
                let displayTime = (s.time || '').trim();
                displayTime = displayTime.replace(/^D[íi]a\s*\d+\s*[•·-]\s*/i, '').trim();
                if (/0?2:00\s*AM/i.test(displayTime)) {
                    displayTime = '01:00 PM – 02:00 PM';
                }
                displayTime = displayTime.replace(/\s*-\s*/g, ' – ');

                if (isTransit) {
                    timelineHtml += `
                            <div class="timeline-step-transit" data-step="${s.step}" data-day="${stepDay}">
                                <div class="step-spine-track">
                                    <span class="step-spine-node is-transit" title="Trayecto incluido">
                                        <svg class="transit-vehicle-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C2.1 10.9 2 11.2 2 11.5V16c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>
                                    </span>
                                </div>
                                <div class="transit-body-row">
                                    <div class="transit-info-col">
                                        <div class="transit-meta-line">
                                            <span class="transit-tag-label">Conexión de Ruta</span>
                                            <span class="transit-meta-dot">·</span>
                                            <span class="transit-sub-label">Vehículo Privado</span>
                                        </div>
                                        <span class="transit-title-text">${cleanTitle}</span>
                                    </div>
                                    <span class="transit-status-badge">
                                        <span class="transit-ping-dot">
                                            <span class="ping-circle"></span>
                                            <span class="ping-wave"></span>
                                        </span>
                                        Transporte incluido
                                    </span>
                                </div>
                            </div>
                        `;
                } else {
                    // Tarjeta Principal de Experiencia Enriquecida en el Eje de Ruta
                    const dbHighlights = Array.isArray(s.highlights) && s.highlights.length > 0 ? s.highlights : [];
                    const isGenericHighlights = dbHighlights.length === 0 || dbHighlights.every(h => /gu[ií]a|acompañamiento|calificado|certificado/i.test(h));
                    const rawHighlights = isGenericHighlights ? getExperientialHighlights(cleanTitle, s.tag) : dbHighlights.slice(0, 3);

                    // Filtrar para no repetir la categoría que ya aparece en la fila superior
                    const highlights = rawHighlights.filter(h => h.trim().toLowerCase() !== catMeta.label.trim().toLowerCase());

                    const highlightsHtml = highlights.map(h => {
                        // Sanitizar cualquier emoji residual que pudiera provenir de la base de datos
                        const cleanLabel = h.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F000}-\u{1F02F}\u{1F0A0}-\u{1F0FF}]/gu, '').trim();
                        const iconSvg = getHighlightIconSvg(cleanLabel);
                        return `
                                <span class="step-highlight-tag">
                                    ${iconSvg}
                                    <span>${cleanLabel}</span>
                                </span>
                            `;
                    }).join('');

                    const isHero = /museo|pont[oó]n|baño de bosque|shinrin|cascada|refugio|caf[eé]|bienvenida/i.test(cleanTitle);

                    timelineHtml += `
                            <div class="timeline-step-item" data-step="${s.step}" data-day="${stepDay}">
                                <div class="step-spine-track">
                                    <span class="step-spine-node ${isHero ? 'is-hero' : ''}">
                                        ${String(s.step).padStart(2, '0')}
                                    </span>
                                </div>
                                <div class="step-body-col">
                                    <div class="step-meta-row">
                                        <span class="step-editorial-milestone">Parada ${String(s.step).padStart(2, '0')}</span>
                                        <span class="step-meta-dot">·</span>
                                        <span class="step-editorial-time">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                            ${displayTime}
                                        </span>
                                        <span class="step-meta-dot">·</span>
                                        <span class="step-editorial-category" style="color: ${catMeta.color};">
                                            ${catMeta.icon}
                                            <span>${catMeta.label}</span>
                                        </span>
                                        ${isHero ? `
                                            <span class="step-hero-badge">
                                                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                                                <span>Imperdible</span>
                                            </span>
                                        ` : ''}
                                    </div>
                                    <div class="step-main-row">
                                        <div class="step-info-col">
                                            <h4 class="step-heading">${cleanTitle}</h4>
                                            <p class="step-description">${enrichedDesc}</p>
                                            ${highlightsHtml ? `<div class="step-highlights-list">${highlightsHtml}</div>` : ''}
                                        </div>
                                        <div class="step-media-col" onclick="if(window.openGalleryAtImage) window.openGalleryAtImage('${s.image}')">
                                            <img class="step-media-img" src="${s.image}" alt="${cleanTitle}" loading="lazy">
                                            ${isReferenceBreakfastImage(s.image) ? '<span class="step-ref-badge">Imagen de referencia</span>' : ''}
                                            <div class="step-media-overlay">
                                                <span class="step-media-badge">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                                                    Ampliar foto
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `;
                }
            });

            timelineGridEl.innerHTML = timelineHtml;

            // 4. Conectar Eventos de Filtro de Días
            const dayFilterTabs = document.getElementById('itinerary-day-filter-tabs');
            if (dayFilterTabs) {
                const tabBtns = dayFilterTabs.querySelectorAll('.itinerary-day-tab-btn');
                tabBtns.forEach(btn => {
                    btn.addEventListener('click', () => {
                        tabBtns.forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                        const filter = btn.dataset.filter;

                        const allItems = timelineGridEl.querySelectorAll('.timeline-day-header, .timeline-step-item, .timeline-step-transit');
                        allItems.forEach(item => {
                            const itemDay = item.dataset.day || '';
                            if (filter === 'all' || itemDay === filter || (filter === 'Día 1' && itemDay.includes('Día 1')) || (filter === 'Día 2' && itemDay.includes('Día 2'))) {
                                item.style.display = '';
                                item.classList.add('revealed');
                            } else {
                                item.style.display = 'none';
                            }
                        });
                    });
                });
            }

            // Renderizar nodos de progreso
            const progressNodesContainer = document.getElementById('timeline-progress-nodes');
            if (progressNodesContainer) {
                progressNodesContainer.innerHTML = steps.map((_, i) =>
                    `<div class="progress-node" data-node-index="${i}"></div>`
                ).join('');
            }

            // Scroll Reveal con Intersection Observer + stagger
            const stepItems = timelineGridEl.querySelectorAll('.timeline-step-item');
            const progressNodes = progressNodesContainer ? progressNodesContainer.querySelectorAll('.progress-node') : [];
            const totalSteps = stepItems.length;

            if (stepItems.length > 0 && ('IntersectionObserver' in window)) {
                const observer = new IntersectionObserver((entries) => {
                    let maxVisible = -1;
                    entries.forEach(entry => {
                        const idx = parseInt(entry.target.dataset.step) - 1;
                        if (entry.isIntersecting) {
                            entry.target.classList.add('revealed');
                            // Stagger highlights
                            const tags = entry.target.querySelectorAll('.step-highlight-tag');
                            tags.forEach((tag, i) => {
                                tag.style.transitionDelay = `${i * 80}ms`;
                            });
                            if (idx > maxVisible) maxVisible = idx;
                        }
                    });
                    // Actualizar progreso
                    if (maxVisible >= 0 && progressNodes.length > 0) {
                        const fillPct = ((maxVisible + 1) / totalSteps) * 100;
                        const fillEl = document.getElementById('timeline-progress-fill');
                        if (fillEl) fillEl.style.height = `${fillPct}%`;
                        progressNodes.forEach((node, i) => {
                            node.classList.toggle('done', i <= maxVisible);
                            node.classList.toggle('active', i === maxVisible);
                        });
                    }
                }, {
                    threshold: 0.25,
                    rootMargin: '0px 0px -60px 0px'
                });

                stepItems.forEach(item => observer.observe(item));

                // Revelar primer paso inmediatamente si está visible
                setTimeout(() => {
                    const first = stepItems[0];
                    if (first && first.getBoundingClientRect().top < window.innerHeight) {
                        first.classList.add('revealed');
                        if (progressNodes[0]) {
                            progressNodes[0].classList.add('active');
                            progressNodes[0].classList.add('done');
                        }
                        const fillEl = document.getElementById('timeline-progress-fill');
                        if (fillEl) fillEl.style.height = `${(1 / totalSteps) * 100}%`;
                    }
                }, 300);
            } else {
                // Fallback: mostrar todos si no hay IO
                stepItems.forEach(item => item.classList.add('revealed'));
            }
        }
    }

    // Renderizar comodidades
    const amenitiesGrid = document.getElementById('booking-page-amenities-grid');
    const accItemAmenities = document.getElementById('acc-item-amenities') || (amenitiesGrid ? amenitiesGrid.closest('.accordion-item') : null);
    const hasFeatures = product.features && Array.isArray(product.features) && product.features.length > 0;

    if (accItemAmenities) {
        accItemAmenities.style.display = hasFeatures ? '' : 'none';
    }
    const navAmenitiesLink = document.getElementById('nav-link-amenities');
    if (navAmenitiesLink) {
        navAmenitiesLink.style.display = hasFeatures ? '' : 'none';
    }

    if (amenitiesGrid) {
        if (hasFeatures) {
            const amenityIconMap = {
                "Vista al Lago": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
                "Jacuzzi Privado": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2v6"/><path d="M21 16v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/></svg>`,
                "Malla Catamarán": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M9 3v18"/><path d="M15 3v18"/><path d="M3 9h18"/><path d="M3 15h18"/></svg>`,
                "Desayuno Incluido": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
                "Wifi Premium": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.94 0"/><circle cx="12" cy="20" r="1"/></svg>`,
                "Fogata": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
                "Piscina Climatizada": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6h20"/><path d="M22 6c0 4.418-4 8-10 8S2 10.418 2 6"/><path d="M2 18h20"/><path d="M22 18c0 2.209-4 4-10 4s-10-1.791-10-4"/></svg>`,
                "Zonas Verdes": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 22h20L12 2z"/></svg>`,
                "Restaurante": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
                "Parqueadero": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>`,
                "Sendero Ecológico": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 22H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2z"/></svg>`,
                "Cocina Equipada": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
                "Asador BBQ": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/></svg>`,
                "Piscina Privada": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6h20"/><path d="M22 6c0 4.418-4 8-10 8S2 10.418 2 6"/></svg>`,
                "Admite Mascotas": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/></svg>`,
                "default": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`
            };

            let amenitiesHtml = '';
            product.features.forEach(f => {
                const icon = amenityIconMap[f] || amenityIconMap.default;
                amenitiesHtml += `
                        <div class="amenity-item" style="display: flex; align-items: center; gap: 12px; color: var(--text-dark); font-size: 0.95rem; padding: 6px 0;">
                            <span class="amenity-icon" style="color: var(--accent-gold); display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px;">${icon}</span>
                            <span>${f}</span>
                        </div>
                    `;
            });
            amenitiesGrid.innerHTML = amenitiesHtml;
        } else {
            amenitiesGrid.innerHTML = '';
        }
    }

    // Renderizar comentarios desde la base de datos
    const reviewsCommentsContainer = document.getElementById('booking-page-reviews-comments');
    const renderReviews = async () => {
        if (!reviewsCommentsContainer) return;
        const reviews = await window.BookingData.getReviews(product.id, 'approved');

        if (reviews.length === 0) {
            reviewsCommentsContainer.innerHTML = `
                    <div class="reviews-empty-state" style="grid-column: 1 / -1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 40px 20px; background: rgba(255, 255, 255, 0.01); border: 1px dashed rgba(255, 255, 255, 0.08); border-radius: 20px; gap: 15px; margin-bottom: 25px; width: 100%;">
                        <div class="empty-state-icon" style="color: var(--accent-gold); opacity: 0.8; width: 48px; height: 48px;">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.177 48.177 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                            </svg>
                        </div>
                        <div class="empty-state-text">
                            <h5 style="color: var(--white); font-size: 1.05rem; font-weight: 700; margin-bottom: 4px;">Sin opiniones todavía</h5>
                            <p style="color: var(--text-soft); font-size: 0.9rem; max-width: 420px; margin: 0; line-height: 1.5; opacity: 0.8;">Nadie ha escrito una reseña para este servicio. ¡Sé la primera persona en compartir tu experiencia!</p>
                        </div>
                    </div>
                `;
            return;
        }

        reviewsCommentsContainer.innerHTML = reviews.map(r => {
            const dateObj = new Date(r.date);
            const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
            const dateStr = `${monthNames[dateObj.getMonth()]} de ${dateObj.getFullYear()}`;
            const avatarUrl = r.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop';
            const stars = '★'.repeat(Math.round(r.rating)) + '☆'.repeat(5 - Math.round(r.rating));

            return `
                    <div class="review-comment-card" style="display: flex; flex-direction: column; gap: 12px; padding: 20px; border-radius: 16px;">
                        <div class="reviewer-header" style="display: flex; align-items: center; gap: 12px;">
                            <img src="${avatarUrl}" alt="${r.author}" style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover; border: 1px solid rgba(255,255,255,0.15);">
                            <div>
                                <strong style="display: block; color: var(--white); font-size: 0.95rem;">${r.author}</strong>
                                <span style="font-size: 0.78rem; color: var(--accent-gold);">${stars}</span>
                                <span style="font-size: 0.78rem; color: var(--text-soft); margin-left: 6px; opacity: 0.8;">${dateStr}</span>
                            </div>
                        </div>
                        <p style="color: rgba(255, 255, 255, 0.85); font-size: 0.9rem; line-height: 1.6; margin: 0; font-style: italic;">"${r.comment}"</p>
                    </div>
                `;
        }).join('');
    };
    renderReviews();

    // Función para actualizar el contador de reseñas localmente tras enviar una
    const actualizarContadorResenas = () => {
        const newCount = (product.reviewsCount || 0) + 1;
        product.reviewsCount = newCount;
        if (pageReviewsCount) pageReviewsCount.textContent = `${newCount} reseñas`;
        if (pageReviewsSummary) pageReviewsSummary.textContent = `${product.rating.toFixed(1)} · ${newCount} reseñas`;
        if (cardRatingText) cardRatingText.textContent = `${product.rating.toFixed(1)} (${newCount})`;
    };

    // Configurar estrella de calificación interactiva
    const starInput = document.getElementById('star-rating-input');
    const ratingInput = document.getElementById('review-rating');
    if (starInput && ratingInput) {
        const stars = starInput.querySelectorAll('[data-star]');
        const updateStars = (val) => {
            stars.forEach(s => {
                const starVal = parseInt(s.dataset.star);
                s.style.color = starVal <= val ? 'var(--accent-gold)' : 'rgba(255,255,255,0.15)';
            });
        };
        stars.forEach(s => {
            const val = parseInt(s.dataset.star);
            s.addEventListener('click', () => {
                ratingInput.value = val;
                updateStars(val);
            });
            s.addEventListener('mouseenter', () => updateStars(val));
            s.addEventListener('mouseleave', () => updateStars(parseInt(ratingInput.value)));
        });
        updateStars(5);
    }

    // Toggle Formulario de Reseña
    const btnToggleReview = document.getElementById('btn-toggle-review-form');
    const reviewContainer = document.getElementById('review-form-container');
    if (btnToggleReview && reviewContainer) {
        btnToggleReview.addEventListener('click', () => {
            const isHidden = reviewContainer.style.display === 'none' || !reviewContainer.style.display;
            reviewContainer.style.display = isHidden ? 'block' : 'none';
            btnToggleReview.innerHTML = isHidden
                ? `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg><span>Cerrar formulario</span>`
                : `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg><span>Escribir reseña</span>`;
        });
    }

    // Enviar reseña
    const reviewForm = document.getElementById('review-form');
    if (reviewForm) {
        reviewForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const author = document.getElementById('review-author').value.trim();
            const email = document.getElementById('review-email').value.trim();
            const comment = document.getElementById('review-comment').value.trim();
            const rating = parseInt(document.getElementById('review-rating').value);
            const feedback = document.getElementById('review-form-feedback');

            if (!author || !comment) return;

            const submitBtn = reviewForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.textContent = 'Enviando...';
            if (feedback) {
                feedback.style.display = 'block';
                feedback.textContent = 'Enviando tu reseña...';
                feedback.style.color = 'var(--text-light)';
            }

            const result = await window.BookingData.saveReview({
                productId: product.id,
                author,
                email,
                comment,
                rating,
                avatar: ''
            });

            if (result.status === 'success') {
                if (feedback) {
                    feedback.textContent = '¡Reseña enviada con éxito! Gracias por compartir tu experiencia.';
                    feedback.style.color = 'var(--mint-300)';
                }
                reviewForm.reset();
                if (ratingInput) ratingInput.value = 5;
                if (starInput) {
                    const defaultStars = starInput.querySelectorAll('[data-star]');
                    defaultStars.forEach(s => {
                        const val = parseInt(s.dataset.star);
                        s.style.color = val <= 5 ? 'var(--accent-gold)' : 'rgba(255,255,255,0.15)';
                    });
                }
                renderReviews();
                actualizarContadorResenas();
            } else {
                if (feedback) {
                    feedback.textContent = 'Error al enviar la reseña. Intenta de nuevo.';
                    feedback.style.color = '#e57373';
                }
            }
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar reseña';
        });
    }

    // Configurar campos del cotizador sticky card
    const cardCheckin = document.getElementById('w-card-checkin');
    const cardCheckout = document.getElementById('w-card-checkout');
    const cardSingleDate = document.getElementById('w-card-singledate');
    const cardGuests = document.getElementById('w-card-guests');

    const checkinWrapper = document.getElementById('card-checkin-wrapper');
    const checkoutWrapper = document.getElementById('card-checkout-wrapper');
    const singleDateWrapper = document.getElementById('card-single-date-wrapper');

    // Mostrar u ocultar campos según tipo de tarifa / paquete
    const isMultiDayExperience = (product.category === 'alojamiento' || (product.priceType === 'night' && product.category !== 'pasadia' && product.category !== 'deportes')) || product.category === 'paquetes';
    const isPkg = product.category === 'paquetes';
    const pkgNightsCount = getPackageNights(product);

    if (isMultiDayExperience) {
        if (checkinWrapper) checkinWrapper.style.display = 'flex';
        if (checkoutWrapper) checkoutWrapper.style.display = isPkg ? 'none' : 'flex';
        if (singleDateWrapper) singleDateWrapper.style.display = 'none';

        if (cardCheckin) {
            cardCheckin.min = formatDate(today);
            cardCheckin.value = checkoutState.checkin;
        }
        if (cardCheckout) {
            if (isPkg && cardCheckin && cardCheckin.value) {
                const cin = new Date(cardCheckin.value + 'T00:00:00');
                cin.setDate(cin.getDate() + pkgNightsCount);
                checkoutState.checkout = formatDate(cin);
            }
            cardCheckout.min = formatDate(tomorrow);
            cardCheckout.value = checkoutState.checkout;
            if (isPkg) {
                cardCheckout.readOnly = true;
                cardCheckout.tabIndex = -1;
                cardCheckout.style.pointerEvents = 'none';

                const lblIn = checkinWrapper ? checkinWrapper.querySelector('.compact-field-label') : null;
                if (lblIn) {
                    lblIn.textContent = 'Fecha de inicio';
                }
            }
        }
    } else {
        if (checkinWrapper) checkinWrapper.style.display = 'none';
        if (checkoutWrapper) checkoutWrapper.style.display = 'none';
        if (singleDateWrapper) singleDateWrapper.style.display = 'flex';

        if (cardSingleDate) {
            cardSingleDate.min = formatDate(today);
            cardSingleDate.value = checkoutState.singleDate;
        }
    }

    // Sincronizar selector de huéspedes con el estado y configuración del producto
    if (cardGuests) {
        populateGuestsDropdown(cardGuests, product, checkoutState.guests);
    }

    // ----------------- CALENDARIO INTERACTIVO DE DETALLES -----------------
    renderInteractiveCalendar = () => {
        const calGrids = document.getElementById('interactive-calendar-grids');
        if (!calGrids) return;

        const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

        // Mes 1 (Izquierdo)
        const m1 = new Date(currentCalendarMonth);
        // Mes 2 (Derecho)
        const m2 = new Date(currentCalendarMonth);
        m2.setMonth(m2.getMonth() + 1);

        // Actualizar títulos de meses
        const monthTitle1 = document.getElementById('mock-cal-month-1');
        const monthTitle2 = document.getElementById('mock-cal-month-2');
        if (monthTitle1) monthTitle1.textContent = `${monthNames[m1.getMonth()]} de ${m1.getFullYear()}`;
        if (monthTitle2) monthTitle2.textContent = `${monthNames[m2.getMonth()]} de ${m2.getFullYear()}`;

        // Control del botón de retroceso (impedir ir al pasado)
        const btnPrev = document.getElementById('btn-cal-prev');
        if (btnPrev) {
            const now = new Date();
            const currentLimit = new Date(now.getFullYear(), now.getMonth(), 1);
            if (m1 <= currentLimit) {
                btnPrev.disabled = true;
            } else {
                btnPrev.disabled = false;
            }
        }

        // Generar cuadrícula de un mes
        const generateMonthHtml = (dateObj, isSecondMonthOnMobile) => {
            const year = dateObj.getFullYear();
            const month = dateObj.getMonth();

            const firstDayIndex = new Date(year, month, 1).getDay(); // 0 = Domingo, 1 = Lunes, etc.
            const totalDays = new Date(year, month + 1, 0).getDate();

            const todayStr = formatDate(new Date());

            let html = `<div class="mock-cal-grid ${isSecondMonthOnMobile ? 'mobile-hide' : ''}" style="flex: 1; min-width: 0; display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; gap: clamp(2px, 1.2vw, 8px); font-size: 0.85rem;">`;

            // Cabeceras de días de la semana
            const dayHeaders = ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"];
            dayHeaders.forEach(day => {
                html += `<div class="cal-day-name" style="font-weight: 700; color: var(--text-light);">${day}</div>`;
            });

            // Celdas vacías al inicio
            for (let i = 0; i < firstDayIndex; i++) {
                html += `<div class="cal-day empty"></div>`;
            }

            // Días del mes
            for (let day = 1; day <= totalDays; day++) {
                const dayDate = new Date(year, month, day);
                const dayStr = formatDate(dayDate);

                let classes = ["cal-day"];

                // Comprobar si está deshabilitado (en el pasado)
                if (dayStr < todayStr) {
                    classes.push("disabled");
                }

                // Comprobar estados de selección
                const isRangeDate = (product.category === 'alojamiento' || (product.priceType === 'night' && product.category !== 'pasadia' && product.category !== 'deportes')) || product.category === 'paquetes';
                const isPackage = product.category === 'paquetes';
                const pkgNights = getPackageNights(product);

                if (isRangeDate) {
                    if (checkoutState.checkin === dayStr) {
                        classes.push("selected-range-start");
                    } else if (checkoutState.checkout === dayStr) {
                        classes.push("selected-range-end");
                    } else if (checkoutState.checkin && checkoutState.checkout && dayStr > checkoutState.checkin && dayStr < checkoutState.checkout) {
                        classes.push("selected-range");
                    }
                } else {
                    if (checkoutState.singleDate === dayStr) {
                        classes.push("selected-single");
                    }
                }

                html += `<div class="${classes.join(' ')}" data-date="${dayStr}">${day}</div>`;
            }

            html += `</div>`;
            return html;
        };

        // Inyectar grids
        calGrids.innerHTML = generateMonthHtml(m1, false) + generateMonthHtml(m2, true);

        // Bind click events on days
        const dayEls = calGrids.querySelectorAll('.cal-day:not(.empty):not(.disabled)');
        dayEls.forEach(dayEl => {
            const dateStr = dayEl.dataset.date;
            const isPackage = product.category === 'paquetes';
            const pkgNights = getPackageNights(product);

            dayEl.addEventListener('click', () => {
                if (isPackage) {
                    // Paquete: Selección con duración fija de noches
                    checkoutState.checkin = dateStr;
                    const cin = new Date(dateStr + 'T00:00:00');
                    cin.setDate(cin.getDate() + pkgNights);
                    checkoutState.checkout = formatDate(cin);

                    const cardCheckin = document.getElementById('w-card-checkin');
                    const cardCheckout = document.getElementById('w-card-checkout');
                    const wCheckin = document.getElementById('w-checkin');
                    const wCheckout = document.getElementById('w-checkout');
                    if (cardCheckin) cardCheckin.value = checkoutState.checkin;
                    if (cardCheckout) cardCheckout.value = checkoutState.checkout;
                    if (wCheckin) wCheckin.value = checkoutState.checkin;
                    if (wCheckout) wCheckout.value = checkoutState.checkout;
                } else if (product.category === 'alojamiento' || (product.priceType === 'night' && product.category !== 'pasadia' && product.category !== 'deportes')) {
                    // Selección de rango libre para alojamiento
                    if (!checkoutState.checkin || (checkoutState.checkin && checkoutState.checkout)) {
                        checkoutState.checkin = dateStr;
                        checkoutState.checkout = '';
                    } else {
                        if (dateStr > checkoutState.checkin) {
                            checkoutState.checkout = dateStr;
                        } else if (dateStr < checkoutState.checkin) {
                            checkoutState.checkin = dateStr;
                        } else {
                            checkoutState.checkin = '';
                            checkoutState.checkout = '';
                        }
                    }

                    const cardCheckin = document.getElementById('w-card-checkin');
                    const cardCheckout = document.getElementById('w-card-checkout');
                    const wCheckin = document.getElementById('w-checkin');
                    const wCheckout = document.getElementById('w-checkout');
                    if (cardCheckin) cardCheckin.value = checkoutState.checkin || '';
                    if (cardCheckout) cardCheckout.value = checkoutState.checkout || '';
                    if (wCheckin) wCheckin.value = checkoutState.checkin || '';
                    if (wCheckout) wCheckout.value = checkoutState.checkout || '';
                } else {
                    // Selección única para pasadía o actividad
                    checkoutState.singleDate = dateStr;
                    const cardSingleDate = document.getElementById('w-card-singledate');
                    const wSingleDate = document.getElementById('w-singledate');
                    if (cardSingleDate) cardSingleDate.value = dateStr;
                    if (wSingleDate) wSingleDate.value = dateStr;
                }

                // Recalcular precios y refrescar calendario
                updateStickyCalculator();
            });

            // Efecto hover para dibujar previsualización de rango
            dayEl.addEventListener('mouseenter', () => {
                if (product.priceType === 'night' && checkoutState.checkin && !checkoutState.checkout) {
                    // Limpiar clases de hover previas
                    dayEls.forEach(el => el.classList.remove('hover-range'));

                    // Resaltar días entre el check-in y la fecha actual en hover
                    if (dateStr > checkoutState.checkin) {
                        dayEls.forEach(el => {
                            const d = el.dataset.date;
                            if (d > checkoutState.checkin && d <= dateStr) {
                                el.classList.add('hover-range');
                            }
                        });
                    }
                }
            });
        });

        // Limpiar hover al salir de las cuadrículas
        calGrids.addEventListener('mouseleave', () => {
            dayEls.forEach(el => el.classList.remove('hover-range'));
        });
    };

    // Vincular navegación de meses
    const btnCalPrev = document.getElementById('btn-cal-prev');
    const btnCalNext = document.getElementById('btn-cal-next');

    if (btnCalPrev) {
        btnCalPrev.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            currentCalendarMonth.setMonth(currentCalendarMonth.getMonth() - 1);
            renderInteractiveCalendar();
        });
    }

    if (btnCalNext) {
        btnCalNext.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            currentCalendarMonth.setMonth(currentCalendarMonth.getMonth() + 1);
            renderInteractiveCalendar();
        });
    }

    // Vincular eventos de cambio del cotizador
    const updateEvents = ['change', 'input'];
    updateEvents.forEach(evt => {
        if (cardCheckin) cardCheckin.addEventListener(evt, () => {
            const isPkg = product.category === 'paquetes';
            const pkgN = getPackageNights(product);

            if (isPkg) {
                // En paquetes turísticos la salida se calcula automáticamente según las noches del paquete
                if (cardCheckin.value) {
                    const cin = new Date(cardCheckin.value + 'T00:00:00');
                    cin.setDate(cin.getDate() + pkgN);
                    const coutStr = formatDate(cin);
                    if (cardCheckout) {
                        cardCheckout.value = coutStr;
                        cardCheckout.min = coutStr;
                    }
                    const wCheckout = document.getElementById('w-checkout');
                    if (wCheckout) {
                        wCheckout.value = coutStr;
                        wCheckout.min = coutStr;
                    }
                    checkoutState.checkout = coutStr;
                }
            } else {
                // Ajustar check-out mínimo al día siguiente para alojamientos
                const inVal = new Date(cardCheckin.value);
                const minOut = new Date(inVal);
                minOut.setDate(minOut.getDate() + 1);
                const minOutStr = formatDate(minOut);
                if (cardCheckout) {
                    cardCheckout.min = minOutStr;
                    if (new Date(cardCheckout.value) <= inVal) {
                        cardCheckout.value = minOutStr;
                    }
                }
                const wCheckout = document.getElementById('w-checkout');
                if (wCheckout && cardCheckout) {
                    wCheckout.min = minOutStr;
                    wCheckout.value = cardCheckout.value;
                }
            }
            const wCheckin = document.getElementById('w-checkin');
            if (wCheckin) wCheckin.value = cardCheckin.value;
            checkoutState.checkin = cardCheckin.value;
            updateStickyCalculator();
        });
        if (cardCheckout && product.category !== 'paquetes') cardCheckout.addEventListener(evt, () => {
            const wCheckout = document.getElementById('w-checkout');
            if (wCheckout) wCheckout.value = cardCheckout.value;
            updateStickyCalculator();
        });
        if (cardSingleDate) cardSingleDate.addEventListener(evt, () => {
            const wSingleDate = document.getElementById('w-singledate');
            if (wSingleDate) wSingleDate.value = cardSingleDate.value;
            updateStickyCalculator();
        });
        if (cardGuests) cardGuests.addEventListener(evt, () => {
            const total = parseInt(cardGuests.value, 10) || 1;
            if (total > checkoutState.children) {
                checkoutState.guests = total - checkoutState.children;
            } else {
                checkoutState.guests = 1;
                checkoutState.children = total - 1;
            }
            updateStickyCalculator();
        });
    });

    // Inicializar cotización
    updateStickyCalculator();

    // Controlar envío de reservas (Sticky Card y Mobile Bottom Bar)
    const triggerCheckoutModal = () => {
        const inlineContainer = document.getElementById('inline-wizard-container');
        const isWizardOpen = inlineContainer && inlineContainer.style.display === 'block';

        // Si el wizard ya está abierto en la vista, avanzar al siguiente paso
        if (isWizardOpen) {
            const step1 = document.getElementById('w-step-1');
            const step2 = document.getElementById('w-step-2');
            const step3 = document.getElementById('w-step-3');
            const step4 = document.getElementById('w-step-4');

            if (step1 && step1.style.display !== 'none') {
                const btnGoto2 = document.getElementById('w-btn-goto-2');
                if (btnGoto2) btnGoto2.click();
            } else if (step2 && step2.style.display !== 'none') {
                const btnGoto3 = document.getElementById('w-btn-goto-3');
                if (btnGoto3) btnGoto3.click();
            } else if (step3 && step3.style.display !== 'none') {
                const btnGoto4 = document.getElementById('w-btn-goto-4');
                if (btnGoto4) btnGoto4.click();
            } else if (step4 && step4.style.display !== 'none') {
                const btnGateway = document.getElementById('w-btn-gateway');
                if (btnGateway) btnGateway.click();
            }
            inlineContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
        }

        // Validate dates from the inline card
        const isRange = (product.category === 'alojamiento' || (product.priceType === 'night' && product.category !== 'pasadia' && product.category !== 'deportes')) || product.category === 'paquetes';
        if (isRange) {
            const cin = document.getElementById('w-card-checkin').value;
            const cout = document.getElementById('w-card-checkout').value;
            if (!cin || !cout) {
                const bookingCardEl = document.getElementById('sticky-booking-card');
                if (bookingCardEl) {
                    bookingCardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    bookingCardEl.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
                    bookingCardEl.style.transform = 'scale(1.02)';
                    bookingCardEl.style.boxShadow = '0 0 25px rgba(223, 161, 53, 0.6)';
                    setTimeout(() => {
                        bookingCardEl.style.transform = '';
                        bookingCardEl.style.boxShadow = '';
                    }, 1000);
                }
                return;
            }
            checkoutState.checkin = cin;
            checkoutState.checkout = cout;
        } else {
            const sdate = document.getElementById('w-card-singledate').value;
            if (!sdate) {
                const bookingCardEl = document.getElementById('sticky-booking-card');
                if (bookingCardEl) {
                    bookingCardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    bookingCardEl.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
                    bookingCardEl.style.transform = 'scale(1.02)';
                    bookingCardEl.style.boxShadow = '0 0 25px rgba(223, 161, 53, 0.6)';
                    setTimeout(() => {
                        bookingCardEl.style.transform = '';
                        bookingCardEl.style.boxShadow = '';
                    }, 1000);
                }
                return;
            }
            checkoutState.singleDate = sdate;
        }
        checkoutState.guests = parseInt(document.getElementById('w-card-guests').value, 10);
        checkoutState.children = checkoutState.children || 0;

        // Guardar estado de reserva y redirigir a la vista de checkout dedicada
        try {
            sessionStorage.setItem('ecocalima_checkout_state', JSON.stringify({
                product,
                checkin: checkoutState.checkin,
                checkout: checkoutState.checkout,
                singleDate: checkoutState.singleDate,
                guests: checkoutState.guests,
                children: checkoutState.children
            }));
        } catch (e) { }

        const params = new URLSearchParams({
            product: product.id,
            checkin: checkoutState.checkin || '',
            checkout: checkoutState.checkout || '',
            date: checkoutState.singleDate || '',
            guests: checkoutState.guests || 2,
            children: checkoutState.children || 0
        });
        window.location.href = `checkout.html?${params.toString()}`;
    };

    const btnSticky = document.getElementById('btn-submit-reserva-sticky');
    const btnMobile = document.getElementById('btn-submit-reserva-mobile');
    if (btnSticky) btnSticky.addEventListener('click', triggerCheckoutModal);
    if (btnMobile) btnMobile.addEventListener('click', triggerCheckoutModal);

    // ----------------- EXPERIENCIAS SIMILARES RECOMENDADAS -----------------
    const renderSimilarExperiences = () => {
        const track = document.getElementById('similar-carousel-track');
        if (!track) return;

        const allProducts = window.BookingData.getProducts();
        if (!allProducts || allProducts.length === 0) return;

        // Filtrar el producto actual
        let similar = allProducts.filter(p => p.id !== product.id);

        // Ordenar: primero los de la misma categoría, luego por rating
        similar.sort((a, b) => {
            if (a.category === product.category && b.category !== product.category) return -1;
            if (b.category === product.category && a.category !== product.category) return 1;
            return (b.rating || 4.9) - (a.rating || 4.9);
        });

        // Mostrar hasta 8 experiencias
        similar = similar.slice(0, 8);

        const categoryLabels = {
            alojamiento: 'Alojamiento Exclusivo',
            pasadia: 'Pasadía y Aventura',
            deportes: 'Deportes Náuticos',
            paquetes: 'Paquete Completo'
        };

        track.innerHTML = similar.map(p => {
            const imgUrl = (window.formatGoogleDriveUrl ? window.formatGoogleDriveUrl(p.image) : p.image) || 'assets/PAISAJE-LAGO-CALIMA.webp';
            const reviewsCount = p.reviewsCount || p.reviews_count || 48;
            const ratingVal = (p.rating || 4.9).toFixed(1);
            const priceUnit = p.priceType === 'night' ? 'noche' : 'persona';
            const isPkgSim = (p.category === 'paquetes');
            const pkgNightsSim = isPkgSim ? (p.packageNights || (p.duration && p.duration.match(/(\d+)\s*Noche/i) ? parseInt(p.duration.match(/(\d+)\s*Noche/i)[1]) : 2)) : 0;
            const tag = isPkgSim ? `Paquete · ${pkgNightsSim} ${pkgNightsSim === 1 ? 'Noche' : 'Noches'}` : (categoryLabels[p.category] || 'Experiencia Calima');

            return `
                    <a href="booking.html?product=${encodeURIComponent(p.id)}" class="similar-card">
                        <div class="similar-card-img-wrap">
                            <img src="${imgUrl}" alt="${p.title}" loading="lazy" onerror="this.src='assets/PAISAJE-LAGO-CALIMA.webp'">
                            <button type="button" class="similar-wishlist-btn" onclick="event.preventDefault(); event.stopPropagation(); this.classList.toggle('active');" aria-label="Guardar en favoritos">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                            </button>
                        </div>
                        <div class="similar-card-body">
                            <h3 class="similar-card-title">${p.title}</h3>
                            <div class="similar-card-rating-row">
                                <span class="similar-rating-num">${ratingVal}</span>
                                <span class="similar-rating-stars">★★★★★</span>
                                <span>(${reviewsCount})</span>
                            </div>
                            <div class="similar-card-meta-tag">${tag}</div>
                            <div class="similar-card-price-row">
                                <span class="similar-price-prefix">Desde</span>
                                <span class="similar-price-val">$${p.price.toLocaleString('es-CO')}</span>
                                <span class="similar-price-unit">COP / ${priceUnit}</span>
                            </div>
                        </div>
                    </a>
                `;
        }).join('');

        // Flechas de navegación del carrusel
        const prevBtn = document.getElementById('similar-prev-btn');
        const nextBtn = document.getElementById('similar-next-btn');

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                track.scrollBy({ left: -300, behavior: 'smooth' });
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                track.scrollBy({ left: 300, behavior: 'smooth' });
            });
        }
    };

    renderSimilarExperiences();
};

// Calcular valores y renderizar recibo final del Paso 4
const calculateTotals = () => {
    const product = checkoutState.product;
    let baseTotal = 0;
    let nights = 1;
    let childTotal = 0;
    let adultTotal = 0;

    const isLodgingPlan = product.category === 'alojamiento' || (product.priceType === 'night' && product.category !== 'pasadia' && product.category !== 'deportes');
    if (isLodgingPlan) {
        // Alojamiento: Calcular diferencia de días
        const date1 = new Date(checkoutState.checkin);
        const date2 = new Date(checkoutState.checkout);
        const diffTime = Math.abs(date2 - date1);
        nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

        // Habitación se cobra plana por noche
        baseTotal = product.price * nights;
        adultTotal = baseTotal;
    } else {
        const dynamic = calculateDynamicProductPrice(product, checkoutState.guests, checkoutState.children);
        baseTotal = dynamic.baseTotal;
        adultTotal = dynamic.adultTotal;
        childTotal = dynamic.childTotal;
    }

    // Adicionales
    let addonsTotal = 0;
    const addonsDetails = [];

    checkoutState.addons.forEach(addonId => {
        const addon = window.BookingData.getAddonDetails(addonId);
        if (!addon) return;

        let cost = 0;
        if (addon.type === 'person') {
            cost = addon.price * (checkoutState.guests + checkoutState.children);
        } else {
            cost = addon.price;
        }

        addonsTotal += cost;
        addonsDetails.push({
            name: addon.name,
            price: cost
        });
    });

    const finalTotal = baseTotal + addonsTotal;

    return {
        nights,
        baseTotal,
        adultTotal,
        childTotal,
        addonsTotal,
        addonsDetails,
        finalTotal
    };
};

// Renderizar HTML del recibo
const renderReceiptStep = () => {
    const receiptContainer = document.getElementById('w-receipt-container');
    if (!receiptContainer) return;

    const product = checkoutState.product;
    const totals = calculateTotals();
    const dynamic = calculateDynamicProductPrice(product, checkoutState.guests, checkoutState.children);

    let datesHtml = '';
    const isPackage = product.category === 'paquetes';
    const isLodging = product.category === 'alojamiento' || (product.priceType === 'night' && product.category !== 'pasadia' && product.category !== 'deportes');
    const pkgNights = getPackageNights(product);

    if (isLodging) {
        datesHtml = `
                <div class="receipt-line">
                    <span>Estadía (${totals.nights} ${totals.nights === 1 ? 'noche' : 'noches'}):</span>
                    <span>${checkoutState.checkin} al ${checkoutState.checkout}</span>
                </div>
            `;
    } else if (isPackage) {
        datesHtml = `
                <div class="receipt-line">
                    <span>Estadía del Paquete (${pkgNights} ${pkgNights === 1 ? 'noche' : 'noches'} / ${pkgNights + 1} días):</span>
                    <span>${checkoutState.checkin} al ${checkoutState.checkout}</span>
                </div>
            `;
    } else {
        datesHtml = `
                <div class="receipt-line">
                    <span>Fecha de la experiencia:</span>
                    <span>${checkoutState.singleDate}</span>
                </div>
            `;
    }

    let basePriceBreakdown = '';
    if (isLodging) {
        basePriceBreakdown = `
                <div class="receipt-line">
                    <span>Tarifa Base Hotel:</span>
                    <span>$${product.price.toLocaleString('es-CO')} COP x Noche</span>
                </div>
            `;
    } else if (dynamic.isCouplePlan) {
        basePriceBreakdown = `
                <div class="receipt-line">
                    <span>Tarifa Pareja (2 pers):</span>
                    <span>$${totals.baseTotal.toLocaleString('es-CO')} COP</span>
                </div>
            `;
    } else {
        basePriceBreakdown = `
                <div class="receipt-line">
                    <span>Adultos (${checkoutState.guests}):</span>
                    <span>$${totals.adultTotal.toLocaleString('es-CO')} COP</span>
                </div>
            `;
        if (checkoutState.children > 0) {
            const discountPct = (product.childDiscountRate * 100).toFixed(0);
            basePriceBreakdown += `
                    <div class="receipt-line">
                        <span>Niños (${checkoutState.children}) [Desc. ${discountPct}%]:</span>
                        <span>$${totals.childTotal.toLocaleString('es-CO')} COP</span>
                    </div>
                `;
        }
    }

    // Addons
    let addonsHtml = '';
    if (totals.addonsDetails.length > 0) {
        addonsHtml = `<div class="receipt-divider"></div>`;
        totals.addonsDetails.forEach(addon => {
            addonsHtml += `
                    <div class="receipt-line">
                        <span>+ ${addon.name}:</span>
                        <span>$${addon.price.toLocaleString('es-CO')} COP</span>
                    </div>
                `;
        });
    }

    receiptContainer.innerHTML = `
            <div class="receipt-title">${product.title}</div>
            
            <div class="receipt-line">
                <span>Categoría:</span>
                <span style="text-transform: capitalize;">${product.category}</span>
            </div>
            
            ${datesHtml}
            
            <div class="receipt-line">
                <span>Viajeros:</span>
                <span>${checkoutState.guests} ${checkoutState.guests === 1 ? 'Adulto' : 'Adultos'} ${checkoutState.children > 0 ? `, ${checkoutState.children} ${checkoutState.children === 1 ? 'Niño' : 'Niños'}` : ''}</span>
            </div>

            <div class="receipt-divider"></div>
            
            ${basePriceBreakdown}
            
            <div class="receipt-line accent">
                <span>Subtotal Experiencia:</span>
                <span>$${totals.baseTotal.toLocaleString('es-CO')} COP</span>
            </div>

            ${addonsHtml}

            <div class="receipt-divider"></div>

            <div class="receipt-total">
                <span>Total Cotizado:</span>
                <span>$${totals.finalTotal.toLocaleString('es-CO')} COP</span>
            </div>
        `;

    // Registrar eventos para checkout
    setupCheckoutFinalButtons(totals.finalTotal);
};

// Configurar botones finales (WhatsApp / Pasarela de Pago)
const setupCheckoutFinalButtons = (finalTotal) => {
    const product = checkoutState.product;
    const totals = calculateTotals();

    // 1. Confirmación vía WhatsApp
    document.getElementById('w-btn-whatsapp').addEventListener('click', () => {
        const companyNumber = "573168251303"; // Número del main-header/footer

        let message = `¡Hola *Conexión Eco Calima*! Deseo realizar una reserva:\n\n`;
        message += `*Servicio:* ${product.title}\n`;
        message += `*Categoría:* ${product.category.toUpperCase()}\n`;

        if (product.priceType === 'night') {
            message += `*Estadía:* ${checkoutState.checkin} al ${checkoutState.checkout} (${totals.nights} noches)\n`;
        } else if (product.category === 'paquetes') {
            const pkgN = getPackageNights(product);
            message += `*Estadía del Paquete:* ${checkoutState.checkin} al ${checkoutState.checkout} (${pkgN} ${pkgN === 1 ? 'noche' : 'noches'} / ${pkgN + 1} días)\n`;
        } else {
            message += `*Fecha:* ${checkoutState.singleDate}\n`;
        }

        message += `*Personas:* ${checkoutState.guests} Adultos${checkoutState.children > 0 ? `, ${checkoutState.children} Niños` : ''}\n`;

        if (checkoutState.addons.length > 0) {
            message += `\n*Servicios Adicionales:* \n`;
            checkoutState.addons.forEach(addonId => {
                const addon = window.BookingData.getAddonDetails(addonId);
                message += `- ${addon.name}\n`;
            });
        }

        message += `\n*Datos del Titular:* \n`;
        message += `- Nombre: ${checkoutState.customer.name}\n`;
        if (checkoutState.customer.docType && checkoutState.customer.docNum) {
            message += `- Documento: ${checkoutState.customer.docType} ${checkoutState.customer.docNum}\n`;
        }
        if (checkoutState.customer.dob) {
            message += `- Fecha de Nacimiento: ${checkoutState.customer.dob}\n`;
        }
        message += `- Email: ${checkoutState.customer.email}\n`;
        message += `- WhatsApp: ${checkoutState.customer.phone}\n`;
        message += `- País: ${checkoutState.customer.country}\n`;
        if (checkoutState.customer.country === 'Colombia') {
            message += `- Departamento: ${checkoutState.customer.department}\n`;
            message += `- Ciudad: ${checkoutState.customer.city}\n`;
        } else {
            message += `- Ciudad Extranjera: ${checkoutState.customer.city}\n`;
        }
        if (checkoutState.customer.notes) {
            message += `- Notas: ${checkoutState.customer.notes}\n`;
        }

        message += `\n*TOTAL COTIZADO:* $${totals.finalTotal.toLocaleString('es-CO')} COP`;

        const waLink = `https://api.whatsapp.com/send?phone=${companyNumber}&text=${encodeURIComponent(message)}`;
        window.open(waLink, '_blank');
    });

    // 2. Pasarela de Pago Simulada
    const gatewayModal = document.getElementById('modal-gateway');
    const gatewayTotalLbl = document.getElementById('gateway-total-amount');

    document.getElementById('w-btn-gateway').addEventListener('click', () => {
        if (bookingRenderMode === 'modal') {
            closeModal();
        }

        gatewayTotalLbl.textContent = `$${finalTotal.toLocaleString('es-CO')} COP`;
        gatewayModal.style.display = 'block';
        setTimeout(() => gatewayModal.classList.add('show'), 10);
        document.body.style.overflow = 'hidden';
    });
};

// --- 4. Pasarela de Pago Simulada (Pseudocódigo e Interacciones) ---
const gatewayModal = document.getElementById('modal-gateway');
const closeGatewayBtn = document.querySelector('.close-gateway-modal');
const paymentTabs = document.querySelectorAll('.pm-tab');
const cardForm = document.getElementById('gateway-card-form');
const pseForm = document.getElementById('gateway-pse-form');
const gatewayLoader = document.getElementById('gateway-loading');

if (closeGatewayBtn) {
    closeGatewayBtn.addEventListener('click', () => {
        gatewayModal.classList.remove('show');
        setTimeout(() => {
            gatewayModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
    });
}

// Toggle pestañas de métodos de pago
paymentTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        paymentTabs.forEach(t => {
            t.classList.remove('active');
            t.style.color = 'var(--text-light)';
        });
        tab.classList.add('active');
        tab.style.color = 'var(--white)';

        const method = tab.getAttribute('data-method');
        if (method === 'card') {
            cardForm.style.display = 'flex';
            pseForm.style.display = 'none';
        } else {
            cardForm.style.display = 'none';
            pseForm.style.display = 'flex';
        }
    });
});

// Envío del pago Tarjeta
if (cardForm) {
    cardForm.addEventListener('submit', (e) => {
        e.preventDefault();
        processPaymentSimulation();
    });
}

// Envío del pago PSE
if (pseForm) {
    pseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        processPaymentSimulation();
    });
}

// Simulación del procesamiento de la transacción
const processPaymentSimulation = () => {
    cardForm.style.display = 'none';
    pseForm.style.display = 'none';
    gatewayLoader.style.display = 'flex';
    gatewayLoader.classList.remove('hidden');

    setTimeout(() => {
        // Pago Exitoso! Ocultar loader y pasarela
        gatewayLoader.classList.add('hidden');
        gatewayLoader.style.display = 'none';
        gatewayModal.classList.remove('show');

        // Registrar reserva en la base de datos MySQL
        const product = checkoutState.product;
        const totals = calculateTotals();
        const isPackage = product.category === 'paquetes';
        const isLodging = product.category === 'alojamiento' || (product.priceType === 'night' && product.category !== 'pasadia' && product.category !== 'deportes');
        const bookingPayload = {
            productId: product.id,
            checkIn: (isLodging || isPackage) ? checkoutState.checkin : checkoutState.singleDate,
            checkOut: (isLodging || isPackage) ? checkoutState.checkout : checkoutState.singleDate,
            guests: checkoutState.guests,
            children: checkoutState.children,
            totalPrice: totals.finalTotal,
            customerName: checkoutState.customer ? checkoutState.customer.name : '',
            customerDocType: checkoutState.customer ? checkoutState.customer.docType : '',
            customerDocNum: checkoutState.customer ? checkoutState.customer.docNum : '',
            customerEmail: checkoutState.customer ? checkoutState.customer.email : '',
            customerPhone: checkoutState.customer ? checkoutState.customer.phone : '',
            customerDob: checkoutState.customer ? checkoutState.customer.dob : '',
            customerNotes: checkoutState.customer ? checkoutState.customer.notes : '',
            customerCountry: checkoutState.customer ? checkoutState.customer.country : 'Colombia',
            customerDepartment: checkoutState.customer ? checkoutState.customer.department : '',
            customerCity: checkoutState.customer ? checkoutState.customer.city : ''
        };
        window.BookingData.saveBooking(bookingPayload).then(response => {
            console.log("Reserva registrada con éxito:", response);
        }).catch(error => {
            console.error("No se pudo registrar la reserva en la base de datos:", error);
        });

        setTimeout(() => {
            gatewayModal.style.display = 'none';

            // Mostrar Voucher de Reserva
            showReservationTicket();
        }, 300);

    }, 2200); // 2.2 segundos de simulación de procesamiento bancario
};

// --- 5. Voucher de Reserva Digital y QR ---
const voucherModal = document.getElementById('modal-voucher');
const closeVoucherBtn = document.querySelector('.close-voucher-modal');
const btnPrintTicket = document.getElementById('btn-print-ticket');

if (closeVoucherBtn) {
    closeVoucherBtn.addEventListener('click', () => {
        voucherModal.classList.remove('show');
        setTimeout(() => {
            voucherModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
    });
}

const showReservationTicket = () => {
    const product = checkoutState.product;
    const totals = calculateTotals();

    // Generar ID de Reserva Aleatorio
    const ticketId = 'EC-' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('ticket-id').textContent = ticketId;

    // Inyectar datos
    document.getElementById('t-title').textContent = product.title;
    document.getElementById('t-category').textContent = product.category;

    const isLodgingTicket = product.category === 'alojamiento' || (product.priceType === 'night' && product.category !== 'pasadia' && product.category !== 'deportes');
    if (isLodgingTicket) {
        document.getElementById('t-date').textContent = `${checkoutState.checkin} al ${checkoutState.checkout} (${totals.nights} n)`;
    } else if (product.category === 'paquetes') {
        const pkgN = getPackageNights(product);
        document.getElementById('t-date').textContent = `${checkoutState.checkin} al ${checkoutState.checkout} (${pkgN} n / ${pkgN + 1} d)`;
    } else {
        document.getElementById('t-date').textContent = checkoutState.singleDate;
    }

    document.getElementById('t-guests').textContent = `${checkoutState.guests} Adulto(s) ${checkoutState.children > 0 ? `, ${checkoutState.children} Niños` : ''}`;
    document.getElementById('t-client').textContent = checkoutState.customer.name;
    document.getElementById('t-contact').textContent = checkoutState.customer.phone;

    // Addons list
    const addonsLbl = document.getElementById('t-addons');
    const addonsRow = document.getElementById('t-addons-row');
    if (checkoutState.addons.length > 0) {
        addonsRow.style.display = 'flex';
        const addonNames = checkoutState.addons.map(id => window.BookingData.getAddonDetails(id).name);
        addonsLbl.textContent = addonNames.join(', ');
    } else {
        addonsRow.style.display = 'none';
    }

    document.getElementById('t-price').textContent = `$${totals.finalTotal.toLocaleString('es-CO')} COP`;

    // Generar QR Dinámico de QRServer
    const qrImg = document.getElementById('t-qr');
    const qrDataString = `Conexion Eco Calima\nTicket: ${ticketId}\nCliente: ${checkoutState.customer.name}\nPlan: ${product.title}\nTotal: $${totals.finalTotal.toLocaleString('es-CO')} COP`;
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrDataString)}`;

    // Mostrar Voucher Modal
    voucherModal.style.display = 'block';
    setTimeout(() => voucherModal.classList.add('show'), 10);
    document.body.style.overflow = 'hidden';
};

// Imprimir Voucher
if (btnPrintTicket) {
    btnPrintTicket.addEventListener('click', () => {
        window.print();
    });
}

// --- 6. Función para Cerrar Modal Base ---
if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
}
window.addEventListener('click', (event) => {
    if (event.target === modalBase) {
        closeModal();
    }
});

function closeModal() {
    if (!modalBase) return;

    modalBase.classList.remove('show');
    setTimeout(() => {
        modalBase.classList.remove('booking-modal-open');
        modalBase.style.display = 'none';
        // Solo restaurar scroll si los otros modales no están abiertos
        if (gatewayModal.style.display !== 'block' && voucherModal.style.display !== 'block') {
            document.body.style.overflow = 'auto';
        }
    }, 300);
}

// --- 7. Modal de Términos Legales y Sostenibilidad ---
const modalLegal = document.getElementById('modal-legal');
const closeLegalBtn = modalLegal ? modalLegal.querySelector('.close-legal-modal') : null;
const legalLinks = document.querySelectorAll('.footer-legal-link');
const legalTabs = modalLegal ? modalLegal.querySelectorAll('.legal-tab') : [];
const legalTabContents = modalLegal ? modalLegal.querySelectorAll('.legal-tab-content') : [];

const openLegalModal = (e) => {
    if (e) e.preventDefault();
    if (!modalLegal) return;
    modalLegal.style.display = 'block';
    setTimeout(() => modalLegal.classList.add('show'), 10);
    document.body.style.overflow = 'hidden';
};

const closeLegalModal = () => {
    if (!modalLegal) return;
    modalLegal.classList.remove('show');
    setTimeout(() => {
        modalLegal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
};

legalLinks.forEach(link => {
    link.addEventListener('click', openLegalModal);
});

if (closeLegalBtn) {
    closeLegalBtn.addEventListener('click', closeLegalModal);
}

window.addEventListener('click', (event) => {
    if (event.target === modalLegal) {
        closeLegalModal();
    }
});

legalTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const targetTab = tab.getAttribute('data-tab');

        legalTabs.forEach(t => t.classList.remove('active'));
        legalTabContents.forEach(content => content.classList.remove('active'));

        tab.classList.add('active');
        const targetContent = document.getElementById(targetTab);
        if (targetContent) {
            targetContent.classList.add('active');
        }
    });
});

// --- 8. Slider Interactivo de Testimonios ---
const testimoniosSlider = document.getElementById('testimonios-slider');
const prevTestimoniosBtn = document.querySelector('.prev-testimonios');
const nextTestimoniosBtn = document.querySelector('.next-testimonios');
if (testimoniosSlider && prevTestimoniosBtn && nextTestimoniosBtn) {
    prevTestimoniosBtn.addEventListener('click', () => {
        testimoniosSlider.scrollBy({ left: -320, behavior: 'smooth' });
    });
    nextTestimoniosBtn.addEventListener('click', () => {
        testimoniosSlider.scrollBy({ left: 320, behavior: 'smooth' });
    });
}

// --- 9. Gestor de Cotización & Reserva Airbnb Luxe (#contacto) ---
const contactBookingForm = document.getElementById('booking-form');
const contactFeedback = document.getElementById('form-feedback');
const feedbackWhatsappLink = document.getElementById('feedback-whatsapp-link');
const btnResetContact = document.getElementById('btn-reset-form');
const formDateInput = document.getElementById('form-date');

if (formDateInput) {
    formDateInput.min = new Date().toISOString().split('T')[0];
}

if (contactBookingForm && contactFeedback) {
    contactBookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('form-name')?.value.trim() || 'Viajero';
        const phone = document.getElementById('form-phone')?.value.trim() || 'No especificado';
        const email = document.getElementById('form-email')?.value.trim() || 'No especificado';
        const planSelect = document.getElementById('form-plan');
        const plan = planSelect ? (planSelect.options[planSelect.selectedIndex]?.text || planSelect.value) : 'Plan no especificado';
        const guests = document.getElementById('form-guests')?.value || '2 personas';
        const date = document.getElementById('form-date')?.value || 'Por definir';
        const message = document.getElementById('form-message')?.value.trim() || 'Sin notas adicionales';

        // Armar mensaje directo y limpio para WhatsApp
        const waText = `🌿 *Solicitud de Cotización - Conexión Eco Calima*\n\n` +
            `👤 *Nombre:* ${name}\n` +
            `📱 *WhatsApp:* ${phone}\n` +
            `✉️ *Correo:* ${email}\n` +
            `✨ *Plan de Interés:* ${plan}\n` +
            `👥 *Viajeros:* ${guests}\n` +
            `📅 *Fecha Estimada:* ${date}\n` +
            `📝 *Requerimientos:* ${message}\n\n` +
            `_Hola Eco Calima, quedo atento a su confirmación de disponibilidad e itinerario._`;

        const waUrl = `https://wa.me/573158191414?text=${encodeURIComponent(waText)}`;

        if (feedbackWhatsappLink) {
            feedbackWhatsappLink.href = waUrl;
        }

        // Transición elegante de formulario a estado de éxito
        contactBookingForm.style.display = 'none';
        contactFeedback.classList.remove('hidden');

        // Abrir WhatsApp en pestaña nueva
        try {
            window.open(waUrl, '_blank');
        } catch (err) {
            console.log('Popup prevented, user can click the direct WhatsApp button.');
        }
    });

    if (btnResetContact) {
        btnResetContact.addEventListener('click', () => {
            contactBookingForm.reset();
            contactBookingForm.style.display = 'flex';
            contactFeedback.classList.add('hidden');
        });
    }
}

// Inicializar explorer al cargar
initExplorer();
initBookingPage();
});




// ==========================================================================
// INTERACCIÓN DEL ECOSISTEMA DE ALIADOS (#aliados-showcase)
// ==========================================================================
function initPartnerEcosystem() {
    const partnerTabs = document.querySelectorAll('.partner-market-tab');
    const subfilterPills = document.querySelectorAll('.subfilter-pill');
    const cards = document.querySelectorAll('.partner-inventory-card');
    const bannerLaHuerta = document.getElementById('partner-banner-la-huerta');
    const bannerMystic = document.getElementById('partner-banner-mystic');
    const countDisplay = document.getElementById('partner-visible-count');
    const noResults = document.getElementById('partner-no-results');
    const resetBtn = document.getElementById('btn-reset-partner-filters');

    if (!cards.length) return;

    let activePartner = 'all';
    let activeSubfilter = 'all';

    function filterCards() {
        let visibleCount = 0;

        cards.forEach(card => {
            const cardPartner = card.getAttribute('data-partner');
            const cardSubfilter = card.getAttribute('data-subfilter');

            const partnerMatch = (activePartner === 'all' || cardPartner === activePartner);
            const subfilterMatch = (activeSubfilter === 'all' || cardSubfilter === activeSubfilter);

            if (partnerMatch && subfilterMatch) {
                card.classList.remove('hidden');
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        // Actualizar contador
        if (countDisplay) {
            countDisplay.textContent = visibleCount;
        }

        // Mostrar u ocultar banners contextuales
        if (bannerLaHuerta && bannerMystic) {
            if (activePartner === 'all') {
                bannerLaHuerta.classList.remove('hidden');
                bannerMystic.classList.remove('hidden');
            } else if (activePartner === 'la-huerta-hotel') {
                bannerLaHuerta.classList.remove('hidden');
                bannerMystic.classList.add('hidden');
            } else if (activePartner === 'mystic-paradise') {
                bannerLaHuerta.classList.add('hidden');
                bannerMystic.classList.remove('hidden');
            }
        }

        // Fallback si no hay resultados
        if (noResults) {
            noResults.style.display = (visibleCount === 0) ? 'block' : 'none';
        }
    }

    partnerTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            partnerTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            activePartner = tab.getAttribute('data-partner-tab');
            filterCards();
        });
    });

    subfilterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            subfilterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');

            activeSubfilter = pill.getAttribute('data-subfilter');
            filterCards();
        });
    });

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            activePartner = 'all';
            activeSubfilter = 'all';

            partnerTabs.forEach((t, idx) => {
                t.classList.toggle('active', idx === 0);
                t.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
            });
            subfilterPills.forEach((p, idx) => {
                p.classList.toggle('active', idx === 0);
            });

            filterCards();
        });
    }

    // Inicializar filtro
    filterCards();
}

// Inicializar al cargar el DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPartnerEcosystem);
} else {
    initPartnerEcosystem();
}
