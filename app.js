document.addEventListener('DOMContentLoaded', () => {
    // Auth Logic
    const loginOverlay = document.getElementById('login-overlay');
    const appContainer = document.getElementById('app-container');
    const btnLogin = document.getElementById('btn-login');
    const btnLogout = document.getElementById('btn-logout');
    const loginUser = document.getElementById('login-user');
    const loginPass = document.getElementById('login-pass');
    const loginError = document.getElementById('login-error');

    function checkAuth() {
        if (localStorage.getItem('qm_logged_in') === 'true') {
            if (loginOverlay) loginOverlay.style.opacity = '0';
            setTimeout(() => {
                if (loginOverlay) loginOverlay.style.display = 'none';
                if (appContainer) {
                    appContainer.style.display = 'flex';
                    setTimeout(() => appContainer.style.opacity = '1', 50);
                }
            }, 500);
        } else {
            if (appContainer) {
                appContainer.style.display = 'none';
                appContainer.style.opacity = '0';
            }
            if (loginOverlay) {
                loginOverlay.style.display = 'flex';
                loginOverlay.style.opacity = '1';
            }
        }
    }

    if (btnLogin) {
        btnLogin.addEventListener('click', () => {
            if (loginUser.value === 'admin' && loginPass.value === 'admin123') {
                localStorage.setItem('qm_logged_in', 'true');
                loginError.style.display = 'none';
                checkAuth();
            } else {
                loginError.style.display = 'block';
                loginPass.value = '';
            }
        });
        
        loginPass.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                btnLogin.click();
            }
        });
    }

    if (btnLogout) {
        btnLogout.addEventListener('click', () => {
            localStorage.removeItem('qm_logged_in');
            loginUser.value = '';
            loginPass.value = '';
            loginError.style.display = 'none';
            checkAuth();
        });
    }

    checkAuth();
    
    const itemsTbody = document.getElementById('items-tbody');
    const btnAddItem = document.getElementById('btn-add-item');
    const taxRateInput = document.getElementById('tax-rate');

    // Summary elements
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryTax = document.getElementById('summary-tax');
    const summaryTotal = document.getElementById('summary-total');
    const currencyLabel = document.getElementById('currency-label');

    // Settings elements
    const settingsCompany = document.getElementById('settings-company');
    const settingsCurrency = document.getElementById('settings-currency');
    const settingsTax = document.getElementById('settings-tax');
    const settingsFooter = document.getElementById('settings-footer');
    const btnSaveSettings = document.getElementById('btn-save-settings');
    const settingsLogo = document.getElementById('settings-logo');
    const settingsLogoPreview = document.getElementById('settings-logo-preview');

    // Mocks / Starter data
    let items = JSON.parse(localStorage.getItem('qm_items')) || [
        { id: generateId(), name: 'Consultoría Estratégica AI', quantity: 1, price: 1500, discount: 0 },
        { id: generateId(), name: 'Desarrollo Frontend React', quantity: 2, price: 800, discount: 100 }
    ];

    // Load Settings from LocalStorage
    const savedCompany = localStorage.getItem('qm_company');
    const savedCurrency = localStorage.getItem('qm_currency');
    const savedTax = localStorage.getItem('qm_tax');
    const savedLogo = localStorage.getItem('qm_logo');
    const savedFooter = localStorage.getItem('qm_footer');

    if (savedCompany && settingsCompany) settingsCompany.value = savedCompany;
    if (savedCurrency && settingsCurrency) settingsCurrency.value = savedCurrency;
    if (savedTax && settingsTax) settingsTax.value = savedTax;
    if (savedFooter && settingsFooter) settingsFooter.value = savedFooter;

    if (savedLogo && settingsLogoPreview) {
        settingsLogoPreview.src = savedLogo;
        settingsLogoPreview.style.display = 'block';
    }

    if (settingsLogo) {
        settingsLogo.addEventListener('change', function (e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function (event) {
                    settingsLogoPreview.src = event.target.result;
                    settingsLogoPreview.style.display = 'block';
                };
                reader.readAsDataURL(file);
            } else {
                settingsLogoPreview.src = '';
                settingsLogoPreview.style.display = 'none';
            }
        });
    }

    if (savedTax && taxRateInput) taxRateInput.value = savedTax;
    if (savedCurrency && currencyLabel) currencyLabel.innerText = savedCurrency;

    let mockCustomers = JSON.parse(localStorage.getItem('qm_customers')) || [
        { id: 1, name: 'Acme Corporation', contact: 'Juan Pérez', email: 'contacto@acme.com', phone: '+1 555-0198' },
        { id: 2, name: 'Globex Inc.', contact: 'María López', email: 'admin@globex.com', phone: '+1 555-5555' },
        { id: 3, name: 'Stark Industries', contact: 'Tony Stark', email: 'tony@stark.com', phone: '+1 555-3000' },
        { id: 4, name: 'Wayne Enterprises', contact: 'Bruce Wayne', email: 'bruce@wayne.com', phone: '+1 555-1010' }
    ];

    let mockServices = JSON.parse(localStorage.getItem('qm_services')) || [
        { id: 1, name: 'Consultoría Estratégica AI', desc: 'Análisis de procesos e integración de IA', price: 1500 },
        { id: 2, name: 'Desarrollo Frontend React', desc: 'Fase inicial de prototipos en React', price: 800 },
        { id: 3, name: 'Mantenimiento Mensual', desc: 'Soporte y corrección de bugs', price: 300 }
    ];

    let mockQuotes = JSON.parse(localStorage.getItem('qm_quotes')) || [];

    function saveItems() {
        localStorage.setItem('qm_items', JSON.stringify(items));
    }

    function saveCustomers() {
        localStorage.setItem('qm_customers', JSON.stringify(mockCustomers));
    }

    function saveServices() {
        localStorage.setItem('qm_services', JSON.stringify(mockServices));
    }

    function saveQuotes() {
        localStorage.setItem('qm_quotes', JSON.stringify(mockQuotes));
    }

    function generateId() {
        return Math.random().toString(36).substr(2, 9);
    }

    function formatCurrency(amount) {
        const currency = settingsCurrency ? settingsCurrency.value : 'USD';

        if (currency === 'UF') {
            return `UF ${new Intl.NumberFormat('es-CL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)}`;
        }

        const locale = currency === 'CLP' ? 'es-CL' : 'en-US';

        try {
            return new Intl.NumberFormat(locale, {
                style: 'currency',
                currency: currency
            }).format(amount);
        } catch (e) {
            return `${currency} ${amount}`;
        }
    }

    function getRowHtml(item) {
        return `
            <tr class="slide-up" data-id="${item.id}">
                <td>
                    <input type="text" class="premium-input item-name" value="${item.name}" placeholder="Nombre del servicio" list="service-list">
                </td>
                <td>
                    <input type="number" class="premium-input item-qty" value="${item.quantity}" min="1">
                </td>
                <td>
                    <div style="position: relative;">
                        <span style="position: absolute; left: 12px; top: 12px; color: var(--text-muted);">$</span>
                        <input type="number" class="premium-input item-price" value="${item.price}" min="0" style="padding-left: 28px;">
                    </div>
                </td>
                <td>
                    <div style="position: relative;">
                         <span style="position: absolute; left: 12px; top: 12px; color: var(--text-muted);">$</span>
                        <input type="number" class="premium-input item-discount" value="${item.discount}" min="0" style="padding-left: 28px;">
                    </div>
                </td>
                <td style="font-weight: 500; text-align: right;" class="item-line-total">
                    ${formatCurrency((item.price * item.quantity) - item.discount)}
                </td>
                <td style="text-align: center;">
                    <button class="btn-icon-danger btn-remove"><i class="ph ph-trash"></i></button>
                </td>
            </tr>
        `;
    }

    function renderItems() {
        itemsTbody.innerHTML = '';
        items.forEach(item => {
            itemsTbody.insertAdjacentHTML('beforeend', getRowHtml(item));
        });
        attachRowListeners();
        calculateTotals();
    }

    function attachRowListeners() {
        const rows = itemsTbody.querySelectorAll('tr');
        rows.forEach((row, index) => {
            const qtyInput = row.querySelector('.item-qty');
            const priceInput = row.querySelector('.item-price');
            const discountInput = row.querySelector('.item-discount');
            const nameInput = row.querySelector('.item-name');
            const removeBtn = row.querySelector('.btn-remove');

            const updateItem = () => {
                items[index].quantity = parseFloat(qtyInput.value) || 0;
                items[index].price = parseFloat(priceInput.value) || 0;
                items[index].discount = parseFloat(discountInput.value) || 0;
                items[index].name = nameInput.value;

                // Update Line Total visually immediately
                const lineTotal = (items[index].price * items[index].quantity) - items[index].discount;
                row.querySelector('.item-line-total').innerText = formatCurrency(Math.max(0, lineTotal));

                calculateTotals();
                saveItems();
            };

            qtyInput.addEventListener('input', updateItem);
            priceInput.addEventListener('input', updateItem);
            discountInput.addEventListener('input', updateItem);
            nameInput.addEventListener('input', updateItem);

            removeBtn.addEventListener('click', () => {
                row.style.opacity = '0';
                row.style.transform = 'translateY(10px)';
                row.style.transition = 'all 0.3s ease';
                setTimeout(() => {
                    items.splice(index, 1);
                    saveItems();
                    renderItems();
                }, 300);
            });
        });
    }

    function calculateTotals() {
        const subtotal = items.reduce((acc, item) => {
            const lineTotal = (item.price * item.quantity) - item.discount;
            return acc + Math.max(0, lineTotal); // Prevent negative lines
        }, 0);

        const taxRate = parseFloat(taxRateInput.value) || 0;
        const taxAmount = subtotal * (taxRate / 100);
        const total = subtotal + taxAmount;

        // Animate numbers
        animateValue(summarySubtotal, parseFloat(summarySubtotal.innerText.replace(/[^0-9.-]+/g, "")) || 0, subtotal, 400);
        animateValue(summaryTax, parseFloat(summaryTax.innerText.replace(/[^0-9.-]+/g, "")) || 0, taxAmount, 400);
        animateValue(summaryTotal, parseFloat(summaryTotal.innerText.replace(/[^0-9.-]+/g, "")) || 0, total, 600);
    }

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);

            // Ease out quad
            const easeProgress = progress * (2 - progress);
            const currentVal = start + (end - start) * easeProgress;

            obj.innerHTML = formatCurrency(currentVal);

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = formatCurrency(end); // force exact end
            }
        };
        window.requestAnimationFrame(step);
    }

    // Event Listeners
    const btnNewQuote = document.getElementById('btn-new-quote');
    if (btnNewQuote) {
        btnNewQuote.addEventListener('click', () => {
            document.getElementById('customer').value = '';
            document.getElementById('quote-status').value = 'Pendiente';
            items = [
                { id: generateId(), name: '', quantity: 1, price: 0, discount: 0 }
            ];
            saveItems();
            renderItems();
            showToast("Formulario limpio para una nueva cotización");
        });
    }

    btnAddItem.addEventListener('click', () => {
        items.push({ id: generateId(), name: '', quantity: 1, price: 0, discount: 0 });
        saveItems();
        renderItems();
    });

    taxRateInput.addEventListener('input', calculateTotals);

    function renderCustomers() {
        const customerSelect = document.getElementById('customer');
        if (customerSelect) {
            customerSelect.innerHTML = '<option value="">Buscar cliente...</option>';
            mockCustomers.forEach(c => {
                customerSelect.insertAdjacentHTML('beforeend', `<option value="${c.id}">${c.name}</option>`);
            });
        }

        const tbody = document.getElementById('customers-tbody');
        if (tbody) {
            tbody.innerHTML = '';
            mockCustomers.forEach((c, index) => {
                tbody.insertAdjacentHTML('beforeend', `
                    <tr class="slide-up">
                        <td style="font-weight: 500">${c.name}</td>
                        <td>${c.contact || '-'}</td>
                        <td class="muted">${c.email}</td>
                        <td class="muted">${c.phone}</td>
                        <td style="text-align: right">
                            <button class="btn-icon-danger btn-delete-customer" data-index="${index}"><i class="ph ph-trash"></i></button>
                        </td>
                    </tr>
                `);
            });

            // Delete Customer Logic
            document.querySelectorAll('.btn-delete-customer').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idx = e.currentTarget.getAttribute('data-index');
                    mockCustomers.splice(idx, 1);
                    saveCustomers();
                    renderCustomers();
                    showToast("Cliente eliminado", true);
                });
            });
        }

        const kpiCustomers = document.getElementById('kpi-customers');
        if (kpiCustomers) {
            kpiCustomers.innerText = mockCustomers.length;
        }
    }

    function renderServices() {
        // Update datalist for text inputs in quotes
        const datalist = document.getElementById('service-list');
        if (datalist) {
            datalist.innerHTML = '';
            mockServices.forEach(s => {
                datalist.insertAdjacentHTML('beforeend', `<option value="${s.name}">$${s.price} - ${s.desc}</option>`);
            });
        }

        // Update Services table
        const tbody = document.getElementById('services-tbody');
        if (tbody) {
            tbody.innerHTML = '';
            mockServices.forEach((s, index) => {
                tbody.insertAdjacentHTML('beforeend', `
                    <tr class="slide-up">
                        <td style="font-weight: 500">${s.name}</td>
                        <td class="muted">${s.desc}</td>
                        <td style="font-weight: 500">${formatCurrency(s.price)}</td>
                        <td style="text-align: right">
                            <button class="btn-icon-danger btn-delete-service" data-index="${index}"><i class="ph ph-trash"></i></button>
                        </td>
                    </tr>
                `);
            });

            // Delete Service Logic
            document.querySelectorAll('.btn-delete-service').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idx = e.currentTarget.getAttribute('data-index');
                    mockServices.splice(idx, 1);
                    saveServices();
                    renderServices();
                    showToast("Servicio eliminado", true);
                });
            });
        }
    }

    function renderQuotes() {
        const tbody = document.getElementById('quotes-tbody');
        if (tbody) {
            tbody.innerHTML = '';

            const recentQuotes = [...mockQuotes].reverse();

            recentQuotes.forEach((q, index) => {
                const actualIndex = mockQuotes.length - 1 - index;
                let bgColors = q.status === 'Aprobada' ? 'rgba(16, 185, 129, 0.15); color: var(--success);' : (q.status === 'Pendiente' ? 'rgba(14, 165, 233, 0.15); color: var(--accent-celeste);' : 'rgba(139, 92, 246, 0.15); color: var(--accent-violet);');
                
                let statusDropdown = `
                    <select class="premium-input status-select-inline" style="background: ${bgColors.split(';')[0]}; color: ${bgColors.split('color: ')[1]}; padding: 4px 8px; height: auto; border: none; font-size: 12px; font-weight: 600; cursor: pointer; border-radius: 4px;" data-index="${actualIndex}">
                        <option value="Borrador" ${q.status === 'Borrador' ? 'selected' : ''}>Borrador</option>
                        <option value="Pendiente" ${q.status === 'Pendiente' ? 'selected' : ''}>Pendiente</option>
                        <option value="Aprobada" ${q.status === 'Aprobada' ? 'selected' : ''}>Aprobada</option>
                    </select>
                `;

                tbody.insertAdjacentHTML('beforeend', `
                    <tr class="slide-up">
                        <td style="font-weight: 500">${q.code}</td>
                        <td>${q.customerName}</td>
                        <td class="muted">${q.date}</td>
                        <td>${statusDropdown}</td>
                        <td style="text-align: right; font-weight: 500;">${formatCurrency(q.total)}</td>
                        <td style="text-align: right;">
                            <button class="btn-download-quote" style="color: var(--accent-celeste); background: rgba(14, 165, 233, 0.1); border: none; padding: 6px; border-radius: 4px; cursor: pointer; margin-right: 4px;" data-index="${mockQuotes.length - 1 - index}" title="Ver/Descargar PDF"><i class="ph ph-file-pdf"></i></button>
                            <button class="btn-icon-danger btn-delete-quote" data-index="${mockQuotes.length - 1 - index}"><i class="ph ph-trash"></i></button>
                        </td>
                    </tr>
                `);
            });

            document.querySelectorAll('.status-select-inline').forEach(select => {
                select.addEventListener('change', (e) => {
                    const idx = e.currentTarget.getAttribute('data-index');
                    mockQuotes[idx].status = e.currentTarget.value;
                    saveQuotes();
                    renderQuotes();
                    showToast("Estado actualizado", true);
                });
            });

            document.querySelectorAll('.btn-download-quote').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idx = e.currentTarget.getAttribute('data-index');
                    const quote = mockQuotes[idx];
                    generatePDF(quote.code, quote);
                });
            });

            document.querySelectorAll('.btn-delete-quote').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idx = e.currentTarget.getAttribute('data-index');
                    mockQuotes.splice(idx, 1);
                    saveQuotes();
                    renderQuotes();
                    showToast("Cotización eliminada", true);
                });
            });
        }

        const kpiQuotes = document.getElementById('kpi-quotes-month');
        if (kpiQuotes) kpiQuotes.innerText = mockQuotes.length;

        const kpiRevenue = document.getElementById('kpi-revenue');
        if (kpiRevenue) {
            const sum = mockQuotes.reduce((acc, q) => acc + q.total, 0);
            kpiRevenue.innerText = formatCurrency(sum);
        }
    }

    // Initial render
    renderItems();
    renderCustomers();
    renderServices();
    renderQuotes();

    // Tab Navigation Logic
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');

    tabLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active class from all links
            tabLinks.forEach(l => l.classList.remove('active'));
            // Hide all tab contents
            tabContents.forEach(c => c.style.display = 'none');

            // Activate current link
            link.classList.add('active');

            // Show target content
            const targetId = link.getAttribute('data-tab');
            document.getElementById(targetId).style.display = 'block';
        });
    });

    // Customer Modal Logic
    const modalCustomer = document.getElementById('modal-customer');
    const btnShowAddCustomer = document.getElementById('btn-show-add-customer');
    const btnCancelCustomer = document.getElementById('btn-cancel-customer');
    const btnSaveCustomer = document.getElementById('btn-save-customer');

    if (btnShowAddCustomer) {
        btnShowAddCustomer.addEventListener('click', () => {
            modalCustomer.classList.remove('hidden');
        });
    }

    if (btnCancelCustomer) {
        btnCancelCustomer.addEventListener('click', () => {
            modalCustomer.classList.add('hidden');
        });
    }

    if (btnSaveCustomer) {
        btnSaveCustomer.addEventListener('click', () => {
            const name = document.getElementById('new-customer-name').value;
            const contact = document.getElementById('new-customer-contact').value;
            const email = document.getElementById('new-customer-email').value;
            const phone = document.getElementById('new-customer-phone').value;

            if (name.trim() === '') {
                showToast("El nombre de la empresa es obligatorio", false);
                return;
            }

            mockCustomers.push({
                id: generateId(),
                name: name,
                contact: contact,
                email: email,
                phone: phone
            });
            saveCustomers();

            document.getElementById('new-customer-name').value = '';
            document.getElementById('new-customer-contact').value = '';
            document.getElementById('new-customer-email').value = '';
            document.getElementById('new-customer-phone').value = '';

            modalCustomer.classList.add('hidden');
            renderCustomers();
            showToast("Cliente agregado exitosamente", true);
        });
    }

    // Service Modal Logic
    const modalService = document.getElementById('modal-service');
    const btnShowAddService = document.getElementById('btn-show-add-service');
    const btnCancelService = document.getElementById('btn-cancel-service');
    const btnSaveService = document.getElementById('btn-save-service');

    if (btnShowAddService) {
        btnShowAddService.addEventListener('click', () => {
            modalService.classList.remove('hidden');
        });
    }

    if (btnCancelService) {
        btnCancelService.addEventListener('click', () => {
            modalService.classList.add('hidden');
        });
    }

    if (btnSaveService) {
        btnSaveService.addEventListener('click', () => {
            const name = document.getElementById('new-service-name').value;
            const desc = document.getElementById('new-service-desc').value;
            const price = parseFloat(document.getElementById('new-service-price').value) || 0;

            if (name.trim() === '') {
                showToast("El título del servicio es obligatorio", false);
                return;
            }

            mockServices.push({
                id: generateId(),
                name: name,
                desc: desc,
                price: price
            });
            saveServices();

            document.getElementById('new-service-name').value = '';
            document.getElementById('new-service-desc').value = '';
            document.getElementById('new-service-price').value = '';

            modalService.classList.add('hidden');
            renderServices();
            showToast("Servicio agregado exitosamente", true);
        });
    }

    // Settings Logic
    btnSaveSettings.addEventListener('click', () => {
        taxRateInput.value = settingsTax.value;
        currencyLabel.innerText = settingsCurrency.value;

        // Save to cache
        localStorage.setItem('qm_company', settingsCompany.value);
        localStorage.setItem('qm_currency', settingsCurrency.value);
        localStorage.setItem('qm_tax', settingsTax.value);
        localStorage.setItem('qm_footer', settingsFooter ? settingsFooter.value : "");

        if (settingsLogoPreview && settingsLogoPreview.src && settingsLogoPreview.src.startsWith('data:')) {
            localStorage.setItem('qm_logo', settingsLogoPreview.src);
        } else {
            localStorage.removeItem('qm_logo');
        }

        calculateTotals();
        renderItems(); // Re-render to update currency symbols if necessary

        showToast("Ajustes guardados correctamente");
    });

    // Setup interactive buttons
    document.getElementById('btn-save').addEventListener('click', () => {
        saveItems();
        saveCustomers();
        saveServices();
        showToast("Borrador guardado localmente", true);
    });

    document.getElementById('btn-send').addEventListener('click', () => {
        const btn = document.getElementById('btn-send');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Generando Documento PDF...';
        btn.style.opacity = '0.8';
        btn.classList.remove('pulse-animation');
        btn.disabled = true;

        // Save quote to history
        const customerSelect = document.getElementById('customer');
        const customerName = customerSelect.options[customerSelect.selectedIndex]?.text || 'Cliente General';
        const customerId = customerSelect.value;
        const totalText = document.getElementById('summary-total').innerText;
        const totalVal = parseFloat(totalText.replace(/[^0-9.-]+/g, "")) || 0;
        const statusSelect = document.getElementById('quote-status');
        const statusText = statusSelect.options[statusSelect.selectedIndex].text;
        const subtotalText = document.getElementById('summary-subtotal').innerText;
        const taxRateVal = document.getElementById('tax-rate').value;
        const taxValText = document.getElementById('summary-tax').innerText;
        const qtCode = `#QT-${Math.floor(Math.random() * 10000)}`;

        mockQuotes.push({
            id: generateId(),
            code: qtCode,
            customerName: customerName,
            customerId: customerId,
            status: statusText,
            totalText: totalText,
            total: totalVal,
            subtotalText: subtotalText,
            taxRateVal: taxRateVal,
            taxValText: taxValText,
            items: JSON.parse(JSON.stringify(items)),
            date: new Date().toLocaleDateString()
        });
        saveQuotes();
        renderQuotes();

        setTimeout(() => {
            generatePDF(qtCode);

            btn.innerHTML = originalText;
            btn.style.opacity = '1';
            btn.disabled = false;
            showToast("Cotización PDF generada y guardada en el dashboard", true);
        }, 800);
    });

    function generatePDF(qtCode, historicalQuote = null) {
        // Access jsPDF from window
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        // Fetch current UI values or historical
        const customerSelect = document.getElementById('customer');
        const customerName = historicalQuote ? historicalQuote.customerName : (customerSelect.options[customerSelect.selectedIndex]?.text || 'Cliente General');
        const customerId = historicalQuote ? historicalQuote.customerId : customerSelect.value;
        const customerObj = mockCustomers.find(c => c.id == customerId) || {};

        const subtotal = (historicalQuote && historicalQuote.subtotalText) ? historicalQuote.subtotalText : (historicalQuote ? formatCurrency(historicalQuote.total || 0) : document.getElementById('summary-subtotal').innerText);
        const taxRate = (historicalQuote && historicalQuote.taxRateVal) ? historicalQuote.taxRateVal : document.getElementById('tax-rate').value;
        const taxVal = (historicalQuote && historicalQuote.taxValText) ? historicalQuote.taxValText : (historicalQuote ? "$0.00" : document.getElementById('summary-tax').innerText);
        const total = (historicalQuote && historicalQuote.totalText) ? historicalQuote.totalText : (historicalQuote ? formatCurrency(historicalQuote.total || 0) : document.getElementById('summary-total').innerText);
        const pdfItems = (historicalQuote && historicalQuote.items && historicalQuote.items.length > 0) ? historicalQuote.items : items;

        // Header Design
        doc.setFillColor(31, 41, 55); // Dark header bg
        doc.rect(0, 0, 210, 40, 'F');

        const companyName = settingsCompany ? settingsCompany.value : "QuoteMaster";
        const savedLogo = localStorage.getItem('qm_logo');

        if (savedLogo) {
            try {
                const match = savedLogo.match(/^data:image\/(png|jpeg|jpg);base64,/i);
                let format = 'JPEG';
                if (match && match[1]) {
                    format = match[1].toUpperCase();
                    if (format === 'JPG') format = 'JPEG';
                }

                doc.addImage(savedLogo, format, 15, 8, 24, 24);

                doc.setTextColor(255, 255, 255);
                doc.setFontSize(18);
                doc.setFont("helvetica", "bold");
                doc.text(companyName, 45, 25);
            } catch (e) {
                console.error("Error drawing logo", e);
                doc.setTextColor(255, 255, 255);
                doc.setFontSize(22);
                doc.setFont("helvetica", "bold");
                doc.text(companyName, 15, 25);
            }
        } else {
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(22);
            doc.setFont("helvetica", "bold");
            doc.text(companyName, 15, 25);
        }

        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(200, 200, 200);
        const printDate = historicalQuote ? historicalQuote.date : new Date().toLocaleDateString();
        doc.text(`Cotización ${qtCode || ('#QT-' + Math.floor(Math.random() * 10000))}`, 150, 20);
        doc.text(`Fecha: ${printDate}`, 150, 26);

        // Customer Info
        doc.setTextColor(40, 40, 40);
        doc.setFontSize(12);
        doc.setFont("helvetica", "bold");
        doc.text("Cliente:", 15, 60);
        doc.setFont("helvetica", "normal");

        doc.text(customerName, 15, 66);
        let contactY = 71;
        if (customerObj.contact) {
            doc.text(`Contacto: ${customerObj.contact}`, 15, contactY);
            contactY += 5;
        }
        if (customerObj.phone) {
            doc.text(`Tel: ${customerObj.phone}`, 15, contactY);
            contactY += 5;
        }
        if (customerObj.email) {
            doc.text(`Email: ${customerObj.email}`, 15, contactY);
        }



        // Extract table data
        const tableBody = [];
        pdfItems.forEach(item => {
            if (item.name.trim() !== '' || item.price > 0) {
                const lineTotal = (item.price * item.quantity) - item.discount;
                tableBody.push([
                    item.name || 'Servicio sin descripción',
                    item.quantity.toString(),
                    formatCurrency(item.price),
                    formatCurrency(item.discount),
                    formatCurrency(Math.max(0, lineTotal))
                ]);
            }
        });

        // Generate Table using autoTable plugin
        doc.autoTable({
            startY: 85,
            head: [['Descripción / Servicio', 'Cant', 'Precio Unitario', 'Descuento', 'Total']],
            body: tableBody,
            theme: 'striped',
            headStyles: { fillColor: [14, 165, 233], textColor: 255, fontStyle: 'bold' },
            styles: { fontSize: 10, cellPadding: 5 },
            columnStyles: {
                1: { halign: 'center' },
                2: { halign: 'right' },
                3: { halign: 'right' },
                4: { halign: 'right', fontStyle: 'bold' }
            }
        });

        // Totals Section
        const finalY = doc.lastAutoTable.finalY + 15;
        doc.setFontSize(11);
        doc.setTextColor(100, 100, 100);
        doc.text('Subtotal:', 140, finalY);
        doc.text(subtotal, 195, finalY, { align: 'right' });

        doc.text(`Impuestos (${taxRate}%):`, 140, finalY + 8);
        doc.text(taxVal, 195, finalY + 8, { align: 'right' });

        const currency = settingsCurrency ? settingsCurrency.value : 'USD';

        doc.setFontSize(11);
        doc.setTextColor(14, 165, 233); // Celeste Accent
        doc.setFont("helvetica", "bold");

        doc.text(`Total a Pagar (${currency}):`, 140, finalY + 16);
        doc.text(total, 195, finalY + 16, { align: 'right' });

        // Footer
        doc.setFontSize(9);
        doc.setTextColor(150, 150, 150);
        doc.setFont("helvetica", "normal");
        const footerText = settingsFooter && settingsFooter.value.trim() !== '' ? settingsFooter.value : "Este documento es una estimación válida por 15 días tras su emisión.";
        const splitFooter = doc.splitTextToSize(footerText, 180);
        doc.text(splitFooter, 15, 280);

        // Save PDF to user's computer
        const safeQtCode = qtCode ? qtCode.replace('#', '') : `QT-${Math.floor(Math.random() * 10000)}`;
        doc.save(`Cotizacion_${safeQtCode}_${customerName.replace(/ /g, '_')}.pdf`);
    }

    function showToast(msg = "Cotización guardada exitosamente", success = false) {
        const toast = document.getElementById('toast');
        const icon = toast.querySelector('i');
        if (success) {
            icon.className = 'ph ph-file-pdf text-green';
        } else {
            icon.className = 'ph ph-check-circle text-green';
        }

        document.getElementById('toast-message').innerText = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 4000);
    }
});
