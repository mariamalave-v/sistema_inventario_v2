import { get, post } from './api.js';
import { renderSidebar, renderMobileHeader, initLayout } from './layout.js';

// Init Layout
document.getElementById('sidebar-container').innerHTML = renderSidebar('entrada');
document.getElementById('mobile-header-container').innerHTML = renderMobileHeader();
initLayout();

const barcodeInput = document.getElementById('barcode');
const searchBtn = document.getElementById('search-btn');
const productInfoContainer = document.getElementById('product-info-container');
const entryForm = document.getElementById('entry-form');
const alertContainer = document.getElementById('alert-container');

// Elements for New Product Modal
const productModal = document.getElementById('product-modal');
const productForm = document.getElementById('product-form');
const categorySelect = document.getElementById('category');
const brandSelect = document.getElementById('brand');
const supplierSelectModal = document.getElementById('supplier');
const presentationSelect = document.getElementById('presentation');

// Picker Modal Elements
const pickerModal = document.getElementById('picker-modal');
const pickerSearch = document.getElementById('picker-search');
const pickerTableBody = document.getElementById('picker-table-body');
const pickerCount = document.getElementById('picker-count');
const pickerPagination = document.getElementById('picker-pagination');

let allProducts = [];
let filteredProducts = [];
let allSuppliers = [];
let allCategories = [];
let allBrands = [];
let allUnits = [];
let currentPage = 1;
const itemsPerPage = 8;

// Load Selects and Suppliers
async function initForm() {
    try {
        const [categories, brands, suppliers, units, products] = await Promise.all([
            get('/categories'),
            get('/brands'),
            get('/suppliers'),
            get('/units'),
            get('/products')
        ]);

        // Store data
        allSuppliers = suppliers;
        allCategories = categories;
        allBrands = brands;
        allUnits = units;
        allProducts = products;

        // Setup Main Searches
        setupSupplierSearch();
        setupProductSearch();

        // Setup Modal Searchable Selects
        setupSearchableSelect('modal_category_search', 'category', 'modal_category_results', allCategories);
        setupSearchableSelect('modal_brand_search', 'brand', 'modal_brand_results', allBrands);
        setupSearchableSelect('modal_supplier_search', 'supplier', 'modal_supplier_results', allSuppliers);

        // Use name as value for Units/Presentation
        const unitsForSearch = allUnits.map(u => ({ ...u, id: u.nombre }));
        setupSearchableSelect('modal_presentation_search', 'presentation', 'modal_presentation_results', unitsForSearch);

    } catch (error) {
        console.error('Error loading data:', error);
    }
}

function populateSelect(element, data, useNameAsValue = false) {
    if (!element) return;
    const firstOpt = element.firstElementChild;
    element.innerHTML = '';
    if (firstOpt) element.appendChild(firstOpt);

    data.forEach(item => {
        const opt = document.createElement('option');
        opt.value = useNameAsValue ? item.nombre : item.id;
        opt.textContent = item.nombre + (item.abreviatura ? ` (${item.abreviatura})` : '');
        element.appendChild(opt);
    });
}

initForm();

function setupSupplierSearch() {
    setupSearchableSelect('supplier_search', 'supplier_id_hidden', 'supplier_results', allSuppliers);
}

function setupSearchableSelect(inputId, hiddenId, resultsId, dataArray) {
    const input = document.getElementById(inputId);
    const resultsDiv = document.getElementById(resultsId);
    const hiddenInput = document.getElementById(hiddenId);

    if (!input || !resultsDiv || !hiddenInput) return;

    input.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        hiddenInput.value = ''; // Reset ID while typing

        const filtered = dataArray.filter(item =>
            item.nombre.toLowerCase().includes(query)
        );

        if (filtered.length === 0) {
            resultsDiv.innerHTML = `<div class="px-4 py-3 text-sm text-slate-500 italic">No se encontraron resultados</div>`;
        } else {
            resultsDiv.innerHTML = filtered.map(item => `
                <div class="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm transition-colors border-b border-slate-50 last:border-0" 
                    onclick="applySelection('${inputId}', '${hiddenId}', '${resultsId}', '${item.id}', '${item.nombre.replace(/'/g, "\\'")}')">
                    <div class="font-medium text-slate-700">${item.nombre}</div>
                    ${item.abreviatura ? `<div class="text-[10px] text-slate-400">${item.abreviatura}</div>` : ''}
                </div>
            `).join('');
        }

        resultsDiv.classList.remove('hidden');
    });

    // Close results when clicking outside
    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !resultsDiv.contains(e.target)) {
            resultsDiv.classList.add('hidden');
        }
    });

    // Show all when clicking input if empty
    input.addEventListener('focus', () => {
        if (!input.value) {
            input.dispatchEvent(new Event('input'));
        }
    });
}

