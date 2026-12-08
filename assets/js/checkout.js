/**
 * ECO CONEXIÓN CALIMA - CONTROLADOR DE CHECKOUT INTELIGENTE
 * Gestión de datos del cliente, pasarelas de pago, cálculo en vivo y voucher de confirmación.
 */

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Estado Reactivo del Checkout
    const state = {
        product: null,
        checkin: '',
        checkout: '',
        singleDate: '',
        guests: 2,
        children: 0,
        addons: [],
        paymentMethod: 'gateway', // 'gateway', 'whatsapp'
        colombiaData: [],
        totals: {
            nights: 1,
            basePrice: 0,
            adultTotal: 0,
            childTotal: 0,
            addonsTotal: 0,
            finalTotal: 0
        }
    };

    // 2. Elementos Clave del DOM
    const els = {
        // Formulario Titular
        firstName: document.getElementById('cust-firstname'),
        lastName: document.getElementById('cust-lastname'),
        docType: document.getElementById('cust-doctype'),
        docNum: document.getElementById('cust-docnum'),
        dob: document.getElementById('cust-dob'),
        phone: document.getElementById('cust-phone'),
        email: document.getElementById('cust-email'),
        country: document.getElementById('cust-country'),
        deptWrapper: document.getElementById('dept-wrapper'),
        cityWrapper: document.getElementById('city-wrapper'),
        foreignCityWrapper: document.getElementById('foreign-city-wrapper'),
        dept: document.getElementById('cust-dept'),
        city: document.getElementById('cust-city'),
        foreignCity: document.getElementById('cust-foreign-city'),
        notes: document.getElementById('cust-notes'),
        termsCheckbox: document.getElementById('terms-agreement'),

        // Métodos de Pago
        pmCards: document.querySelectorAll('.pm-radio-card'),
        panelCard: document.getElementById('panel-card'),
        panelPse: document.getElementById('panel-pse'),
        panelNequi: document.getElementById('panel-nequi'),
        panelWhatsapp: document.getElementById('panel-whatsapp'),

        // Live Credit Card Elements
        cardNumInput: document.getElementById('card-number-input'),
        cardHolderInput: document.getElementById('card-holder-input'),
        cardExpInput: document.getElementById('card-exp-input'),
        cardCvvInput: document.getElementById('card-cvv-input'),
        cardInstallments: document.getElementById('card-installments'),
        liveCardNum: document.getElementById('live-card-number'),
        liveCardHolder: document.getElementById('live-card-holder'),
        liveCardExp: document.getElementById('live-card-exp'),
        liveCardBrand: document.getElementById('live-card-brand'),

        // PSE Elements
        pseBankSelect: document.getElementById('pse-bank-select'),
        pseChips: document.querySelectorAll('.pse-bank-chip'),

        // Resumen
        summaryImg: document.getElementById('summary-product-img'),
        summaryCat: document.getElementById('summary-product-cat'),
        summaryTitle: document.getElementById('summary-product-title'),
        summaryRating: document.getElementById('summary-product-rating'),
        summaryDatesVal: document.getElementById('summary-dates-val'),
        summaryGuestsVal: document.getElementById('summary-guests-val'),
        summaryNightsVal: document.getElementById('summary-nights-val'),
        summaryRateTitle: document.getElementById('summary-rate-title'),
        summaryBasePriceVal: document.getElementById('summary-base-price-val'),
        summaryDiscountRow: document.getElementById('summary-discount-row'),
        summaryDiscountVal: document.getElementById('summary-discount-val'),
        summaryAddonsList: document.getElementById('summary-addons-list'),
        summaryTotalVal: document.getElementById('summary-total-val'),
        btnSubmit: document.getElementById('btn-submit-checkout'),
        btnSubmitLabel: document.getElementById('btn-submit-label'),

        // Modales
        btnEditDates: document.getElementById('btn-edit-dates'),
        modalEdit: document.getElementById('modal-edit-dates'),
        closeModalEdit: document.getElementById('close-modal-edit'),
        editCheckin: document.getElementById('edit-checkin'),
        editCheckout: document.getElementById('edit-checkout'),
        editSingleDate: document.getElementById('edit-singledate'),
        editGuests: document.getElementById('edit-guests'),
        editChildren: document.getElementById('edit-children'),
        btnSaveDates: document.getElementById('btn-save-dates'),

        // Voucher Confirmación
        voucherModal: document.getElementById('voucher-modal'),
        closeVoucherModal: document.getElementById('close-voucher-modal'),
        voucherCode: document.getElementById('voucher-code'),
        voucherProductTitle: document.getElementById('voucher-product-title'),
        voucherDates: document.getElementById('voucher-dates'),
        voucherGuests: document.getElementById('voucher-guests'),
        voucherCategory: document.getElementById('voucher-category'),
        voucherHolderName: document.getElementById('voucher-holder-name'),
        voucherHolderDoc: document.getElementById('voucher-holder-doc'),
        voucherHolderPhone: document.getElementById('voucher-holder-phone'),
        voucherPaymentMethod: document.getElementById('voucher-payment-method'),
        voucherTotal: document.getElementById('voucher-total'),
        voucherQrImg: document.getElementById('voucher-qr-img'),
        btnPrintVoucher: document.getElementById('btn-print-voucher'),
        btnShareWhatsappVoucher: document.getElementById('btn-share-whatsapp-voucher')
    };

    // 3. Formateador de Moneda Colombiana
    const formatCOP = (num) => {
        return '$' + Math.round(num || 0).toLocaleString('es-CO') + ' COP';
    };

    // 4. Cargar Base de Datos y Colombia Data
    const loadInitialData = async () => {
        // Asegurar inicialización de BookingData
        if (window.BookingData && typeof window.BookingData.init === 'function') {
            await window.BookingData.init();
        }

        // Cargar datos de departamentos y municipios de Colombia
        try {
            const resp = await fetch('assets/js/colombia-data.json');
            if (resp.ok) {
                state.colombiaData = await resp.json();
                populateDepartments();
            }
        } catch (e) {
            console.warn("No se pudo cargar colombia-data.json localmente:", e);
        }
    };

    // Poblar Selector de Departamentos
    const populateDepartments = () => {
        if (!els.dept || !state.colombiaData.length) return;
        els.dept.innerHTML = '<option value="" disabled selected>Selecciona departamento</option>';
        state.colombiaData.forEach(d => {
            const opt = document.createElement('option');
            opt.value = d.departamento;
            opt.textContent = d.departamento;
            els.dept.appendChild(opt);
        });
    };

    // Evento Cambio de Departamento -> Poblar Municipios
    if (els.dept) {
        els.dept.addEventListener('change', () => {
            const selectedDept = els.dept.value;
            if (!els.city || !state.colombiaData.length) return;
            els.city.innerHTML = '<option value="" disabled selected>Selecciona municipio</option>';

            const found = state.colombiaData.find(d => d.departamento === selectedDept);
            if (found && found.ciudades) {
                found.ciudades.forEach(c => {
                    const opt = document.createElement('option');
                    opt.value = c;
                    opt.textContent = c;
                    els.city.appendChild(opt);
                });
            }
        });
    }

    // Evento Cambio de País
    if (els.country) {
        els.country.addEventListener('change', () => {
            const isCol = els.country.value === 'Colombia';
            if (els.deptWrapper) els.deptWrapper.style.display = isCol ? 'flex' : 'none';
            if (els.cityWrapper) els.cityWrapper.style.display = isCol ? 'flex' : 'none';
            if (els.foreignCityWrapper) els.foreignCityWrapper.style.display = isCol ? 'none' : 'flex';
        });
    }

    // 5. Cargar Producto y Parámetros desde URL o Almacenamiento Local
    const resolveProductAndState = () => {
        const urlParams = new URLSearchParams(window.location.search);
        let prodId = urlParams.get('product') || urlParams.get('id');

        // Leer estado guardado en sesión
        let savedState = null;
        try {
            const raw = sessionStorage.getItem('ecocalima_checkout_state') || localStorage.getItem('ecocalima_checkout_state');
            if (raw) savedState = JSON.parse(raw);
        } catch (e) { }

        if (!prodId && savedState && savedState.product) {
            prodId = savedState.product.id || savedState.product;
        }

        // Obtener catálogo de productos
        let allProducts = [];
        if (window.BookingData && typeof window.BookingData.getProducts === 'function') {
            allProducts = window.BookingData.getProducts();
        }

        // Buscar producto solicitado
        let product = null;
        if (prodId && allProducts.length > 0) {
            product = allProducts.find(p => String(p.id) === String(prodId));
        }

        // Fallback al primer producto destacado o muestra de seguridad
        if (!product) {
            if (allProducts.length > 0) {
                product = allProducts[0];
            } else {
                product = {
                    id: 'glamping-altavista',
                    title: 'Glamping Altavista Lago Calima',
                    category: 'alojamiento',
                    price: 280000,
                    priceType: 'night',
                    image: 'assets/PAISAJE-LAGO-CALIMA.webp',
                    rating: 4.9,
                    reviewsCount: 38,
                    maxGuests: 6,
                    childDiscountRate: 0.35,
                    description: 'Vista panorámica al Lago Calima, jacuzzi con hidromasajes y ambiente exclusivo.'
                };
            }
        }

        state.product = product;

        // Extraer fechas de URL o Sesión
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const formatDate = (d) => d.toISOString().split('T')[0];

        state.checkin = urlParams.get('checkin') || (savedState && savedState.checkin) || formatDate(today);
        state.checkout = urlParams.get('checkout') || (savedState && savedState.checkout) || formatDate(tomorrow);
        state.singleDate = urlParams.get('date') || (savedState && savedState.singleDate) || formatDate(today);
        state.guests = parseInt(urlParams.get('guests') || (savedState && savedState.guests) || '2', 10);
        state.children = parseInt(urlParams.get('children') || (savedState && savedState.children) || '0', 10);

        // Prellenar datos de cliente si venían en sesión
        if (savedState && savedState.customer) {
            const c = savedState.customer;
            if (els.firstName && c.name) {
                const parts = c.name.split(' ');
                els.firstName.value = parts[0] || '';
                if (els.lastName) els.lastName.value = parts.slice(1).join(' ') || '';
            }
            if (els.phone && c.phone) els.phone.value = c.phone;
            if (els.email && c.email) els.email.value = c.email;
            if (els.docNum && c.docNum) els.docNum.value = c.docNum;
            if (els.docType && c.docType) els.docType.value = c.docType;
        }

        calculateAndRender();
    };

    // 6. Motor de Cálculo de Totales
    const calculateTotals = () => {
        const prod = state.product;
        if (!prod) return;

        const isLodgingOrPack = prod.category === 'alojamiento' || prod.category === 'paquetes' || prod.priceType === 'night';
        let nights = 1;

        if (isLodgingOrPack) {
            const d1 = new Date(state.checkin);
            const d2 = new Date(state.checkout);
            const diffTime = Math.abs(d2 - d1);
            nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
        }

        let baseTotal = 0;
        let adultTotal = 0;
        let childTotal = 0;

        const pCfg = prod.pricingConfig;

        if (prod.priceType === 'night' && prod.category === 'alojamiento') {
            // Alojamiento se cobra por noche completo para la capacidad
            baseTotal = prod.price * nights;
            adultTotal = baseTotal;
        } else if (pCfg && (pCfg.model === 'only_couples' || pCfg.onlyCouples)) {
            const couplePrice = pCfg.couplePrice || prod.price;
            const couplesCount = Math.ceil((state.guests + state.children) / 2);
            baseTotal = couplePrice * couplesCount * nights;
            adultTotal = baseTotal;
        } else if (pCfg && pCfg.model === 'package_couple_or_group') {
            if (state.guests <= 2 && state.children === 0) {
                baseTotal = (pCfg.couplePrice || prod.price);
                adultTotal = baseTotal;
            } else {
                baseTotal = (pCfg.personPrice || prod.price) * (state.guests + state.children);
                adultTotal = baseTotal;
            }
        } else {
            // Pasadías y deportes por persona con descuento infantil
            const unitPrice = prod.price;
            adultTotal = unitPrice * state.guests;
            const discountRate = prod.childDiscountRate !== undefined ? prod.childDiscountRate : 0.35;
            const childUnitPrice = unitPrice * (1 - discountRate);
            childTotal = Math.round(childUnitPrice * state.children);
            baseTotal = adultTotal + childTotal;
        }

        const finalTotal = baseTotal;

        state.totals = {
            nights,
            baseTotal,
            adultTotal,
            childTotal,
            finalTotal
        };
    };

    // 7. Renderizar Resumen y UI
    const calculateAndRender = () => {
        calculateTotals();
        const prod = state.product;
        const totals = state.totals;

        if (!prod) return;

        // 1. Cabecera del Resumen
        if (els.summaryImg) {
            els.summaryImg.src = prod.image || 'assets/PAISAJE-LAGO-CALIMA.webp';
            els.summaryImg.onerror = () => { els.summaryImg.src = 'assets/PAISAJE-LAGO-CALIMA.webp'; };
        }
        if (els.summaryCat) els.summaryCat.textContent = prod.category.toUpperCase();
        if (els.summaryTitle) els.summaryTitle.textContent = prod.title;
        if (els.summaryRating) els.summaryRating.innerHTML = `
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#dfa135"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            <strong>${(prod.rating || 4.9).toFixed(1)}</strong> · <span>(${prod.reviewsCount || prod.reviews_count || 42} reseñas)</span>
        `;

        // 2. Metadatos de Fechas
        const isMultiDay = prod.category === 'alojamiento' || prod.category === 'paquetes' || prod.priceType === 'night';
        if (els.summaryDatesVal) {
            if (isMultiDay) {
                els.summaryDatesVal.textContent = `${state.checkin} al ${state.checkout}`;
                if (els.summaryNightsVal) els.summaryNightsVal.textContent = `${totals.nights} ${totals.nights === 1 ? 'Noche' : 'Noches'}`;
            } else {
                els.summaryDatesVal.textContent = state.singleDate;
                if (els.summaryNightsVal) els.summaryNightsVal.textContent = '1 Día';
            }
        }

        // 3. Viajeros
        if (els.summaryGuestsVal) {
            let travelersStr = `${state.guests} ${state.guests === 1 ? 'Adulto' : 'Adultos'}`;
            if (state.children > 0) {
                travelersStr += ` · ${state.children} ${state.children === 1 ? 'Niño' : 'Niños'}`;
            }
            els.summaryGuestsVal.textContent = travelersStr;
        }

        // 4. Desglose de Precios
        if (els.summaryRateTitle) {
            if (isMultiDay) {
                els.summaryRateTitle.textContent = `Tarifa por ${totals.nights} ${totals.nights === 1 ? 'noche' : 'noches'}`;
            } else {
                els.summaryRateTitle.textContent = `Tarifa (${state.guests} adultos)`;
            }
        }

        if (els.summaryBasePriceVal) {
            els.summaryBasePriceVal.textContent = formatCOP(totals.baseTotal);
        }

        if (els.summaryDiscountRow) {
            if (state.children > 0 && prod.childDiscountRate > 0) {
                els.summaryDiscountRow.style.display = 'flex';
                const discountAmount = (prod.price * prod.childDiscountRate) * state.children;
                if (els.summaryDiscountVal) els.summaryDiscountVal.textContent = `-${formatCOP(discountAmount)}`;
            } else {
                els.summaryDiscountRow.style.display = 'none';
            }
        }

        // 5. Total
        if (els.summaryTotalVal) {
            els.summaryTotalVal.textContent = formatCOP(totals.finalTotal);
        }

        // Actualizar Montos en el Showcase Hero y Timeline Gráfico
        const dynGatewayTotal = document.getElementById('dyn-gateway-total');
        const dynWhatsappHalf = document.getElementById('dyn-whatsapp-half');
        const dynSplitStep1 = document.getElementById('dyn-split-step1');
        const dynSplitStep2 = document.getElementById('dyn-split-step2');

        const halfAmount = Math.round(totals.finalTotal * 0.5);
        const remainingAmount = totals.finalTotal - halfAmount;

        if (dynGatewayTotal) dynGatewayTotal.textContent = formatCOP(totals.finalTotal);
        if (dynWhatsappHalf) dynWhatsappHalf.textContent = formatCOP(halfAmount) + ' hoy';
        if (dynSplitStep1) dynSplitStep1.textContent = formatCOP(halfAmount);
        if (dynSplitStep2) dynSplitStep2.textContent = formatCOP(remainingAmount);

        // 6. Botón de Acción Principal
        updateSubmitButtonLabel();
    };

    // Actualizar Texto y Estilo Dinámico del Botón de Envío
    const updateSubmitButtonLabel = () => {
        const totalStr = formatCOP(state.totals.finalTotal);
        const halfStr = formatCOP(Math.round(state.totals.finalTotal * 0.5));

        const btn = els.btnSubmit;
        const labelEl = els.btnSubmitLabel;
        const subEl = document.getElementById('btn-submit-sub');
        const priceEl = document.getElementById('btn-submit-price');
        const iconEl = document.getElementById('btn-submit-icon');

        if (!btn || !labelEl) return;

        if (state.paymentMethod === 'whatsapp') {
            btn.classList.remove('mode-gateway');
            btn.classList.add('mode-whatsapp');

            labelEl.textContent = 'Reservar con Anticipo';
            if (subEl) {
                subEl.innerHTML = `
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>50% de anticipo · Saldo restante al llegar</span>
                `;
            }
            if (priceEl) priceEl.textContent = halfStr;
            if (iconEl) {
                iconEl.innerHTML = `
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                        <path d="M11.95 2C6.448 2 2 6.448 2 11.95c0 1.862.518 3.6 1.421 5.082L2 22l5.104-1.397A9.9 9.9 0 0 0 11.95 22C17.452 22 22 17.552 22 11.95 22 6.448 17.452 2 11.95 2zm0 18.087a8.04 8.04 0 0 1-4.09-1.118l-.294-.174-3.028.828.844-3.003-.192-.31A8.07 8.07 0 0 1 3.913 11.95c0-4.43 3.607-8.037 8.037-8.037 4.43 0 8.037 3.607 8.037 8.037 0 4.43-3.607 8.037-8.037 8.037z"/>
                    </svg>
                `;
            }
        } else {
            btn.classList.remove('mode-whatsapp');
            btn.classList.add('mode-gateway');

            labelEl.textContent = 'Continuar al Pago';
            if (subEl) {
                subEl.innerHTML = `
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    <span>Pasarela SSL 256-bit · Confirmación Inmediata</span>
                `;
            }
            if (priceEl) priceEl.textContent = totalStr;
            if (iconEl) {
                iconEl.innerHTML = `
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                `;
            }
        }
    };

    // 8. Selector Interactivo de Modalidad de Pago (Pasarela Segura vs WhatsApp VIP)
    const setupPaymentMethodTabs = () => {
        const selectMethod = (card) => {
            const method = card.getAttribute('data-method') || 'gateway';
            state.paymentMethod = method;

            // Actualizar estado visual y atributos de accesibilidad
            els.pmCards.forEach(c => {
                c.classList.remove('selected');
                c.setAttribute('aria-checked', 'false');
            });
            card.classList.add('selected');
            card.setAttribute('aria-checked', 'true');

            // Mostrar el panel de información correspondiente
            const gatewayBox = document.getElementById('gateway-info-box');
            const whatsappBox = document.getElementById('whatsapp-info-box');

            if (gatewayBox) gatewayBox.style.display = (method === 'gateway') ? 'block' : 'none';
            if (whatsappBox) whatsappBox.style.display = (method === 'whatsapp') ? 'block' : 'none';

            updateSubmitButtonLabel();
        };

        els.pmCards.forEach(card => {
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'radio');
            card.setAttribute('aria-checked', card.classList.contains('selected') ? 'true' : 'false');

            card.addEventListener('click', () => selectMethod(card));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectMethod(card);
                }
            });
        });
    };

    // 10. Modal de Modificación Rápida de Fechas
    const setupEditModal = () => {
        if (!els.btnEditDates || !els.modalEdit) return;

        els.btnEditDates.addEventListener('click', () => {
            if (els.editCheckin) els.editCheckin.value = state.checkin;
            if (els.editCheckout) els.editCheckout.value = state.checkout;
            if (els.editSingleDate) els.editSingleDate.value = state.singleDate;
            if (els.editGuests) els.editGuests.value = state.guests;
            if (els.editChildren) els.editChildren.value = state.children;

            const isMultiDay = state.product.category === 'alojamiento' || state.product.category === 'paquetes' || state.product.priceType === 'night';
            const groupRange = document.getElementById('edit-group-range');
            const groupSingle = document.getElementById('edit-group-single');
            if (groupRange) groupRange.style.display = isMultiDay ? 'block' : 'none';
            if (groupSingle) groupSingle.style.display = isMultiDay ? 'none' : 'block';

            els.modalEdit.classList.add('show');
        });

        if (els.closeModalEdit) {
            els.closeModalEdit.addEventListener('click', () => {
                els.modalEdit.classList.remove('show');
            });
        }

        if (els.btnSaveDates) {
            els.btnSaveDates.addEventListener('click', () => {
                const isMultiDay = state.product.category === 'alojamiento' || state.product.category === 'paquetes' || state.product.priceType === 'night';
                if (isMultiDay) {
                    if (els.editCheckin) state.checkin = els.editCheckin.value;
                    if (els.editCheckout) state.checkout = els.editCheckout.value;
                } else {
                    if (els.editSingleDate) state.singleDate = els.editSingleDate.value;
                }
                if (els.editGuests) state.guests = parseInt(els.editGuests.value, 10) || 1;
                if (els.editChildren) state.children = parseInt(els.editChildren.value, 10) || 0;

                els.modalEdit.classList.remove('show');
                calculateAndRender();
            });
        }
    };

    // 11. Validación de Formulario en Tiempo Real
    const validateField = (inputEl, condition, errorMsg) => {
        const inputBox = inputEl.closest('.input-box');
        if (!inputBox) return condition;

        let errEl = inputBox.nextElementSibling;
        if (!errEl || !errEl.classList.contains('input-error-msg')) {
            errEl = document.createElement('span');
            errEl.className = 'input-error-msg';
            inputBox.parentNode.insertBefore(errEl, inputBox.nextSibling);
        }

        if (!condition) {
            inputBox.classList.add('has-error');
            inputBox.classList.remove('is-valid');
            errEl.textContent = errorMsg;
            errEl.style.display = 'block';
            return false;
        } else {
            inputBox.classList.remove('has-error');
            inputBox.classList.add('is-valid');
            errEl.style.display = 'none';
            return true;
        }
    };

    const validatePersonalData = () => {
        let isValid = true;

        if (els.firstName) {
            const ok = els.firstName.value.trim().length >= 2;
            if (!validateField(els.firstName, ok, 'Ingresa tu nombre')) isValid = false;
        }

        if (els.lastName) {
            const ok = els.lastName.value.trim().length >= 2;
            if (!validateField(els.lastName, ok, 'Ingresa tus apellidos')) isValid = false;
        }

        if (els.docNum) {
            const ok = els.docNum.value.trim().length >= 5;
            if (!validateField(els.docNum, ok, 'Número de documento inválido')) isValid = false;
        }

        if (els.phone) {
            const cleanPhone = els.phone.value.replace(/\D/g, '');
            const ok = cleanPhone.length >= 7;
            if (!validateField(els.phone, ok, 'Ingresa un número de celular o WhatsApp válido')) isValid = false;
        }

        if (els.email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const ok = emailRegex.test(els.email.value.trim());
            if (!validateField(els.email, ok, 'Ingresa un correo electrónico válido')) isValid = false;
        }

        if (els.country && els.country.value === 'Colombia') {
            if (els.dept && !els.dept.value) {
                validateField(els.dept, false, 'Selecciona departamento');
                isValid = false;
            } else if (els.dept) {
                validateField(els.dept, true, '');
            }

            if (els.city && !els.city.value) {
                validateField(els.city, false, 'Selecciona municipio');
                isValid = false;
            } else if (els.city) {
                validateField(els.city, true, '');
            }
        }

        if (els.termsCheckbox && !els.termsCheckbox.checked) {
            alert('Por favor acepta las políticas y términos de reserva para continuar.');
            els.termsCheckbox.focus();
            return false;
        }

        return isValid;
    };

    // 12. Procesar Confirmación de Reserva / Pago
    const handleCheckoutSubmit = async (e) => {
        if (e) e.preventDefault();

        // 1. Validar Datos
        if (!validatePersonalData()) {
            // Scroll suave hacia el primer error
            const firstError = document.querySelector('.input-box.has-error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Si el método es WhatsApp directo, enviar mensaje personalizado
        if (state.paymentMethod === 'whatsapp') {
            sendReservationByWhatsApp();
            return;
        }

        // Estado visual de procesamiento
        els.btnSubmit.disabled = true;
        const prevLabel = els.btnSubmitLabel.textContent;
        els.btnSubmitLabel.textContent = 'Conectando con Pasarela Segura...';

        // Simular latencia de pasarela bancaria oficial (1.4s) y guardar en DB
        setTimeout(async () => {
            const bookingCode = 'EC-' + Math.floor(100000 + Math.random() * 900000);
            const customerObj = {
                name: `${els.firstName.value.trim()} ${els.lastName.value.trim()}`,
                docType: els.docType ? els.docType.value : 'CC',
                docNum: els.docNum.value.trim(),
                dob: els.dob ? els.dob.value : '',
                phone: els.phone.value.trim(),
                email: els.email.value.trim(),
                country: els.country ? els.country.value : 'Colombia',
                department: els.dept ? els.dept.value : '',
                city: (els.country && els.country.value === 'Colombia') ? (els.city ? els.city.value : '') : (els.foreignCity ? els.foreignCity.value : ''),
                notes: els.notes ? els.notes.value.trim() : ''
            };

            // Intentar persistir en MySQL si la API está disponible
            if (window.BookingData && typeof window.BookingData.saveBooking === 'function') {
                const isMultiDay = state.product.category === 'alojamiento' || state.product.category === 'paquetes' || state.product.priceType === 'night';
                try {
                    await window.BookingData.saveBooking({
                        productId: state.product.id,
                        checkIn: isMultiDay ? state.checkin : state.singleDate,
                        checkOut: isMultiDay ? state.checkout : state.singleDate,
                        guests: state.guests,
                        children: state.children,
                        totalPrice: state.totals.finalTotal,
                        customerName: customerObj.name,
                        customerDocType: customerObj.docType,
                        customerDocNum: customerObj.docNum,
                        customerEmail: customerObj.email,
                        customerPhone: customerObj.phone,
                        customerDob: customerObj.dob,
                        customerNotes: customerObj.notes,
                        customerCountry: customerObj.country,
                        customerDepartment: customerObj.department,
                        customerCity: customerObj.city
                    });
                } catch (err) {
                    console.log("Modo offline o fallback de base de datos:", err);
                }
            }

            els.btnSubmit.disabled = false;
            els.btnSubmitLabel.textContent = prevLabel;

            // Mostrar Voucher Oficial
            showSuccessVoucher(bookingCode, customerObj);
        }, 1400);
    };

    // Envío por WhatsApp con cálculo de Anticipo 50%
    const sendReservationByWhatsApp = () => {
        const companyNumber = "573168251303";
        const prod = state.product;
        const totals = state.totals;
        const deposit50 = Math.round(totals.finalTotal * 0.5);
        const isMultiDay = prod.category === 'alojamiento' || prod.category === 'paquetes' || prod.priceType === 'night';

        let msg = `¡Hola *Conexión Eco Calima*! Deseo formalizar mi reserva:\n\n`;
        msg += `*Experiencia:* ${prod.title}\n`;
        msg += `*Categoría:* ${prod.category.toUpperCase()}\n`;

        if (isMultiDay) {
            msg += `*Estadía:* ${state.checkin} al ${state.checkout} (${totals.nights} noches)\n`;
        } else {
            msg += `*Fecha:* ${state.singleDate}\n`;
        }

        msg += `*Viajeros:* ${state.guests} Adultos${state.children > 0 ? `, ${state.children} Niños` : ''}\n\n`;
        msg += `*Titular:* ${els.firstName.value.trim()} ${els.lastName.value.trim()}\n`;
        msg += `*Documento:* ${els.docType.value} ${els.docNum.value.trim()}\n`;
        msg += `*WhatsApp:* ${els.phone.value.trim()}\n`;
        msg += `*Correo:* ${els.email.value.trim()}\n`;

        const locationStr = (els.country && els.country.value === 'Colombia')
            ? `${els.city ? els.city.value : ''}, ${els.dept ? els.dept.value : ''} (Colombia)`
            : `${els.foreignCity ? els.foreignCity.value : ''} (${els.country ? els.country.value : ''})`;
        msg += `*Origen:* ${locationStr}\n`;

        if (els.notes && els.notes.value.trim()) {
            msg += `*Notas:* ${els.notes.value.trim()}\n`;
        }

        msg += `\n*VALOR TOTAL:* ${formatCOP(totals.finalTotal)}\n`;
        msg += `*ANTICIPO DEL 50%:* ${formatCOP(deposit50)}\n`;
        msg += `_Solicito confirmación de cupo y los datos para realizar la transferencia del anticipo._`;

        const waUrl = `https://api.whatsapp.com/send?phone=${companyNumber}&text=${encodeURIComponent(msg)}`;
        window.open(waUrl, '_blank');
    };

    // 13. Mostrar Voucher / Boarding Pass
    const showSuccessVoucher = (bookingCode, customer) => {
        if (!els.voucherModal) return;

        const prod = state.product;
        const totals = state.totals;
        const isMultiDay = prod.category === 'alojamiento' || prod.category === 'paquetes' || prod.priceType === 'night';

        if (els.voucherCode) els.voucherCode.textContent = bookingCode;
        if (els.voucherProductTitle) els.voucherProductTitle.textContent = prod.title;
        if (els.voucherDates) {
            els.voucherDates.textContent = isMultiDay ? `${state.checkin} → ${state.checkout}` : state.singleDate;
        }
        if (els.voucherGuests) {
            els.voucherGuests.textContent = `${state.guests} Adultos ${state.children > 0 ? `+ ${state.children} Niños` : ''}`;
        }
        if (els.voucherCategory) els.voucherCategory.textContent = prod.category;
        if (els.voucherHolderName) els.voucherHolderName.textContent = customer.name;
        if (els.voucherHolderDoc) els.voucherHolderDoc.textContent = `${customer.docType} ${customer.docNum}`;
        if (els.voucherHolderPhone) els.voucherHolderPhone.textContent = customer.phone;
        if (els.voucherPaymentMethod) {
            const methodNames = {
                gateway: 'Pasarela Oficial de Pagos (En Línea)',
                card: 'Tarjeta de Crédito / Débito',
                pse: 'Débito Bancario PSE',
                nequi: 'Nequi / Daviplata',
                whatsapp: 'Reserva VIP WhatsApp (Anticipo 50%)'
            };
            els.voucherPaymentMethod.textContent = methodNames[state.paymentMethod] || 'Pasarela de Pagos Segura';
        }
        if (els.voucherTotal) els.voucherTotal.textContent = formatCOP(totals.finalTotal);

        // Generar Código QR de Verificación
        if (els.voucherQrImg) {
            const qrData = encodeURIComponent(`ECO-CALIMA-RESERVA:${bookingCode}|PROD:${prod.title}|TITULAR:${customer.name}|TOTAL:${totals.finalTotal}`);
            els.voucherQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrData}`;
        }

        // Acciones del Voucher
        if (els.btnPrintVoucher) {
            els.btnPrintVoucher.onclick = () => window.print();
        }

        if (els.btnShareWhatsappVoucher) {
            els.btnShareWhatsappVoucher.onclick = () => {
                const text = `¡Hola! Ya completé mi reserva con código *${bookingCode}* para *${prod.title}* en Eco Conexión Calima. Total: ${formatCOP(totals.finalTotal)}.`;
                window.open(`https://api.whatsapp.com/send?phone=573168251303&text=${encodeURIComponent(text)}`, '_blank');
            };
        }

        if (els.closeVoucherModal) {
            els.closeVoucherModal.onclick = () => {
                els.voucherModal.classList.remove('show');
                window.location.href = 'index.html';
            };
        }

        els.voucherModal.classList.add('show');
    };

    // Vincular Evento de Envío
    if (els.btnSubmit) {
        els.btnSubmit.addEventListener('click', handleCheckoutSubmit);
    }

    // Helper para añadir sugerencias rápidas a las notas con toggle activo
    window.addNoteChip = (chipText, element) => {
        if (!els.notes) return;
        const current = els.notes.value.trim();
        if (current.includes(chipText)) {
            // Deseleccionar y remover
            els.notes.value = current
                .replace(chipText, '')
                .replace(/\.\s*\./g, '.')
                .replace(/^\.\s*/, '')
                .replace(/\.\s*$/, '')
                .trim();
            if (element) element.classList.remove('active');
        } else {
            // Seleccionar y añadir
            els.notes.value = current ? `${current}. ${chipText}` : chipText;
            if (element) element.classList.add('active');
        }
        els.notes.dispatchEvent(new Event('input'));
    };

    // Inicializar Flujo
    await loadInitialData();
    resolveProductAndState();
    setupPaymentMethodTabs();
    setupEditModal();
});