window.applySelection = (inputId, hiddenId, resultsId, value, label) => {
    const input = document.getElementById(inputId);
    const hiddenInput = document.getElementById(hiddenId);

    input.value = label;
    if (hiddenInput) {
        hiddenInput.value = value;
        // Trigger generic change event for other listeners
        hiddenInput.dispatchEvent(new Event('change'));
    }

    document.getElementById(resultsId).classList.add('hidden');

    // Special case for main product search
    if (inputId === 'barcode') {
        // Here value is the code
        searchProduct(value);
    }
};

function setupProductSearch() {
    const input = document.getElementById('barcode');
    const resultsDiv = document.getElementById('product_search_results');

    if (!input || !resultsDiv) return;

    input.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (!query) {
            resultsDiv.classList.add('hidden');
            return;
        }

        const filtered = allProducts.filter(p =>
            p.nombre.toLowerCase().includes(query) ||
            p.codigo_producto.toLowerCase().includes(query)
        );

        if (filtered.length === 0) {
            resultsDiv.classList.add('hidden');
            resultsDiv.innerHTML = '';
        } else {
            resultsDiv.innerHTML = filtered.map(p => `
                <div class="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm transition-colors border-b border-slate-50 last:border-0" 
                    onclick="applySelection('barcode', '', 'product_search_results', '${p.codigo_producto}', '${p.nombre.replace(/'/g, "\\'")}')">
                    <div class="flex justify-between items-center">
                        <div class="font-medium text-slate-700">${p.nombre}</div>
                        <div class="text-[10px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">${p.codigo_producto}</div>
                    </div>
                    <div class="text-[10px] text-slate-400">${p.marca_nombre || ''}</div>
                </div>
            `).join('');
        }
        if (filtered.length > 0) {
            resultsDiv.classList.remove('hidden');
            resultsDiv.style.display = 'block';
        }
    });

    // Close results when clicking outside
    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !resultsDiv.contains(e.target)) {
            resultsDiv.classList.add('hidden');
        }
    });
}

// Expiration Date Mask & Sync
function setupDateMask(maskId, realId) {
    const maskInput = document.getElementById(maskId);
    const realInput = document.getElementById(realId);

    if (!maskInput || !realInput) return;

    maskInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, "");
        if (value.length > 8) value = value.slice(0, 8);

        let formatted = "";
        if (value.length > 0) {
            formatted = value.slice(0, 2);
            if (value.length > 2) {
                formatted += "/" + value.slice(2, 4);
                if (value.length > 4) {
                    formatted += "/" + value.slice(4, 8);
                }
            }
        }
        e.target.value = formatted;

        // Sync to real input if complete
        if (formatted.length === 10) {
            const [d, m, y] = formatted.split("/");
            realInput.value = `${y}-${m}-${d}`;
        } else {
            realInput.value = "";
        }
    });

    realInput.addEventListener('change', (e) => {
        if (e.target.value) {
            const [y, m, d] = e.target.value.split("-");
            maskInput.value = `${d}/${m}/${y}`;
        }
    });
}

setupDateMask('fecha_vencimiento_mask', 'fecha_vencimiento_real');
setupDateMask('modal_fecha_vencimiento_mask', 'modal_fecha_vencimiento_real');

// Search Product Logic
async function searchProduct(forcedCode = null) {
    const code = forcedCode || barcodeInput.value.trim();
    if (!code) return;

    const originalText = searchBtn.innerHTML;
    searchBtn.disabled = true;
    searchBtn.innerHTML = '<i data-lucide="loader-2" class="animate-spin w-4 h-4"></i>';
    lucide.createIcons();

    try {
        const res = await get(`/movements/search?code=${encodeURIComponent(code)}`);
        const product = res.product;

        document.getElementById('product_id').value = product.id;
        document.getElementById('product_name').value = product.nombre;
        document.getElementById('product_presentation').value = product.presentacion || '-';
        document.getElementById('product_size').value = product.tamano || '';

        productInfoContainer.innerHTML = `
            <div class="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg mt-2 flex items-center gap-2">
                <i data-lucide="info" class="w-4 h-4"></i>
                <span>Producto encontrado: <strong>${product.nombre}</strong></span>
            </div>
        `;
        lucide.createIcons();

    } catch (error) {
        productInfoContainer.innerHTML = `
            <div class="p-3 mt-2 bg-white rounded-lg border border-slate-200 shadow-lg flex items-center justify-between gap-4 animate-in fade-in slide-in-from-top-1 duration-300">
                <div class="flex items-center gap-2 text-slate-600 font-medium text-xs">
                    <i data-lucide="help-circle" class="w-4 h-4 text-amber-500"></i>
                    <span>"${code}" no registrado</span>
                </div>
                <button type="button" onclick="window.location.href='/productos.html'" 
                    class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-center text-[11px] font-bold transition-all flex items-center gap-1.5 active:scale-95 whitespace-nowrap">
                    <i data-lucide="plus" class="w-3 h-3"></i> 
                    Registrar
                </button>
            </div>
        `;
        if (window.lucide) lucide.createIcons();
        resetEntryFields();
    } finally {
        searchBtn.disabled = false;
        searchBtn.innerHTML = originalText;
        lucide.createIcons();
    }
}

function resetEntryFields() {
    document.getElementById('product_id').value = '';
    document.getElementById('product_name').value = '';
    document.getElementById('product_presentation').value = '';
    document.getElementById('product_size').value = '';
}

searchBtn.addEventListener('click', searchProduct);
barcodeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        searchProduct();
    }
});

// Modal Global functions
window.openProductModal = () => {
    productModal.classList.remove('hidden');
    productForm.reset();

    // Manual clear search inputs
    ['modal_category_search', 'modal_brand_search', 'modal_supplier_search', 'modal_presentation_search', 'modal_fecha_vencimiento_mask'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });

    // Pre-fill barcode if exists
    if (barcodeInput.value) {
        document.getElementById('code').value = barcodeInput.value;
    }
};

window.closeProductModal = () => productModal.classList.add('hidden');

// --- Picker Modal Logic ---
window.openPickerModal = async () => {
    pickerModal.classList.remove('hidden');
    pickerSearch.value = '';
    currentPage = 1;

    try {
        allProducts = await get('/products');
        filteredProducts = allProducts;
        renderPickerTable();
    } catch (error) {
        console.error('Error fetching products for picker:', error);
    }
};

window.closePickerModal = () => pickerModal.classList.add('hidden');

function renderPickerTable() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginated = filteredProducts.slice(start, end);

    pickerCount.textContent = filteredProducts.length;

    if (paginated.length === 0) {
        pickerTableBody.innerHTML = '<tr><td colspan="6" class="px-6 py-10 text-center text-slate-500 italic">No se encontraron productos</td></tr>';
        pickerPagination.innerHTML = '';
        return;
    }

    pickerTableBody.innerHTML = paginated.map(p => `
        <tr class="hover:bg-slate-50 transition-colors group">
            <td class="px-6 py-4">
                <div class="font-bold text-slate-800 text-sm group-hover:text-blue-600 transition-colors">${p.nombre}</div>
                <div class="text-[10px] text-slate-400 font-mono mt-0.5">${p.codigo_producto}</div>
            </td>
            <td class="px-6 py-4 text-xs text-slate-500">
                ${p.marca_nombre || '-'}
            </td>
            <td class="px-6 py-4 text-xs text-slate-500">
                ${p.presentacion || '-'}
            </td>
            <td class="px-6 py-4 text-xs text-slate-500">
                ${p.tamano || '-'}
            </td>
            <td class="px-6 py-4 text-center">
                <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${p.stock_actual <= p.stock_minimo ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}">
                    ${p.stock_actual}
                </span>
            </td>
            <td class="px-6 py-4 text-right">
                <button type="button" onclick="selectFromPicker('${p.codigo_producto}')"
                    class="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-tighter transition-all active:scale-95 shadow-sm border border-blue-100">
                    Seleccionar
                </button>
            </td>
        </tr>
    `).join('');

    renderPagination();
    lucide.createIcons();
}

function renderPagination() {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (totalPages <= 1) {
        pickerPagination.innerHTML = '';
        return;
    }

    let html = '';

    // Prev button
    html += `
        <button onclick="changePickerPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''} 
            class="p-1.5 rounded-md border border-slate-200 text-slate-500 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed">
            <i data-lucide="chevron-left" class="w-4 h-4"></i>
        </button>
    `;

    // Page info
    html += `<span class="text-[11px] font-bold text-slate-600 px-2">Página ${currentPage} de ${totalPages}</span>`;

    // Next button
    html += `
        <button onclick="changePickerPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}
            class="p-1.5 rounded-md border border-slate-200 text-slate-500 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed">
            <i data-lucide="chevron-right" class="w-4 h-4"></i>
        </button>
    `;

    pickerPagination.innerHTML = html;
}

window.changePickerPage = (page) => {
    currentPage = page;
    renderPickerTable();
};

window.selectFromPicker = (code) => {
    barcodeInput.value = code;
    searchProduct();
    closePickerModal();
};

pickerSearch.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    filteredProducts = allProducts.filter(p =>
        p.nombre.toLowerCase().includes(query) ||
        p.codigo_producto.toLowerCase().includes(query)
    );
    currentPage = 1;
    renderPickerTable();
});

// Submit New Product
productForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        codigo_producto: document.getElementById('code').value,
        nombre: document.getElementById('name').value,
        unidad_medida: presentationSelect.value,
        precio_venta: document.getElementById('price').value,
        precio_costo: document.getElementById('cost_price').value,
        stock_actual: document.getElementById('stock').value,
        stock_minimo: document.getElementById('min_stock').value,
        id_categoria: categorySelect.value || null,
        id_marca: brandSelect.value || null,
        id_proveedor: supplierSelectModal.value || null,
        tamano: document.getElementById('size').value || null
    };

    try {
        await post('/products', data);

        // Transfer date to main form
        const modalDateMask = document.getElementById('modal_fecha_vencimiento_mask').value;
        const modalDateReal = document.getElementById('modal_fecha_vencimiento_real').value;

        if (modalDateMask) {
            document.getElementById('fecha_vencimiento_mask').value = modalDateMask;
            document.getElementById('fecha_vencimiento_real').value = modalDateReal;
        }

        // Reset modal fields
        productForm.reset();
        ['modal_category_search', 'modal_brand_search', 'modal_supplier_search', 'modal_presentation_search', 'modal_fecha_vencimiento_mask'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
        document.getElementById('modal_fecha_vencimiento_real').value = '';

        window.closeProductModal();
        alert('Producto registrado.');

        // Refresh product list for the search bar
        allProducts = await get('/products');

        barcodeInput.value = data.codigo_producto;
        searchProduct(data.codigo_producto);
    } catch (error) {
        alert('Error al crear: ' + error.message);
    }
});

// Submit Entry
entryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(entryForm);
    const data = Object.fromEntries(formData.entries());

    if (!data.product_id) return alert('Debe buscar y seleccionar un producto primero.');

    try {
        await post('/movements/entry', data);
        showEntryAlert('Entrada registrada exitosamente', 'success');
        entryForm.reset();
        document.getElementById('supplier_search').value = ''; // Manual clear
        document.getElementById('fecha_vencimiento_mask').value = ''; // Manual clear
        productInfoContainer.innerHTML = '';
        barcodeInput.focus();
    } catch (error) {
        showEntryAlert(error.message, 'error');
    }
});

function showEntryAlert(msg, type) {
    const isSuccess = type === 'success';
    alertContainer.innerHTML = `
        <div class="${isSuccess ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'} px-4 py-3 rounded-lg flex items-center gap-2 mb-4 border transition-all">
            <i data-lucide="${isSuccess ? 'check-circle' : 'alert-circle'}" class="w-5 h-5"></i>
            ${msg}
        </div>
    `;
    lucide.createIcons();
    setTimeout(() => alertContainer.innerHTML = '', 4000);
}
